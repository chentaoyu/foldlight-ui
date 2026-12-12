import { catalog } from './catalog-data.js';
import type { ThemeOptions } from './types.js';
export { catalog };
export declare function searchVisuals(query: string): {
    group: string;
    name: string;
    details: string[];
    id: string;
}[];
export declare function getBrief(name: string, options?: ThemeOptions & {
    visuals?: string[];
    extra?: string[];
}): {
    checks: {
        [k: string]: string[];
    };
    references: {
        [k: string]: string;
    };
    theme: string;
    variant: string;
    tokens: {
        [x: string]: string;
    };
    project: string;
    steps: string[];
    guard: string;
    recovery: string;
    focus: string[];
    themes: string[];
    motion: Record<string, string>;
    demo: string | null;
    version: number;
    name: string;
};
