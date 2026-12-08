import { useEffect, useRef, useState } from "react";

/**
 * Tracks window scroll position and normalized page progress (0..1)
 * using requestAnimationFrame and passive listeners for smooth 60fps parallax.
 */
export function useScrollMotion() {
    const [state, setState] = useState({
        scrollY: 0,
        progress: 0,
        reducedMotion: false,
    });

    useEffect(() => {
        if (typeof window === "undefined") return;

        const mediaQuery = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        );
        let reduced = mediaQuery.matches;
        let rafId = null;

        const update = () => {
            rafId = null;
            const scrollY = window.scrollY || 0;
            const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            const progress =
                docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

            setState({
                scrollY: reduced ? 0 : scrollY,
                progress,
                reducedMotion: reduced,
            });
        };

        const onScroll = () => {
            if (rafId === null) {
                rafId = window.requestAnimationFrame(update);
            }
        };

        const onMotionChange = (e) => {
            reduced = e.matches;
            update();
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        mediaQuery.addEventListener?.("change", onMotionChange);

        return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            mediaQuery.removeEventListener?.("change", onMotionChange);
        };
    }, []);

    return state;
}

/**
 * Computes a clamped vertical parallax offset relative to an element's viewport center.
 */
export function useElementParallax(ref, speed = 0.08, maxOffset = 40) {
    const [offset, setOffset] = useState(0);

    useEffect(() => {
        if (typeof window === "undefined") return;
        const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches;
        if (reduced) return;

        let rafId = null;

        const compute = () => {
            rafId = null;
            const el = ref.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const viewportCenter = window.innerHeight / 2;
            const elCenter = rect.top + rect.height / 2;
            const delta = (viewportCenter - elCenter) * speed;
            const clamped = Math.max(-maxOffset, Math.min(maxOffset, delta));
            setOffset(clamped);
        };

        const onScroll = () => {
            if (rafId === null) {
                rafId = window.requestAnimationFrame(compute);
            }
        };

        compute();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });

        return () => {
            if (rafId !== null) window.cancelAnimationFrame(rafId);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, [ref, speed, maxOffset]);

    return offset;
}

/**
 * Lightweight GPU-only scroll reveal container powered by IntersectionObserver.
 */
export function Reveal({
    children,
    delay = 0,
    className = "",
    as: Component = "div",
}) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || typeof window === "undefined") {
            setVisible(true);
            return;
        }

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            !("IntersectionObserver" in window)
        ) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.05, rootMargin: "0px 0px -12px 0px" },
        );

        observer.observe(el);

        return () => observer.disconnect();
    }, []);

    return (
        <Component
            ref={ref}
            style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
            className={`reveal-base ${visible ? "reveal-visible" : ""} ${className}`}
        >
            {children}
        </Component>
    );
}
