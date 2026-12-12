export type MotionEventRecord = {
    type: string;
    targetId: string;
    operationId: string;
    phase: 'start' | 'progress' | 'success' | 'error' | 'cancel' | 'retry';
    progress?: number;
    timestamp: number;
};
type Listener = (event: MotionEventRecord) => void;
/** One operation per target. Acceptance is independent of any renderer or business result. */
export declare function createMotionRuntime(): {
    emit: (input: MotionEventRecord) => boolean;
    subscribe: (targetId: string, listener: Listener) => () => void;
    dispose: () => void;
};
export {};
