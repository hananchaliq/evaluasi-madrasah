import { router } from "@inertiajs/react";

export default function DashboardFilters({
    academicYears,
    semesters,
    filters,
    compact = false,
}) {
    const handleAcademicYearChange = (event) => {
        router.get(
            route("admin.dashboard"),
            {
                academic_year_id: event.target.value || undefined,
                semester_id: undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const handleSemesterChange = (event) => {
        router.get(
            route("admin.dashboard"),
            {
                academic_year_id: filters.academic_year_id || undefined,
                semester_id: event.target.value || undefined,
            },
            { preserveState: true, replace: true },
        );
    };

    const selectClass =
        "h-9 rounded-lg border border-zinc-200 bg-white px-3 pe-8 text-[13px] font-medium text-zinc-900 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/15 disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-800 dark:bg-[#121215] dark:text-zinc-100 dark:focus:border-green-500";

    if (compact) {
        return (
            <div className="flex flex-wrap items-center gap-2">
                <select
                    id="academic_year_id"
                    aria-label="Filter Tahun Akademik"
                    value={filters.academic_year_id ?? ""}
                    onChange={handleAcademicYearChange}
                    className={selectClass}
                >
                    <option value="">Semua Tahun Akademik</option>
                    {academicYears.map((year) => (
                        <option key={year.id} value={year.id}>
                            {year.nama}
                            {year.is_active ? " (Aktif)" : ""}
                        </option>
                    ))}
                </select>

                <select
                    id="semester_id"
                    aria-label="Filter Semester"
                    value={filters.semester_id ?? ""}
                    onChange={handleSemesterChange}
                    disabled={!filters.academic_year_id}
                    className={selectClass}
                >
                    <option value="">Semua Semester</option>
                    {semesters.map((semester) => (
                        <option key={semester.id} value={semester.id}>
                            {semester.nama}
                            {semester.is_active ? " (Aktif)" : ""}
                        </option>
                    ))}
                </select>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-[#121215] sm:p-5">
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label
                        htmlFor="academic_year_id"
                        className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400"
                    >
                        Tahun Akademik
                    </label>
                    <select
                        id="academic_year_id"
                        value={filters.academic_year_id ?? ""}
                        onChange={handleAcademicYearChange}
                        className={`mt-1.5 block w-full ${selectClass}`}
                    >
                        <option value="">Semua Tahun Akademik</option>
                        {academicYears.map((year) => (
                            <option key={year.id} value={year.id}>
                                {year.nama}
                                {year.is_active ? " (Aktif)" : ""}
                            </option>
                        ))}
                    </select>
                </div>

                <div>
                    <label
                        htmlFor="semester_id"
                        className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400"
                    >
                        Semester
                    </label>
                    <select
                        id="semester_id"
                        value={filters.semester_id ?? ""}
                        onChange={handleSemesterChange}
                        disabled={!filters.academic_year_id}
                        className={`mt-1.5 block w-full ${selectClass}`}
                    >
                        <option value="">Semua Semester</option>
                        {semesters.map((semester) => (
                            <option key={semester.id} value={semester.id}>
                                {semester.nama}
                                {semester.is_active ? " (Aktif)" : ""}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </div>
    );
}
