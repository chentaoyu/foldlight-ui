import { themes } from './theme-data.js';
import type { ThemeOptions } from './types.js';
export type * from './types.js';
export { themes };
export declare function themeId(name?: string): string;
export declare function getTokens({ theme, mode, density }?: ThemeOptions): {
    [x: string]: string;
};
export declare function themeCSS(options?: ThemeOptions): string;
export declare function applyTheme(element: HTMLElement, options?: ThemeOptions): void;
