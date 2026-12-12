import { type ReactNode, type CSSProperties } from 'react';
export type TransitionEffect = 'particles' | 'wave' | 'fold';
export type TransitionProps = {
    open?: boolean;
    scene?: string | number;
    effect?: TransitionEffect | 'none';
    duration?: number;
    color?: string;
    children: ReactNode;
    onExited?: () => void;
    className?: string;
    style?: CSSProperties;
};
/** Keep the outgoing tree mounted until exit completes. Only the most recent scene enters. */
export declare function Transition({ open, scene, effect: requested, duration, color, children, onExited, className, style, }: TransitionProps): import("react").JSX.Element | null;
