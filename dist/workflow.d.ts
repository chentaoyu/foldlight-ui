import type { GraphNode, Edge } from './plots.js';
export type FlowNode = GraphNode & {
    x: number;
    y: number;
};
export type Workflow = {
    nodes: FlowNode[];
    edges: Edge[];
};
export declare function executionOrder({ nodes, edges }: Workflow): string[] | null;
export declare function WorkflowCanvas({ value, onChange, label, }: {
    value: Workflow;
    onChange: (flow: Workflow) => void;
    label?: string;
}): import("react").JSX.Element;
