const phases = new Set(['start', 'progress', 'success', 'error', 'cancel', 'retry']);
const validId = (id) => typeof id === 'string' && id.trim().length > 0;
// Copy only the public fields. Never hold a reference to a request or a DOM event.
function snapshot(input) {
    if (!input || typeof input !== 'object' || Array.isArray(input))
        return;
    const { type, targetId, operationId, phase, timestamp, progress } = input;
    if (!validId(type) ||
        !validId(targetId) ||
        !validId(operationId) ||
        !phases.has(phase) ||
        !Number.isFinite(timestamp) ||
        timestamp < 0 ||
        (phase === 'progress' && progress === undefined) ||
        (progress !== undefined && (!Number.isFinite(progress) || progress < 0 || progress > 1)))
        return;
    const event = { type, targetId, operationId, phase, timestamp };
    if (progress !== undefined)
        event.progress = progress;
    return Object.freeze(event);
}
function accepts(target, event) {
    const { type, operationId, phase, timestamp, progress } = event;
    if (!target)
        return phase === 'start';
    const { last, seen } = target;
    // Equal timestamps are common when multiple phases run in one clock tick.
    if (timestamp < last.timestamp)
        return false;
    if (phase === 'start')
        return !seen.has(operationId);
    if (type !== last.type)
        return false;
    if (phase === 'retry')
        return last.phase === 'error' && !seen.has(operationId);
    if (operationId !== last.operationId)
        return false;
    if (last.phase === 'success' || last.phase === 'error' || last.phase === 'cancel')
        return false;
    if (progress !== undefined && last.progress !== undefined) {
        if (progress < last.progress || (phase === 'progress' && progress === last.progress))
            return false;
    }
    return true;
}
/** One operation per target. Acceptance is independent of any renderer or business result. */
export function createMotionRuntime() {
    const targets = new Map();
    const bindings = new Map();
    const pending = [];
    let disposed = false;
    let dispatching = false;
    function subscribe(targetId, listener) {
        if (disposed || !validId(targetId) || typeof listener !== 'function')
            return () => { };
        const group = bindings.get(targetId) ?? new Map();
        const key = Symbol();
        group.set(key, listener);
        bindings.set(targetId, group);
        return () => {
            const current = bindings.get(targetId);
            if (current?.delete(key) && !current.size)
                bindings.delete(targetId);
        };
    }
    function emit(input) {
        if (disposed)
            return false;
        const event = snapshot(input);
        if (!event)
            return false;
        const { targetId, operationId } = event;
        const target = targets.get(targetId);
        if (!accepts(target, event))
            return false;
        const seen = target?.seen ?? new Set();
        seen.add(operationId);
        targets.set(targetId, { last: event, seen });
        const group = bindings.get(targetId);
        if (!group)
            return true;
        // Nested emit calls enqueue behind this event so every observer sees the same order.
        pending.push({ event, recipients: [...group.keys()] });
        if (dispatching)
            return true;
        dispatching = true;
        try {
            for (const { event, recipients } of pending) {
                for (const key of recipients) {
                    const notify = bindings.get(event.targetId)?.get(key);
                    if (!notify)
                        continue;
                    try {
                        const result = notify(event);
                        if (result && typeof result === 'object' && 'then' in result)
                            void Promise.resolve(result).catch(() => { });
                    }
                    catch {
                        // A renderer cannot roll back accepted events or interrupt other targets.
                    }
                }
            }
        }
        finally {
            pending.length = 0;
            dispatching = false;
        }
        return true;
    }
    function dispose() {
        disposed = true;
        bindings.clear();
        targets.clear();
        pending.length = 0;
    }
    return { emit, subscribe, dispose };
}
