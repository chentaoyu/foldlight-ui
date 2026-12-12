export type Mode = "light" | "dark";
export type Density = "regular" | "compact";
export type Variant = `${Mode}-${Density}`;
export type Tokens = Record<string, string>;
export type ThemeMap = Record<string, {
    name: string;
    slug: string;
    variants: Record<Variant, Tokens>;
}>;
export interface ThemeOptions {
    theme?: string;
    mode?: Mode;
    density?: Density;
}
export interface Scenario {
    project: string;
    steps: string[];
    guard: string;
    recovery: string;
    focus: string[];
    checks: string[];
    themes: string[];
    motion: Record<string, string>;
    demo: string | null;
}
export interface Registry {
    version: number;
    cases: Record<string, Scenario>;
    elements: Record<string, [group: string, name: string, states: string, outcome: string]>;
    groups: Record<string, string[]>;
    visuals: Record<string, {
        group: string;
        name: string;
        details: string[];
    }>;
}
