/**
 * Living, layered GPU-only architectural backdrop for the Hero section.
 * Strictly honors MAKN Ende's 60% White/Carbon · 30% Matte Black/White · 10% Green identity
 * with organic breathing atmosphere, cursor-reactive spotlight, flowing contour beams,
 * and dual-depth scroll parallax geometry.
 */
export default function HeroAnimatedBackdrop({
    scrollY = 0,
    reducedMotion = false,
    mouse = { x: 62, y: 34, active: false },
}) {
    const gridShift = reducedMotion ? 0 : Math.min(84, scrollY * 0.14);
    const waveShift = reducedMotion ? 0 : Math.min(54, scrollY * 0.08);
    const orbitShift = reducedMotion ? 0 : Math.max(-44, scrollY * -0.07);

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
        >
            {/* Layer 1: Subtle Base Gradient Depth Wash (no flat plain white/black) */}
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-50/90 via-white to-green-50/35 dark:from-[#0C0D0E] dark:via-[#0A0A0B] dark:to-[#07110B]" />

            {/* Layer 2: Interactive Cursor-Reactive Emerald Spotlight */}
            <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                    opacity: mouse.active ? 1 : 0.72,
                    background: `radial-gradient(640px circle at ${mouse.x}% ${mouse.y}%, rgba(22, 163, 74, 0.13), transparent 64%)`,
                }}
            />

            {/* Layer 3: Organic Slow-Drifting Atmospheric Orbs (10% Green + Charcoal Depth) */}
            <div
                className="hero-aura-a absolute -right-24 -top-24 h-[520px] w-[520px] rounded-full blur-[96px]"
                style={{
                    background:
                        "radial-gradient(circle, rgba(34, 197, 94, 0.22) 0%, rgba(22, 163, 74, 0.08) 48%, transparent 72%)",
                }}
            />
            <div
                className="hero-aura-b absolute -bottom-28 -left-24 h-[460px] w-[460px] rounded-full blur-[90px]"
                style={{
                    background:
                        "radial-gradient(circle, rgba(24, 24, 27, 0.09) 0%, rgba(21, 128, 61, 0.12) 45%, transparent 72%)",
                }}
            />

            {/* Layer 4: Dual-Depth Architectural Grid + Fine Dot Matrix */}
            <div
                style={{
                    transform: `translate3d(0, ${gridShift}px, 0)`,
                }}
                className="makn-arch-grid absolute -inset-x-8 -top-16 bottom-0 opacity-90 [mask-image:radial-gradient(ellipse_85%_75%_at_52%_36%,#000_58%,transparent_100%)]"
            />
            <div
                style={{
                    transform: `translate3d(0, ${gridShift * 0.55}px, 0)`,
                }}
                className="makn-hero-dots absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_68%_60%_at_72%_44%,#000_35%,transparent_100%)]"
            />

            {/* Layer 5: Sweeping Architectural Contour Curves + Flowing Emerald Data Beams */}
            <svg
                viewBox="0 0 1440 760"
                fill="none"
                preserveAspectRatio="xMidYMid slice"
                style={{
                    transform: `translate3d(0, ${waveShift}px, 0)`,
                }}
                className="absolute inset-0 h-full w-full"
            >
                <defs>
                    <linearGradient
                        id="maknContourStroke"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                    >
                        <stop offset="0%" stopColor="#16A34A" stopOpacity="0" />
                        <stop offset="28%" stopColor="#16A34A" stopOpacity="0.28" />
                        <stop offset="68%" stopColor="#22C55E" stopOpacity="0.40" />
                        <stop offset="100%" stopColor="#16A34A" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                        id="maknNeutralContour"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                    >
                        <stop offset="0%" stopColor="#71717A" stopOpacity="0" />
                        <stop offset="50%" stopColor="#71717A" stopOpacity="0.20" />
                        <stop offset="100%" stopColor="#71717A" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Base delicate topographic ribbons */}
                <path
                    d="M-60 540 C 220 430, 440 620, 760 440 C 1020 295, 1220 350, 1500 185"
                    stroke="url(#maknNeutralContour)"
                    strokeWidth="1.25"
                />
                <path
                    d="M-40 615 C 260 500, 500 660, 820 495 C 1080 360, 1260 415, 1500 250"
                    stroke="url(#maknContourStroke)"
                    strokeWidth="1.5"
                />
                <path
                    d="M120 -30 C 340 160, 560 90, 860 220 C 1100 325, 1280 210, 1510 110"
                    stroke="url(#maknNeutralContour)"
                    strokeWidth="1.2"
                />

                {/* Animated luminous emerald beam pulses travelling along the curves */}
                <path
                    d="M-40 615 C 260 500, 500 660, 820 495 C 1080 360, 1260 415, 1500 250"
                    stroke="#22C55E"
                    strokeOpacity="0.65"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    className="hero-beam-flow"
                />
                <path
                    d="M120 -30 C 340 160, 560 90, 860 220 C 1100 325, 1280 210, 1510 110"
                    stroke="#16A34A"
                    strokeOpacity="0.45"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    className="hero-beam-flow-slow"
                />

                {/* Subtle glowing intersection nodes */}
                <g className="hero-pulse-node">
                    <circle cx="820" cy="495" r="7" fill="#22C55E" fillOpacity="0.16" />
                    <circle cx="820" cy="495" r="2.8" fill="#16A34A" />
                </g>
                <g
                    className="hero-pulse-node"
                    style={{ animationDelay: "1.2s" }}
                >
                    <circle cx="1180" cy="245" r="6" fill="#22C55E" fillOpacity="0.16" />
                    <circle cx="1180" cy="245" r="2.4" fill="#22C55E" />
                </g>
                <g
                    className="hero-pulse-node"
                    style={{ animationDelay: "2.1s" }}
                >
                    <circle cx="290" cy="510" r="6" fill="#16A34A" fillOpacity="0.14" />
                    <circle cx="290" cy="510" r="2.3" fill="#16A34A" />
                </g>
            </svg>

            {/* Layer 6: Parallax Wireframe Orbital Accents (crisp depth framing behind hero) */}
            <div
                style={{
                    transform: `translate3d(0, ${orbitShift}px, 0)`,
                }}
                className="absolute right-[6%] top-[10%] hidden lg:block"
            >
                <div className="hero-orbit-slow relative h-44 w-44 rounded-full border border-green-600/18 dark:border-green-500/20">
                    <div className="absolute inset-5 rounded-full border border-dashed border-zinc-900/10 dark:border-white/10" />
                    <span className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-green-600/70 shadow-[0_0_12px_rgba(34,197,94,0.65)] dark:bg-green-500" />
                </div>
            </div>

            <div
                style={{
                    transform: `translate3d(0, ${orbitShift * -0.7}px, 0)`,
                }}
                className="absolute bottom-[12%] left-[3%] hidden xl:block"
            >
                <div className="hero-orbit-slow relative h-28 w-28 rounded-full border border-zinc-900/10 dark:border-white/10">
                    <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-green-600/60 dark:bg-green-400" />
                </div>
            </div>
        </div>
    );
}
