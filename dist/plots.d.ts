export type Candle = {
    label: string;
    open: number;
    high: number;
    low: number;
    close: number;
};
export type DualPoint = {
    label: string;
    left: number;
    right: number;
};
type Chart<T> = {
    label: string;
    data: readonly T[];
};
export declare function CandleChart({ label, data }: Chart<Candle>): import("react").JSX.Element;
export declare function DualAxisChart({ label, data, leftLabel, rightLabel, }: Chart<DualPoint> & {
    leftLabel: string;
    rightLabel: string;
}): import("react").JSX.Element;
export type FlowValue = {
    from: string;
    to: string;
    value: number;
};
export declare function SankeyChart({ label, data }: Chart<FlowValue>): import("react").JSX.Element;
type Leaf = {
    label: string;
    value: number;
    color?: string;
};
export declare function TreeMap({ label, data }: Chart<Leaf>): import("react").JSX.Element;
export type GraphNode = {
    id: string;
    label: string;
};
export type Edge = {
    from: string;
    to: string;
};
export declare function NetworkGraph({ label, nodes, edges, }: {
    label: string;
    nodes: readonly GraphNode[];
    edges: readonly Edge[];
}): import("react").JSX.Element;
export {};
