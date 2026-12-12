import { useEffect } from 'react';
import type { RefObject } from 'react';
export declare const useLayout: typeof useEffect;
export declare function usePopup(open: boolean, anchor: RefObject<HTMLElement | null>, panel: RefObject<HTMLElement | null>, close: () => void, minWidth?: number): void;
