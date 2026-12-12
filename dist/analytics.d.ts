import type { ReactNode } from 'react';
export type Datum = {
    label: string;
    value: number;
    color?: string;
};
type Chart = {
    label: string;
    data: readonly Datum[];
    format?: (value: number) => string;
};
export declare function Progress({ value, max, label, display, }: {
    value: number;
    max?: number;
    label: string;
    display?: ReactNode;
}): import("react").JSX.Element;
export declare function BarChart({ data, label, format }: Chart): import("react").JSX.Element;
export declare function DonutChart({ data, label, format, center, }: Chart & {
    center?: ReactNode;
}): import("react").JSX.Element;
export declare function Ranking({ data, label, format }: Chart): import("react").JSX.Element;
export declare function Funnel({ data, label, format }: Chart): import("react").JSX.Element;
export declare function Heatmap({ label, columns, rows, }: {
    label: string;
    columns: readonly string[];
    rows: readonly {
        label: string;
        values: readonly (number | null)[];
    }[];
}): import("react").JSX.Element;
export declare function SparkStat({ label, values, display, change, }: {
    label: string;
    values: readonly number[];
    display?: ReactNode;
    change?: number;
}): import("react").JSX.Element;
export declare function Gauge({ label, value, max }: {
    label: string;
    value: number;
    max?: number;
}): import("react").JSX.Element;
export {};
