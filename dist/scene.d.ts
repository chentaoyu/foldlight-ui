import { type ThemeOptions } from './index.js';
export declare function blend(a: string, b: string, t: number): string;
export declare function sceneColors(options?: ThemeOptions & {
    color?: string;
}): {
    accent: string;
    ink: string;
    canvas: string;
    surface: string;
    muted: string;
    dark: boolean;
    on: string;
    font: string;
    mono: string;
    radius: number;
    panel: number;
    field: string;
    soft: string;
    line: string;
    sky: string;
    sun: string;
    mint: string;
    deep: string;
    haze: string;
};
export type SceneColors = ReturnType<typeof sceneColors>;
