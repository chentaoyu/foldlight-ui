export declare function FileDropzone({ onFile, accept, maxBytes, label, }: {
    onFile: (file: File) => void;
    accept?: string;
    maxBytes?: number;
    label?: string;
}): import("react").JSX.Element;
export declare function PdfViewer({ file, title, height, page, }: {
    file: Blob | null;
    title?: string;
    height?: number;
    page?: number;
}): import("react").JSX.Element;
export type DateInterval = {
    start: string;
    end: string;
};
export declare function DateRange({ value, onChange, }: {
    value: DateInterval;
    onChange: (next: DateInterval) => void;
}): import("react").JSX.Element;
export type FilterRule = {
    field: string;
    op: 'contains' | 'equals' | 'gte' | 'lte';
    value: string;
};
export type FilterGroup = {
    mode: 'all' | 'any';
    rules: FilterRule[];
};
export declare function FilterBuilder({ fields, value, onChange, }: {
    fields: {
        id: string;
        label: string;
        numeric?: boolean;
    }[];
    value: FilterGroup;
    onChange: (next: FilterGroup) => void;
}): import("react").JSX.Element;
