import type { PageSpec } from './studio.js';
export declare function PageCanvas({ page, block }: {
    page: PageSpec;
    block?: number;
}): import("react").JSX.Element | null;
export declare function PageBuilder({ initial, onChange, draftKey, }: {
    draftKey?: string;
    initial?: PageSpec;
    onChange?: (value: PageSpec) => void;
}): import("react").JSX.Element;
