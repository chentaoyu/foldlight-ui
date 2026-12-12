export type FlowEvent = {
    direction: 'send' | 'receive';
    bytes?: number;
    state?: 'data' | 'error' | 'done';
};
/** No payloads are retained. Events that predate subscription are not replayed. */
export declare function createFlow(): {
    emit: (e: FlowEvent) => void;
    subscribe(fn: (e: FlowEvent) => void): () => void;
    tap(direction?: FlowEvent["direction"]): TransformStream<Uint8Array<ArrayBufferLike>, Uint8Array<ArrayBufferLike>>;
};
export type Flow = ReturnType<typeof createFlow>;
export declare function StreamFlow({ flow, label, height, }: {
    flow: Flow;
    label?: string;
    height?: number;
}): import("react").JSX.Element;
