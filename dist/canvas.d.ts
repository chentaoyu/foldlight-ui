import { type PageSpec } from './studio.js';
/** Studio document protocol. No React, DOM or transport dependencies. */
export type Layer = {
    id: string;
    kind: string;
    title: string;
    text?: string;
    width?: number;
    locked?: boolean;
    children?: Layer[];
    motion?: 'rise' | 'fade' | 'none' | 'particles' | 'wave' | 'fold';
    live?: 'entities' | 'transport' | 'none';
    columns?: number;
    span?: 1 | 2 | 3;
    effect?: string;
    field?: string;
    event?: 'notice' | 'navigate' | 'toggle' | 'get' | 'post';
    target?: string;
};
export type Look = {
    accent?: string;
    radius?: number;
    gap?: number;
    background?: string;
    transition?: 'particles' | 'wave' | 'fold' | 'none';
    theme: string;
    mode: 'dark' | 'light';
    density: 'regular' | 'compact';
};
export type CanvasPage = {
    id: string;
    name: string;
    children: Layer[];
    look?: Look;
};
export type CanvasDoc = {
    version: 2;
    pages: CanvasPage[];
};
export type Selection = {
    page: string;
    id: string;
};
export type ToolOp = {
    action: 'insert';
    parent: string;
    node: Layer;
    index?: number;
} | {
    action: 'update';
    id: string;
    patch: Partial<Layer>;
} | {
    action: 'move';
    id: string;
    parent: string;
    index: number;
} | {
    action: 'remove';
    id: string;
} | {
    action: 'page_style';
    look: Look;
} | {
    action: 'page_add';
    id: string;
    name: string;
} | {
    action: 'page_open';
    id: string;
} | {
    action: 'page_rename';
    name: string;
} | {
    action: 'page_remove';
} | {
    action: 'lock';
    id: string;
    locked: boolean;
};
export type Batch = {
    baseRevision: number;
    operations: ToolOp[];
};
export type View = Selection & {
    doc: CanvasDoc;
};
export type StudioState = View & {
    revision: number;
    past: View[];
    future: View[];
};
export declare const containers: string[];
export declare const blockKinds: string[];
export declare const core: string[];
export declare const probe: (v: unknown, message?: string) => void;
export declare const flatten: (nodes: Layer[]) => Layer[];
export declare function validate(doc: CanvasDoc, kinds?: readonly string[]): CanvasDoc;
/** Keep the v1 block values verbatim, including punctuation and numeric formatting. */
export declare function migratePage(input: unknown, uid?: () => string): CanvasPage;
/** Refuse lossy legacy export after the canvas grows beyond PageSpec. */
export declare function legacyPage(p: CanvasPage): PageSpec;
export declare function start(doc: CanvasDoc, kinds?: readonly string[]): StudioState;
export declare function locate(list: Layer[], id: string, blocked?: boolean): {
    list: Layer[];
    node: Layer;
    blocked: boolean;
} | undefined;
export declare function pageOf(view: View): CanvasPage;
export declare function travel(s: StudioState, redo?: boolean): StudioState;
export declare function transaction(s: StudioState, b: Batch, kinds?: readonly string[], agent?: boolean): StudioState;
