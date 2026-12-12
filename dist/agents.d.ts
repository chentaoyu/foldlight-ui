import type { ReactNode } from 'react';
export declare function ChatComposer({ onSend, busy, label, }: {
    onSend: (message: string) => void;
    busy?: boolean;
    label?: string;
}): import("react").JSX.Element;
export type ChatMessage = {
    id: string;
    author: string;
    body: ReactNode;
    mine?: boolean;
};
export declare function MessageList({ messages }: {
    messages: ChatMessage[];
}): import("react").JSX.Element;
export type AgentEvent = {
    id: string;
    agent: string;
    task: string;
    status: 'waiting' | 'running' | 'done' | 'error';
    detail?: ReactNode;
};
export declare function AgentTimeline({ events }: {
    events: AgentEvent[];
}): import("react").JSX.Element;
