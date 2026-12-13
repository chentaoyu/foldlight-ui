"""Inline the official site or the isolated CLI companion for offline use."""
from pathlib import Path
import argparse
import base64
import re

parser = argparse.ArgumentParser()
parser.add_argument("--editor", action="store_true", help="Build the local CLI companion only")
editor = parser.parse_args().editor
root = Path(__file__).resolve().parents[1]
build = root / ("cli" if editor else "component-lab") / "dist"
assets = build / "assets"
entry, = assets.glob("*.js")
css, = assets.glob("*.css")
html = (build / "index.html").read_text(encoding="utf-8")
bundle = entry.read_text(encoding="utf-8")
for icon in assets.glob("*.svg"):
    uri = "data:image/svg+xml;base64," + base64.b64encode(icon.read_bytes()).decode()
    bundle = bundle.replace(f'new URL("{icon.name}",import.meta.url).href', f'"{uri}"')
    html = html.replace("./assets/" + icon.name, uri)
    if icon.name in bundle:
        raise ValueError("Unresolved icon in offline bundle")
html, scripts = re.subn(r'<script type="module"[^>]*></script>', '', html)
html, styles = re.subn(r'<link rel="stylesheet"[^>]*>', lambda _: "<style>" + css.read_text() + "</style>", html)
if scripts != 1 or styles != 1:
    raise ValueError("Expected one script and one stylesheet")
notices = "\n".join((root / f).read_text() for f in ("LICENSE", "NOTICE", "THIRD_PARTY_NOTICES.md"))
if "</script" in notices.lower():
    raise ValueError("Unsafe closing tag in license text")
html = html.replace("</body>", '<script type="text/plain" id="foldlight-licenses">' + notices +
                    '</script>\n<script type="module">' + bundle.replace("</script", r"<\/script") + '</script></body>')
target = root / "preview" / ("cli-editor.html" if editor else "foldlight-ui.html")
target.parent.mkdir(exist_ok=True)
target.write_text(html, encoding="utf-8")
print(target)
