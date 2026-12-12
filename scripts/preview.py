"""Inline the single Vite entry for a portable, offline preview."""
from pathlib import Path
import base64
import re

root = Path(__file__).resolve().parents[1]
build = root / "site/dist"
page = (build / "index.html").read_text()
assets = build / "assets"
script, = assets.glob("*.js")
style, = assets.glob("*.css")
icon, = assets.glob("*.svg")
uri = "data:image/svg+xml;base64," + base64.b64encode(icon.read_bytes()).decode()
js = script.read_text().replace(f'new URL("{icon.name}",import.meta.url).href', f'"{uri}"')
# The lazy scene module is also statically used by the gallery, so Vite emits
# an inline promise with no dependency list and an unused preload base URL.
js = js.replace(",void 0,import.meta.url).then(", ",void 0,document.baseURI).then(")
if "import.meta.url" in js or icon.name in js:
    raise ValueError("Check relative asset references before packaging")
page = page.replace("./assets/" + icon.name, uri)
page = re.sub(r'<script type="module"[^>]*></script>', '', page)
page = re.sub(r'<link rel="stylesheet"[^>]*>', lambda _: "<style>" + style.read_text() + "</style>", page)
notices = "\n".join((root / f).read_text() for f in ("LICENSE", "NOTICE", "THIRD_PARTY_NOTICES.md"))
if "</script" in notices.lower():
    raise ValueError("Unsafe closing tag in license text")
page = page.replace("</body>", '<script type="text/plain" id="foldlight-licenses">' + notices + '</script>\n'
                    + '<script type="module">' + js.replace("</script", r"<\/script") + "</script></body>")
target = root / "preview/foldlight-ui.html"
target.parent.mkdir(exist_ok=True)
target.write_text(page, encoding="utf-8")
print(target)

# Ship the lab as a standalone file so the same bytes work at /projects/lab/ and offline.
lab = root / "component-lab/dist"
html = (lab / "index.html").read_text()
entry, = (lab / "assets").glob("*.js")
css, = (lab / "assets").glob("*.css")
html, scripts = re.subn(r'<script type="module"[^>]*></script>', '', html)
html, styles = re.subn(r'<link rel="stylesheet"[^>]*>', lambda _: "<style>" + css.read_text() + "</style>", html)
if scripts != 1 or styles != 1:
    raise ValueError("Expected one script and one stylesheet for the lab")
bundle = entry.read_text().replace("</script", r"<\/script")
html = html.replace("</body>", '<script type="text/plain" id="foldlight-licenses">' + notices +
                    '</script>\n<script type="module">' + bundle + '</script></body>')
target = target.with_name("foldlight-lab.html")
target.write_text(html, encoding="utf-8")
print(target)

# Pages serves the example projects from this directory.
project = target.parent / 'projects/lab/index.html'
project.parent.mkdir(parents=True, exist_ok=True)
project.write_bytes(target.read_bytes())
