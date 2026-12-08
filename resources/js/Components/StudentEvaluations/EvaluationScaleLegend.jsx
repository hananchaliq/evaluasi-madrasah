import { evaluationScale } from "@/utils/evaluationScale";

export default function EvaluationScaleLegend({ compact = false }) {
    // Fungsi pembantu warna lingkaran mini agar sinkron dengan form utama
    const getLegendCircleColor = (score) => {
        switch (score) {
            case 1:
                return "border-purple-500/70 bg-purple-50/50 text-purple-600/90";
            case 2:
                return "border-purple-400/50 bg-purple-50/30 text-purple-500/80";
            case 3:
                return "border-slate-300 bg-slate-50 text-slate-500";
            case 4:
                return "border-emerald-400/50 bg-emerald-50/30 text-emerald-500/80";
            case 5:
                return "border-emerald-500/70 bg-emerald-50/50 text-emerald-600/90";
            default:
                return "border-slate-300 bg-slate-50 text-slate-500";
        }
    };

    return (
        <div
            className={`rounded-2xl border border-slate-200 bg-white shadow-sm ${
                compact ? "p-4" : "p-5 sm:p-6"
            }`}
        >
            <div className="space-y-4">
                {/* Header Legenda */}
                <div>
                    <h3 className="text-sm font-bold text-slate-800 sm:text-base">
                        Panduan Skala Penilaian
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                        Silakan pilih lingkaran pilihan yang paling sesuai
                        dengan kondisi Anda saat ini.
                    </p>
                </div>

                {/* Struktur Baris Keterangan yang Rinci */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-5 pt-2 border-t border-slate-100">
                    {[...evaluationScale]
                        .sort((a, b) => a.score - b.score)
                        .map((item) => {
                            const circleColor = getLegendCircleColor(
                                item.score,
                            );

                            return (
                                <div
                                    key={item.score}
                                    className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/50 p-2.5 transition sm:flex-col sm:text-center sm:p-4"
                                >
                                    {/* Representasi Bentuk Bulatan Form */}
                                    <div
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-bold text-xs sm:h-9 sm:w-9 ${circleColor}`}
                                    >
                                        {item.score}
                                    </div>

                                    {/* Informasi Teks */}
                                    <div className="min-w-0 flex-1 sm:space-y-0.5">
                                        <p className="text-xs font-bold text-slate-700 truncate">
                                            {item.label}
                                        </p>
                                        {!compact && item.description && (
                                            <p className="text-[11px] text-slate-500 leading-normal hidden sm:block">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                </div>
            </div>
        </div>
    );
}
