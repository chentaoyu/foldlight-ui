import type { Key, ReactNode } from 'react';
export type GridColumn<T> = {
    id: string;
    title: string;
    group?: string;
    width?: number;
    align?: 'left' | 'right';
    value: (row: T) => number | string;
    render?: (row: T) => ReactNode;
    editable?: boolean;
    validate?: (text: string, row: T) => string | undefined;
};
export type GridEdit<T> = {
    row: T;
    column: string;
    value: string;
};
/** Fixed-height rows. Keep edits in the parent so filtering never changes row identity. */
export declare function DataGrid<T>({ rows, columns, rowKey, onEdit, label, height, frozen, }: {
    rows: readonly T[];
    columns: readonly GridColumn<T>[];
    rowKey: (row: T) => Key;
    onEdit?: (edit: GridEdit<T>) => void;
    label: string;
    height?: number;
    frozen?: number;
}): import("react").JSX.Element;
