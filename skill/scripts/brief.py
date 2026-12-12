#!/usr/bin/env python3
"""Select a small checklist from the same offline catalog the preview uses."""
import argparse
import json
from flows import handoff, read, registry


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("case", nargs="?")
    ap.add_argument("--list", action="store_true", help="Show project scenarios")
    ap.add_argument("--extra", nargs="+", default=[], help="Additional element IDs")
    ap.add_argument("--format", choices=("text", "json", "css"), default="text")
    ap.add_argument("--theme", help="主题编号 01–10，默认用场景首选")
    ap.add_argument("--dark", action="store_true")
    ap.add_argument("--compact", action="store_true")
    ap.add_argument("--visual", nargs="+", default=[], help="选型册参考编号，如 S01 V03")
    args = ap.parse_args()
    catalog = read("catalog.js")
    elements = read("elements.js")
    if args.list:
        for p in catalog["projects"]:
            print(p["name"], "　", " / ".join(line[0] for line in p["cases"]))
        return
    found = [(j,p,case,task) for j,p in enumerate(catalog["projects"])
             for case,task in p["cases"] if case==args.case]
    if len(found)!=1:
        ap.error("请用 --list 查找场景名称")
    j,p,name,task = found[0]
    extra = set(k.upper() for k in args.extra)
    if not extra.issubset(elements["items"]):
        ap.error("未知元素编号，请查 references/elements.md")
    data = registry()
    theme = args.theme or p["sets"][0]
    if theme not in data["themes"]:
        ap.error("未知主题，请使用两位主题编号 01–10")
    variant = ("dark" if args.dark else "light") + ("-compact" if args.compact else "-regular")
    visuals = [key.upper() for key in args.visual]
    if not set(visuals) <= data["visuals"].keys():
        ap.error("未知视觉编号，请查 references/visual-atlas.md")
    plan = handoff(data, name, theme, variant, extra, visuals)
    if args.format == "json":
        print(json.dumps(plan, ensure_ascii=False, indent=2))
        return
    if args.format == "css":
        print(":root {")
        for key, value in plan["tokens"].items():
            print(f"  --vc-{key}: {value};")
        print("}")
        return
    targets = plan["checks"]
    print(f'# {p["name"]} · {name}\n\n{task}\n\n{p["guard"]}\n')
    print("参考组合", "、".join(p["sets"]), "，参考动效", "、".join(p["motion"]))
    print("恢复路径", plan["recovery"])
    print("当前主题", theme, data["themes"][theme]["name"], variant)
    if visuals:
        print("视觉参考", "、".join(f"{k} {v}" for k,v in plan["references"].items()))
    print("流程工作台", "可交互" if plan["demo"] else "流程清单")
    print("\n以实际界面补删，记录项目特有状态。\n")
    for key,(_,component,states,outcome) in elements["items"].items():
        if key in targets:
            print(f"- **{key} {component}**　{states}。{outcome}")


if __name__ == "__main__":
    main()
