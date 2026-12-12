import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react';
import { Dialog, Input } from './core.js';
type Label = {
    label: string;
};
export declare function Checkbox({ label, ...props }: Label & Omit<Props<'input'>, 'type'>): import("react").JSX.Element;
export declare function Textarea({ label, id, error, ...props }: Label & Props<'textarea'> & {
    error?: string;
}): import("react").JSX.Element;
export declare function PasswordInput({ label, ...props }: Omit<Props<typeof Input>, 'type'>): import("react").JSX.Element;
type Choice = {
    label: string;
    value: string;
};
type Picker = Label & {
    options: readonly Choice[];
    value: string;
    onChange: (v: string) => void;
};
export declare function RadioGroup({ label, options, value, onChange }: Picker): import("react").JSX.Element;
export declare function SearchField({ label, value, onChange, placeholder, }: Label & {
    value: string;
    onChange: (v: string) => void;
    placeholder?: string;
}): import("react").JSX.Element;
export declare function RangeField({ label, min, max, value, onChange, step, unit, }: Label & {
    min?: number;
    max?: number;
    value: number;
    onChange: (n: number) => void;
    step?: number;
    unit?: string;
}): import("react").JSX.Element;
export declare function TagEditor({ label, value, onChange, }: Label & {
    value: readonly string[];
    onChange: (tags: string[]) => void;
}): import("react").JSX.Element;
export declare function Drawer(props: Omit<Props<typeof Dialog>, 'placement'>): import("react").JSX.Element;
export declare function ConfirmDialog({ open, title, children, onClose, onConfirm, closeLabel, confirm, danger, }: Omit<Props<typeof Dialog>, 'placement'> & {
    onConfirm: () => void;
    confirm?: string;
    danger?: boolean;
}): import("react").JSX.Element;
export declare function Popover({ label, children, }: Label & {
    children: ReactNode | ((close: () => void) => ReactNode);
}): import("react").JSX.Element;
export declare function ActionMenu({ label, items, }: Label & {
    items: readonly {
        label: string;
        action: () => void;
        disabled?: boolean;
    }[];
}): import("react").JSX.Element;
export declare function Breadcrumbs({ items, label, }: {
    items: readonly {
        label: string;
        href?: string;
    }[];
    label?: string;
}): import("react").JSX.Element;
export declare function Pagination({ page, total, onChange, label, }: {
    page: number;
    total: number;
    onChange: (page: number) => void;
    label?: string;
}): import("react").JSX.Element;
export declare function Tabs({ label, items, }: Label & {
    items: readonly {
        label: string;
        content: ReactNode;
    }[];
}): import("react").JSX.Element | null;
export declare function Accordion({ items }: {
    items: readonly {
        label: string;
        content: ReactNode;
    }[];
}): import("react").JSX.Element;
export declare function Steps({ steps, current }: {
    steps: readonly string[];
    current: number;
}): import("react").JSX.Element;
export declare function Toast({ children, onDismiss }: {
    children: ReactNode;
    onDismiss: () => void;
}): import("react").JSX.Element;
export declare function Skeleton({ label, lines }: {
    label?: string;
    lines?: number;
}): import("react").JSX.Element;
export {};
