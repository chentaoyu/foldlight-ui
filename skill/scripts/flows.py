"""Compile the offline workflow studio and project handoffs from the same catalogs."""
import argparse
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "assets" / "studio"
OUTPUT = DATA / "flows.html"


def read(file):
    # Catalogs use data-only classic scripts so local file URLs also work.
    source = (DATA / file).read_text(encoding="utf-8")
    return json.loads(source.split("=", 1)[1].strip().rstrip(";"))


SYSTEMS = json.loads((ROOT / "references/systems.json").read_text(encoding="utf-8"))


def tokens(theme, dark, compact, theme_id):
    system = SYSTEMS[theme_id]
    gap = int(system["gap"][:-2]) - (6 if compact else 0)
    accent, canvas = theme["dark" if dark else "light"]
    font = {"sans": 'Inter, "PingFang SC", system-ui, sans-serif',
            "serif": 'Georgia, "Songti SC", serif',
            "mono": 'Menlo, "PingFang SC", monospace'}[theme["font"]]
    return {
        "accent": "#" + accent, "canvas": "#" + canvas,
        "surface": "#20272f" if dark else "#ffffff",
        "ink": "#f1f5f9" if dark else "#15202a",
        "muted": "#bec9d3" if dark else "#536170",
        "on-accent": "#111820" if dark else "#ffffff",
        "danger": "#ffafb7" if dark else "#ad263f",
        "rule": "#414c58" if dark else "#dfe5e8",
        "focus": "#" + accent, "font": font, "radius": f'{theme["r"]}px',
        **system, "gap": f"{gap}px",
        "control": "34px" if compact else "42px",
        "row": "40px" if compact else "54px", "motion": "120ms" if compact else "180ms",
        "body-size": "14px" if compact else "15px",
        "title-size": "32px" if compact else "38px",
        "subtitle-size": "18px" if compact else "20px",
        "leading": "1.45" if compact else "1.6",
        "space-sm": f"{max(4, gap // 2)}px",
        "space-lg": f"{gap * 2}px",
        "ease": "cubic-bezier(.2, .7, .2, 1)",
        "mono": 'ui-monospace, "SFMono-Regular", Consolas, monospace',
    }


def registry():
    catalog = read("catalog.js")
    elements = read("elements.js")
    specs = json.loads((ROOT / "references/workflows.json").read_text(encoding="utf-8"))
    groups = {key: ids.split() for key, ids in specs["groups"].items()}
    for ids in groups.values():
        if not set(ids) <= elements["items"].keys():
            raise ValueError(f"元素编号失效 {ids}")
    if {key for ids in groups.values() for key in ids} != elements["items"].keys():
        raise ValueError("组件分类没有覆盖完整的元素清单")
    atlas = (ROOT / "references/visual-atlas.md").read_text(encoding="utf-8")
    visuals = dict(re.findall(r"^\| ([STMACPFVR][\d.]+) \| [^|]+ \| ([^|]+) \|", atlas, re.M))
    cases = {}
    projects = catalog["projects"]
    if len(elements["profiles"]) != len(projects):
        raise ValueError("项目与元素清单数量不一致")
    for index, project in enumerate(projects):
        for name, task in project["cases"]:
            if name in cases:
                raise ValueError(f"场景重名 {name}")
            ids, recovery = specs["cases"][name]
            focal = ids.split()
            required = set(elements["common"] + elements["profiles"][index] + focal)
            if not required <= elements["items"].keys() or not recovery.strip():
                raise ValueError(f"场景缺少有效元素或恢复路径 {name}")
            cases[name] = dict(project=project["name"], steps=[s.strip() for s in task.split("→")],
                               guard=project["guard"], recovery=recovery, focus=focal,
                               checks=sorted(required), themes=project["sets"],
                               motion={"C"+k: visuals["C"+k] for k in project["motion"]},
                               demo=specs["demos"].get(name))
    if cases.keys() != specs["cases"].keys() or not specs["demos"].keys() <= cases.keys():
        raise ValueError("请同步工作流和项目场景")
    themes = {}
    for i, theme in enumerate(catalog["themes"], 1):
        variants = {mode + "-" + density: tokens(theme, mode == "dark", density == "compact", f"{i:02}")
                    for mode in ("light", "dark") for density in ("regular", "compact")}
        themes[f"{i:02}"] = dict(name=theme["name"], variants=variants)
    for case in cases.values():
        if not set(case["themes"]) <= themes.keys():
            raise ValueError("主题编号失效")
    return dict(version=1, cases=cases, themes=themes, elements=elements["items"],
                groups=groups, visuals=visuals)


def handoff(data, name, theme, variant, extra=(), visuals=()):
    case = data["cases"][name]
    keys = sorted(set(case["checks"]).union(extra))
    return dict(version=data["version"], name=name, **{k:v for k,v in case.items() if k!="checks"},
                checks={key: data["elements"][key] for key in keys},
                references={key: data["visuals"][key] for key in visuals},
                theme=theme, variant=variant, tokens=data["themes"][theme]["variants"][variant])


def build():
    template = (DATA / "flows/source.html").read_text(encoding="utf-8")
    payload = json.dumps(registry(), ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    parts = {"STYLE": "style.css", "CONTROLS": "studio.js", "DEMOS": "demos.js"}
    for key, path in parts.items():
        template = template.replace("{{"+key+"}}", (DATA / "flows" / path).read_text(encoding="utf-8"))
    return template.replace("{{DATA}}", payload)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    actions = parser.add_mutually_exclusive_group(required=True)
    actions.add_argument("--build", action="store_true")
    actions.add_argument("--check", action="store_true")
    args = parser.parse_args()
    page = build()
    if args.build:
        OUTPUT.write_text(page, encoding="utf-8")
    elif OUTPUT.read_text(encoding="utf-8") != page:
        parser.error("工作台已过期，请运行 python3 scripts/flows.py --build")
    print("OK", OUTPUT.name)
