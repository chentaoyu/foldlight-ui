import { type CSSProperties, type ReactNode } from 'react';
import type { MotionOptions } from './motion.js';
export type MotionProps = Omit<MotionOptions, 'amount' | 'density'> & {
    /** Particle amount, as a percentage of the standard field. */
    density?: number;
    trigger?: 'auto' | 'hover' | 'click' | 'manual';
    className?: string;
    style?: CSSProperties;
    label?: string;
    children?: ReactNode;
    value?: number;
    format?: (value: number) => string;
    /** Opacity of a decorative layer behind content. */
    opacity?: number;
};
/** Stable named components. Art scenes are lazy, content transitions never load the atlas. */
export declare function defineMotion(id: string, name: string): {
    (options: MotionProps): import("react").JSX.Element;
    displayName: string;
    motionId: string;
};
