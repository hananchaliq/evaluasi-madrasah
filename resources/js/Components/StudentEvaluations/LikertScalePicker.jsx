import { useState } from "react";

/**
 * 5-Step Color Spectrum for Circular Likert Evaluation:
 * 1 (STS) Bright Red -> 2 (TS) Coral-Orange -> 3 (N) Neutral Grey -> 4 (S) Soft Green -> 5 (SS) Bright Vivid Green
 */
export const LIKERT_SPECTRUM = [
    {
        score: 1,
        short: "STS",
        label: "Sangat Tidak Sesuai",
        feedback: "Perlu perhatian segera",
        solid: "#EF4444",
        gradient: "radial-gradient(circle at 32% 28%, #FF6B6B 0%, #EF4444 55%, #DC2626 100%)",
        ringColor: "#EF4444",
        softBgLight: "rgba(239, 68, 68, 0.10)",
        softBgDark: "rgba(239, 68, 68, 0.18)",
        borderLight: "rgba(239, 68, 68, 0.42)",
        borderDark: "rgba(248, 113, 113, 0.48)",
        glow: "0 10px 26px -6px rgba(239, 68, 68, 0.52)",
        textClass: "text-red-600 dark:text-red-400",
        pillBgClass: "bg-red-500/12 border-red-500/35 text-red-700 dark:bg-red-500/20 dark:border-red-400/40 dark:text-red-300",
    },
    {
        score: 2,
        short: "TS",
        label: "Tidak Sesuai",
        feedback: "Masih perlu perbaikan",
        solid: "#EA6A47",
        gradient: "radial-gradient(circle at 32% 28%, #FB923C 0%, #EB6B40 55%, #D9552D 100%)",
        ringColor: "#F97316",
        softBgLight: "rgba(249, 115, 22, 0.10)",
        softBgDark: "rgba(249, 115, 22, 0.18)",
        borderLight: "rgba(249, 115, 22, 0.40)",
        borderDark: "rgba(251, 146, 60, 0.45)",
        glow: "0 10px 26px -6px rgba(249, 115, 22, 0.46)",
        textClass: "text-orange-600 dark:text-orange-400",
        pillBgClass: "bg-orange-500/12 border-orange-500/35 text-orange-700 dark:bg-orange-500/20 dark:border-orange-400/40 dark:text-orange-300",
    },
    {
        score: 3,
        short: "N",
        label: "Netral",
        feedback: "Cukup memadai",
        solid: "#71717A",
        gradient: "radial-gradient(circle at 32% 28%, #A1A1AA 0%, #71717A 58%, #52525B 100%)",
        ringColor: "#71717A",
        softBgLight: "rgba(113, 113, 122, 0.11)",
        softBgDark: "rgba(161, 161, 170, 0.18)",
        borderLight: "rgba(113, 113, 122, 0.40)",
        borderDark: "rgba(161, 161, 170, 0.45)",
        glow: "0 10px 24px -6px rgba(113, 113, 122, 0.45)",
        textClass: "text-zinc-600 dark:text-zinc-300",
        pillBgClass: "bg-zinc-500/12 border-zinc-400/45 text-zinc-700 dark:bg-zinc-500/20 dark:border-zinc-500/45 dark:text-zinc-200",
    },
    {
        score: 4,
        short: "S",
        label: "Sesuai",
        feedback: "Sudah baik & nyaman",
        solid: "#47A86C",
        gradient: "radial-gradient(circle at 32% 28%, #68C98D 0%, #44A469 58%, #2E8B53 100%)",
        ringColor: "#47A86C",
        softBgLight: "rgba(71, 168, 108, 0.11)",
        softBgDark: "rgba(74, 222, 128, 0.14)",
        borderLight: "rgba(71, 168, 108, 0.44)",
        borderDark: "rgba(74, 222, 128, 0.40)",
        glow: "0 10px 26px -6px rgba(71, 168, 108, 0.46)",
        textClass: "text-emerald-700 dark:text-emerald-400",
        pillBgClass: "bg-emerald-500/12 border-emerald-500/35 text-emerald-700 dark:bg-emerald-500/18 dark:border-emerald-400/40 dark:text-emerald-300",
    },
    {
        score: 5,
        short: "SS",
        label: "Sangat Sesuai",
        feedback: "Luar biasa & inspiratif",
        solid: "#16D45E",
        gradient: "radial-gradient(circle at 32% 28%, #4ADE80 0%, #22C55E 52%, #16A34A 100%)",
        ringColor: "#22C55E",
        softBgLight: "rgba(34, 197, 94, 0.13)",
        softBgDark: "rgba(34, 197, 94, 0.22)",
        borderLight: "rgba(34, 197, 94, 0.50)",
        borderDark: "rgba(74, 222, 128, 0.58)",
        glow: "0 12px 28px -5px rgba(34, 197, 94, 0.58)",
        textClass: "text-green-600 dark:text-green-400",
        pillBgClass: "bg-green-500/15 border-green-500/45 text-green-700 dark:bg-green-500/22 dark:border-green-400/50 dark:text-green-300",
    },
];

export const LIKERT_TRACK_GRADIENT =
    "linear-gradient(90deg, #EF4444 0%, #EA6A47 25%, #71717A 50%, #47A86C 75%, #22C55E 100%)";

export function getSpectrumItem(score) {
    const rounded = Math.max(1, Math.min(5, Math.round(Number(score) || 3)));
    return LIKERT_SPECTRUM.find((item) => item.score === rounded) || LIKERT_SPECTRUM[2];
}

/**
 * Custom animated expressive vector mood icons for Likert scores 1..5.
 * Clean geometric strokes — crisp in any size and dark/light theme.
 */
export function LikertMoodIcon({
    score,
    className = "h-6 w-6",
    animated = false,
}) {
    const animClass = animated ? `mood-anim-${score}` : "";

    return (
        <svg
            viewBox="0 0 32 32"
            fill="none"
            className={`${className} ${animClass}`}
            aria-hidden="true"
        >
            {score === 1 && (
                <>
                    {/* Furrowed brows */}
                    <path
                        d="M9 11.2L13.4 13.4"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                    <path
                        d="M23 11.2L18.6 13.4"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                    {/* Eyes */}
                    <circle cx="11.5" cy="15.5" r="1.45" fill="currentColor" />
                    <circle cx="20.5" cy="15.5" r="1.45" fill="currentColor" />
                    {/* Deep frown */}
                    <path
                        d="M10.5 23C12 19.6 20 19.6 21.5 23"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />
                </>
            )}

            {score === 2 && (
                <>
                    {/* Soft tilted brows */}
                    <path
                        d="M9.5 11.8L13 12.6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                    />
                    <path
                        d="M22.5 11.8L19 12.6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                    />
                    {/* Eyes */}
                    <circle cx="11.5" cy="15.2" r="1.5" fill="currentColor" />
                    <circle cx="20.5" cy="15.2" r="1.5" fill="currentColor" />
                    {/* Slight frown */}
                    <path
                        d="M11.5 21.8C13.6 20.1 18.4 20.1 20.5 21.8"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                </>
            )}

            {score === 3 && (
                <>
                    {/* Calm neutral eyes */}
                    <circle cx="11.4" cy="13.8" r="1.65" fill="currentColor" />
                    <circle cx="20.6" cy="13.8" r="1.65" fill="currentColor" />
                    {/* Straight neutral line */}
                    <path
                        d="M11.2 20.8H20.8"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />
                </>
            )}

            {score === 4 && (
                <>
                    {/* Friendly eyes */}
                    <circle cx="11.4" cy="13.5" r="1.65" fill="currentColor" />
                    <circle cx="20.6" cy="13.5" r="1.65" fill="currentColor" />
                    {/* Warm smile */}
                    <path
                        d="M10.8 19.2C12.4 22.2 19.6 22.2 21.2 19.2"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                    />
                </>
            )}

            {score === 5 && (
                <>
                    {/* Joyful happy arc eyes */}
                    <path
                        d="M9.2 14C10.1 11.6 12.7 11.6 13.6 14"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                    <path
                        d="M18.4 14C19.3 11.6 21.9 11.6 22.8 14"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                    />
                    {/* Wide beaming smile */}
                    <path
                        d="M9.8 18.4C11.4 23.4 20.6 23.4 22.2 18.4Z"
                        fill="currentColor"
                        fillOpacity="0.22"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinejoin="round"
                    />
                </>
            )}
        </svg>
    );
}

/**
 * Interactive Circular Likert 1–5 Picker with:
 * - Round tactile buttons (no boxes)
 * - 5-step color gradient (Bright Red -> Coral-Orange -> Neutral Grey -> Soft Green -> Bright Green)
 * - Expressive animated mood SVG icons + click ripple ring + hover lift & description
 * - Full keyboard/radio accessibility & readOnly support
 */
export default function LikertScalePicker({
    name,
    value,
    onChange,
    readOnly = false,
    size = "md",
    ariaLabel = "Pilihan skala evaluasi 1 sampai 5",
    showFullLabels = false,
}) {
    const [hoveredScore, setHoveredScore] = useState(null);
    const [pulseKey, setPulseKey] = useState(0);

    const selectedScore = Number(value) || null;
    const isCompact = size === "sm";

    const circleSize = isCompact
        ? "h-12 w-12 sm:h-[52px] sm:w-[52px]"
        : "h-13 w-13 sm:h-15 sm:w-15";

    const iconSize = isCompact ? "h-6 w-6 sm:h-7 sm:w-7" : "h-7 w-7 sm:h-8 sm:w-8";

    const handleSelect = (score) => {
        if (readOnly) return;
        setPulseKey((prev) => prev + 1);
        onChange?.(score);
    };

    const previewItem =
        hoveredScore !== null
            ? getSpectrumItem(hoveredScore)
            : selectedScore !== null
              ? getSpectrumItem(selectedScore)
              : null;

    return (
        <div className="select-none">
            <div className="relative pt-1">
                {/* Continuous horizontal gradient spectrum connector line (center of 1 -> center of 5) */}
                <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-[10%] right-[10%] h-[3px] rounded-full opacity-30 dark:opacity-35 ${
                        isCompact ? "top-[28px] sm:top-[30px]" : "top-[30px] sm:top-[34px]"
                    }`}
                    style={{ background: LIKERT_TRACK_GRADIENT }}
                />

                {/* Highlighted active progress bar clipped smoothly along true spectrum without color compression */}
                {selectedScore !== null && selectedScore > 1 && (
                    <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-[10%] right-[10%] h-[3.5px] rounded-full transition-all duration-300 ${
                            isCompact ? "top-[28px] sm:top-[30px]" : "top-[30px] sm:top-[34px]"
                        }`}
                        style={{
                            background: LIKERT_TRACK_GRADIENT,
                            clipPath: `inset(0 ${100 - (selectedScore - 1) * 25}% 0 0 round 999px)`,
                        }}
                    />
                )}

                {/* 5 Circular Mood Buttons */}
                <div
                    role="radiogroup"
                    aria-label={ariaLabel}
                    className="relative z-10 grid grid-cols-5 gap-1.5 sm:gap-3"
                >
                    {LIKERT_SPECTRUM.map((item) => {
                        const isSelected = selectedScore === item.score;
                        const isHovered = hoveredScore === item.score;
                        const inputId = `${name}_score_${item.score}`;

                        return (
                            <label
                                key={item.score}
                                htmlFor={inputId}
                                title={`${item.score} — ${item.label}`}
                                onMouseEnter={() =>
                                    !readOnly && setHoveredScore(item.score)
                                }
                                onMouseLeave={() => setHoveredScore(null)}
                                className={`group flex flex-col items-center text-center ${
                                    readOnly
                                        ? "cursor-default opacity-80"
                                        : "cursor-pointer"
                                }`}
                            >
                                <input
                                    id={inputId}
                                    type="radio"
                                    name={name}
                                    value={item.score}
                                    checked={isSelected}
                                    disabled={readOnly}
                                    onChange={() => handleSelect(item.score)}
                                    className="peer sr-only"
                                />

                                {/* Circular Interactive Orb Button */}
                                <span className="relative inline-flex items-center justify-center">
                                    {/* Expanding ripple ring on click/select */}
                                    {isSelected && (
                                        <span
                                            key={`ripple-${item.score}-${pulseKey}`}
                                            aria-hidden="true"
                                            className="likert-ripple pointer-events-none absolute inset-0 rounded-full border-2"
                                            style={{
                                                borderColor: item.ringColor,
                                            }}
                                        />
                                    )}

                                    {/* Sparkle rays exclusively for Score 5 (SS) celebration */}
                                    {isSelected && item.score === 5 && (
                                        <svg
                                            key={`spark-${pulseKey}`}
                                            viewBox="0 0 64 64"
                                            aria-hidden="true"
                                            className="mood-spark-burst pointer-events-none absolute -inset-2.5 h-[calc(100%+20px)] w-[calc(100%+20px)] text-green-500"
                                        >
                                            <circle cx="32" cy="4" r="2.2" fill="currentColor" />
                                            <circle cx="58" cy="20" r="2" fill="currentColor" />
                                            <circle cx="56" cy="48" r="1.8" fill="currentColor" />
                                            <circle cx="8" cy="48" r="1.8" fill="currentColor" />
                                            <circle cx="6" cy="20" r="2" fill="currentColor" />
                                        </svg>
                                    )}

                                    <span
                                        className={`relative flex items-center justify-center rounded-full border-2 transition-all duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-[#121215] ${circleSize} ${
                                            isSelected
                                                ? "likert-pop border-transparent text-white"
                                                : "bg-white dark:bg-[#16161B] group-hover:-translate-y-1 group-hover:scale-110"
                                        }`}
                                        style={
                                            isSelected
                                                ? {
                                                      background: item.gradient,
                                                      boxShadow: item.glow,
                                                  }
                                                : {
                                                      borderColor: isHovered
                                                          ? item.solid
                                                          : item.borderLight,
                                                      color: item.solid,
                                                      boxShadow: isHovered
                                                          ? `0 8px 20px -6px ${item.borderLight}`
                                                          : undefined,
                                                  }
                                        }
                                    >
                                        {/* Soft color tint inside unselected circle */}
                                        {!isSelected && (
                                            <span
                                                aria-hidden="true"
                                                className="pointer-events-none absolute inset-0 rounded-full transition-opacity duration-200"
                                                style={{
                                                    backgroundColor:
                                                        item.softBgLight,
                                                    opacity: isHovered ? 1 : 0.75,
                                                }}
                                            />
                                        )}

                                        <span
                                            key={
                                                isSelected
                                                    ? `icon-${item.score}-${pulseKey}`
                                                    : `idle-${item.score}`
                                            }
                                            className="relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                                        >
                                            <LikertMoodIcon
                                                score={item.score}
                                                className={iconSize}
                                                animated={isSelected}
                                            />
                                        </span>

                                        {/* Circular numeric badge tucked at top-right */}
                                        <span
                                            className={`num-clean absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-extrabold leading-none shadow-xs transition-transform duration-200 ${
                                                isSelected
                                                    ? "scale-105 border-white bg-[#111113] text-white dark:border-zinc-900 dark:bg-white dark:text-zinc-950"
                                                    : "border-zinc-200 bg-white text-zinc-700 group-hover:scale-110 dark:border-zinc-700 dark:bg-[#1E1E24] dark:text-zinc-200"
                                            }`}
                                        >
                                            {item.score}
                                        </span>
                                    </span>
                                </span>

                                {/* Short & Optional Full Label Below Circle */}
                                <span
                                    className={`mt-2 text-[11.5px] font-bold tracking-tight transition-colors ${
                                        isSelected
                                            ? item.textClass
                                            : "text-zinc-600 group-hover:text-zinc-950 dark:text-zinc-400 dark:group-hover:text-white"
                                    }`}
                                >
                                    {item.short}
                                </span>

                                {showFullLabels && (
                                    <span
                                        className={`mt-0.5 hidden text-[10.5px] leading-tight sm:block ${
                                            isSelected
                                                ? "font-semibold text-zinc-900 dark:text-zinc-100"
                                                : "text-zinc-400 dark:text-zinc-500"
                                        }`}
                                    >
                                        {item.label}
                                    </span>
                                )}
                            </label>
                        );
                    })}
                </div>
            </div>

            {/* Subtle live hover/selected descriptor caption on compact screens or simulator */}
            {!showFullLabels && (
                <div className="mt-2.5 flex min-h-[20px] items-center justify-between text-[11px]">
                    <span className="text-zinc-400 dark:text-zinc-500">
                        {hoveredScore !== null
                            ? "Pratinjau pilihan:"
                            : selectedScore !== null
                              ? "Pilihan aktif:"
                              : "Ketuk lingkaran ekspresi:"}
                    </span>
                    {previewItem ? (
                        <span
                            key={`preview-${previewItem.score}`}
                            className={`motion-fade inline-flex items-center gap-1.5 font-semibold ${previewItem.textClass}`}
                        >
                            <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: previewItem.solid }}
                            />
                            <span>
                                {previewItem.score} · {previewItem.label}
                            </span>
                        </span>
                    ) : (
                        <span className="text-zinc-400 dark:text-zinc-500">
                            STS (1) hingga SS (5)
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}
