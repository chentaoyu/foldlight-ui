import type { ComponentPropsWithoutRef, Key, ReactNode } from 'react';
import type { ThemeOptions } from './types.js';
type Box = ComponentPropsWithoutRef<'div'>;
type Tone = 'neutral' | 'positive' | 'danger';
export declare function Theme({ theme, mode, density, className, ...props }: Box & ThemeOptions): import("react").JSX.Element;
export declare function Stack({ className, ...props }: Box): import("react").JSX.Element;
export declare function Row({ className, ...props }: Box): import("react").JSX.Element;
export declare function Grid({ minWidth, style, className, ...props }: Box & {
    minWidth?: number;
}): import("react").JSX.Element;
export declare function Card({ className, ...props }: Box): import("react").JSX.Element;
export declare function PageHeader({ title, description, actions, }: {
    title: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
}): import("react").JSX.Element;
export declare const Button: import("react").ForwardRefExoticComponent<Omit<import("react").DetailedHTMLProps<import("react").ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>, "ref"> & {
    variant?: "primary" | "outline" | "quiet" | "danger";
    busy?: boolean;
} & import("react").RefAttributes<HTMLButtonElement>>;
export declare function Badge({ tone, className, ...props }: ComponentPropsWithoutRef<'span'> & {
    tone?: Tone;
}): import("react").JSX.Element;
export declare function Alert({ tone, className, ...props }: Box & {
    tone?: Tone;
}): import("react").JSX.Element;
export declare function Stat({ label, value, note }: {
    label: ReactNode;
    value: ReactNode;
    note?: ReactNode;
}): import("react").JSX.Element;
type FieldProps = {
    label: ReactNode;
    error?: string;
};
export declare const Input: import("react").ForwardRefExoticComponent<Omit<import("react").DetailedHTMLProps<import("react").InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "ref"> & FieldProps & import("react").RefAttributes<HTMLInputElement>>;
export declare const Select: import("react").ForwardRefExoticComponent<Omit<import("react").DetailedHTMLProps<import("react").SelectHTMLAttributes<HTMLSelectElement>, HTMLSelectElement>, "ref"> & {
    label: ReactNode;
} & import("react").RefAttributes<HTMLSelectElement>>;
export declare function Switch({ label, ...props }: Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'role'> & {
    label: ReactNode;
}): import("react").JSX.Element;
export declare function Segmented({ label, options, value, onChange, }: {
    label: string;
    options: ReadonlyArray<{
        value: string;
        label: ReactNode;
    }>;
    value: string;
    onChange: (value: string) => void;
}): import("react").JSX.Element;
export declare function EmptyState({ title, action }: {
    title: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
export type Column<T> = {
    id: string;
    header: ReactNode;
    cell: (row: T) => ReactNode;
    align?: 'left' | 'right' | 'center';
};
export declare function DataTable<T>({ label, columns, rows, rowKey, empty, }: {
    label: string;
    columns: ReadonlyArray<Column<T>>;
    rows: readonly T[];
    rowKey: (row: T) => Key;
    empty?: ReactNode;
}): import("react").JSX.Element;
export declare function Dialog({ open, title, onClose, children, closeLabel, placement, }: {
    open: boolean;
    title: ReactNode;
    onClose: () => void;
    children: ReactNode;
    closeLabel?: string;
    placement?: 'center' | 'end';
}): import("react").JSX.Element;
export declare function Trend({ values, label }: {
    values: readonly number[];
    label: string;
}): import("react").JSX.Element;
export {};
