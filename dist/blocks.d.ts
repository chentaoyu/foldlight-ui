import type { ReactNode } from 'react';
export declare function Avatar({ name, src }: {
    name: string;
    src?: string;
}): import("react").JSX.Element;
export declare function ActivityList({ items, }: {
    items: readonly {
        title: ReactNode;
        detail?: ReactNode;
        time?: string;
    }[];
}): import("react").JSX.Element;
export declare function KeyValues({ entries }: {
    entries: readonly [string, ReactNode][];
}): import("react").JSX.Element;
export declare function PaymentCard({ issuer, last4, holder, frozen, }: {
    issuer: string;
    last4: string;
    holder: string;
    frozen?: boolean;
}): import("react").JSX.Element;
export declare function BudgetCard({ name, spent, limit, actions, }: {
    name: string;
    spent: number;
    limit: number;
    actions?: ReactNode;
}): import("react").JSX.Element;
export declare function InvoiceSummary({ items, currency, }: {
    items: readonly {
        name: string;
        amount: number;
    }[];
    currency?: string;
}): import("react").JSX.Element;
type Mode = 'login' | 'signup' | 'reset';
export declare function AuthForm({ mode, onSubmit, busy, error, }: {
    mode: Mode;
    onSubmit: (fields: {
        email: string;
        password?: string;
    }) => void;
    busy?: boolean;
    error?: string;
}): import("react").JSX.Element;
export declare function NoteEditor({ label, value, onChange, }: {
    label: string;
    value: string;
    onChange: (s: string) => void;
}): import("react").JSX.Element;
export {};
