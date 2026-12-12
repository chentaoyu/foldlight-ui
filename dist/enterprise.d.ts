import { type GridColumn } from './data-grid.js';
import type { Key } from 'react';
export type TreeEntry = {
    id: string;
    label: string;
    children?: readonly TreeEntry[];
};
export declare function TreeView({ items, label, value, onChange, }: {
    items: readonly TreeEntry[];
    label: string;
    value: string;
    onChange: (id: string) => void;
}): import("react").JSX.Element;
export type FormField = {
    id: string;
    label: string;
    type?: 'text' | 'email' | 'number';
    options?: readonly string[];
    required?: boolean;
    when?: {
        field: string;
        equals: string;
    };
    validate?: (value: string) => string | undefined;
};
export declare function ConditionalForm({ fields, onSubmit, submitLabel, }: {
    fields: readonly FormField[];
    onSubmit: (values: Record<string, string>) => void;
    submitLabel?: string;
}): import("react").JSX.Element;
export declare function PermissionMatrix({ roles, permissions, value, onChange, locked, }: {
    roles: readonly string[];
    permissions: readonly string[];
    value: Record<string, string[]>;
    onChange: (next: Record<string, string[]>) => void;
    locked?: readonly string[];
}): import("react").JSX.Element;
export declare function SmartTable<T>({ label, rows, columns, rowKey, }: {
    label: string;
    rows: readonly T[];
    columns: readonly GridColumn<T>[];
    rowKey: (row: T) => Key;
}): import("react").JSX.Element;
export declare function RichTextEditor({ value, onChange, label, }: {
    value: string;
    onChange: (next: string) => void;
    label?: string;
}): import("react").JSX.Element;
export declare function FileManager({ files, onChange, maxBytes, }: {
    files: readonly File[];
    onChange: (files: File[]) => void;
    maxBytes?: number;
}): import("react").JSX.Element;
