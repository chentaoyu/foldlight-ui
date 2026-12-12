import { themes } from './index.js';
import type { Mode, Density } from './types.js';
export { themes };
export declare const kinds: {
    stat: string;
    trend: string;
    bar: string;
    donut: string;
    ranking: string;
    progress: string;
    text: string;
    table: string;
};
export type BlockKind = keyof typeof kinds;
export type PageBlock = {
    kind: BlockKind;
    title: string;
    value: string;
    span: 1 | 2 | 3;
};
export type PageSpec = {
    version: 1;
    title: string;
    theme: string;
    mode: Mode;
    density: Density;
    accent?: string;
    radius?: number;
    gap?: number;
    blocks: PageBlock[];
};
export declare const defaults: Record<BlockKind, PageBlock>;
export declare const starterPage: PageSpec;
export declare function points(value: string): {
    label: string;
    value: number;
}[];
export declare function blockError(block: PageBlock): "" | "请补齐标题和内容" | "请输入 1 至 60 项数字，用逗号隔开，可用 名称:数字" | "进度应为 0 到 100 之间的单个数字" | "此图只接受非负数" | "环形图需要至少一个正数";
export declare function parsePage(input: unknown): PageSpec;
export declare function brandVars(page: PageSpec): {
    '--vc-accent': string;
    '--vc-on-accent': string;
    '--vc-radius': string;
    '--vc-gap': string;
};
export declare function pageCSS(input: unknown): string;
export declare function pageSource(input: unknown): string;
export type ProjectPlan = {
    template: string;
    components: string[];
    theme: string;
    mode: Mode;
    density: Density;
    page?: PageSpec;
    command: string;
};
/** Offline, deterministic selection. Never interpolate user input in shell commands. */
export declare function planProject(prompt: string): ProjectPlan;
