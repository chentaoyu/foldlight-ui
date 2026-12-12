export type Entity = {
    id: string;
    label: string;
    group?: string;
    fields?: Record<string, string | number | boolean>;
};
export type Relation = {
    source: string;
    target: string;
    label?: string;
};
export type Graph = {
    nodes: readonly Entity[];
    edges: readonly Relation[];
};
export declare function indexGraph(graph: Graph): {
    edges: number[][];
    neighbors: {
        index: number;
        edge: Relation;
        out: boolean;
    }[][];
    points: {
        x: number;
        y: number;
        z: number;
        color: string;
    }[];
    groups: string[];
    ids: Map<string, number>;
};
export type SphereProps = {
    graph: Graph;
    selectedId?: string;
    onSelect?: (node: Entity) => void;
    running?: boolean;
    label?: string;
};
export declare function EntitySphere({ graph, selectedId, onSelect, running, label, }: SphereProps): import("react").JSX.Element;
