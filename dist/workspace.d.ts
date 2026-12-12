import type { ReactNode } from 'react';
import type { Glyph } from './icons.js';
export declare function Icon({ glyph, size, label, stroke, }: {
    glyph: Glyph;
    size?: number;
    label?: string;
    stroke?: number;
}): import("react").JSX.Element;
export type WorkspacePage = {
    id: string;
    title: string;
    icon?: Glyph;
    content: ReactNode;
};
export declare function AppShell({ brand, actions, groups, initial, }: {
    brand: ReactNode;
    actions?: ReactNode;
    groups: {
        title: string;
        pages: WorkspacePage[];
    }[];
    initial?: string;
}): import("react").JSX.Element | null;
export declare function SplitPane({ left, right, initial, label, }: {
    left: ReactNode;
    right: ReactNode;
    initial?: number;
    label?: string;
}): import("react").JSX.Element;
