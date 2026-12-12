import type { PageSpec } from './studio.js';
export declare function PageCanvas({ page }: {
    page: PageSpec;
}): import("react").JSX.Element;
export declare function PageBuilder({ initial, onChange, draftKey, }: {
    draftKey?: string;
    initial?: PageSpec;
    onChange?: (value: PageSpec) => void;
}): import("react").JSX.Element;
