import type { ThemeOptions } from './index.js';
export declare const motionIds: readonly string[];
export type MotionOptions = ThemeOptions & {
    color?: string;
    amount?: number;
    duration?: number;
    direction?: 'normal' | 'reverse';
    loop?: boolean;
    onFinish?: () => void;
    running?: boolean;
    speed?: number;
    low?: boolean;
    before?: boolean;
    progress?: number;
    onProgress?: (value: number) => void;
};
/** Mount into an empty node. Normalized progress is in [0,1]. Dispose on unmount. */
export declare function mountMotion(host: HTMLElement, id: string, options?: MotionOptions): {
    play: (value: boolean) => void;
    seek: (progress: number) => void;
    destroy(): void;
};
