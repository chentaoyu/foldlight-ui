import { useEffect, useLayoutEffect } from 'react';
export const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;
// Use the browser's top layer so menus stay inside the current theme and modal.
export function usePopup(open, anchor, panel, close, minWidth = 180) {
    useLayout(() => {
        const a = anchor.current, p = panel.current;
        if (!open || !a || !p)
            return;
        function place() {
            if (!a || !p)
                return;
            const rect = a.getBoundingClientRect();
            const viewport = window.visualViewport;
            const x = viewport?.offsetLeft ?? 0, y = viewport?.offsetTop ?? 0;
            const w = viewport?.width ?? innerWidth, h = viewport?.height ?? innerHeight;
            const width = Math.min(w - 20, Math.max(minWidth, rect.width));
            const below = y + h - rect.bottom - 16, above = rect.top - y - 16;
            const up = below < Math.min(286, p.scrollHeight + 2) && above > below;
            p.style.width = width + 'px';
            p.style.maxHeight = Math.max(48, Math.min(336, up ? above : below)) + 'px';
            p.style.left = Math.max(x + 10, Math.min(rect.left, x + w - width - 10)) + 'px';
            p.style.top =
                Math.max(y + 8, Math.min(y + h - p.offsetHeight - 8, up ? rect.top - 6 - p.offsetHeight : rect.bottom + 6)) + 'px';
        }
        if (p.showPopover) {
            p.setAttribute('popover', 'manual');
            p.showPopover();
        }
        place();
        function outside(e) {
            const t = e.target;
            if (!a?.contains(t) && !p?.contains(t))
                close();
        }
        // Keep layout writes outside the observer callback, including on WebKit.
        let frame = 0;
        const resize = new ResizeObserver(() => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(place);
        });
        resize.observe(a);
        resize.observe(p);
        document.addEventListener('pointerdown', outside, true);
        document.addEventListener('focusin', outside, true);
        window.addEventListener('scroll', place, true);
        window.addEventListener('resize', place);
        window.visualViewport?.addEventListener('resize', place);
        return () => {
            cancelAnimationFrame(frame);
            resize.disconnect();
            document.removeEventListener('pointerdown', outside, true);
            document.removeEventListener('focusin', outside, true);
            window.removeEventListener('scroll', place, true);
            window.removeEventListener('resize', place);
            window.visualViewport?.removeEventListener('resize', place);
            if (p.isConnected && p.hasAttribute('popover') && p.matches(':popover-open'))
                p.hidePopover();
        };
    }, [open, anchor, panel, close, minWidth]);
}
