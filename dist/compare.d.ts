export type ComparisonSeries = {
    name: string;
    values: readonly number[];
    color?: string;
};
export declare function CompareChart({ label, labels, series, format, }: {
    label: string;
    labels: readonly string[];
    series: readonly ComparisonSeries[];
    format?: (value: number) => string;
}): import("react").JSX.Element;
