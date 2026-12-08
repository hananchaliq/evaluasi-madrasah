import InputError from "@/Components/InputError";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { useState } from "react";
import { HiOutlineEye, HiOutlineEyeSlash } from "react-icons/hi2";

const ROLES = [
    { id: "student", label: "Siswa", emailLabel: "Email Siswa", title: "Masuk Portal Siswa" },
    { id: "teacher", label: "Guru", emailLabel: "Email Guru", title: "Masuk Portal Guru" },
    { id: "admin", label: "Admin", emailLabel: "Email Administrator", title: "Masuk Panel Admin" },
];

export default function Login({ status, canResetPassword }) {
    const [showPassword, setShowPassword] = useState(false);
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        role: "student",
        remember: false,
    });

    const activeRole = ROLES.find((r) => r.id === data.role) || ROLES[0];

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <GuestLayout>
            <Head title="Masuk Sistem" />

            <div className="mb-6">
                <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-zinc-950 dark:text-white">
                    {activeRole.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Pilih peran akun Anda lalu masukkan email dan kata sandi
                    terdaftar.
                </p>
            </div>

            {status && (
                <div className="mb-4 rounded-lg border border-green-700/25 bg-green-700/10 px-3.5 py-2.5 text-xs font-medium text-green-800 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400">
                    {status}
                </div>
            )}

            {/* ROLE SWITCHER: 30% HIGH-CONTRAST BLACK/WHITE ACTIVE TAB */}
            <div
                className="mb-6 grid grid-cols-3 gap-1 rounded-lg border border-zinc-200 bg-zinc-100 p-1 dark:border-zinc-800 dark:bg-[#1A1A1F]"
                role="tablist"
                aria-label="Pilih peran akun"
            >
                {ROLES.map((role) => {
                    const active = data.role === role.id;
                    return (
                        <button
                            key={role.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setData("role", role.id)}
                            className={`motion-press rounded-md py-2 text-[13px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-green-700 ${
                                active
                                    ? "bg-zinc-950 text-white shadow-xs dark:bg-zinc-50 dark:text-zinc-950"
                                    : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                            }`}
                        >
                            {role.label}
                        </button>
                    );
                })}
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <label
                        htmlFor="email"
                        className="mb-1.5 block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        {activeRole.emailLabel}
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        autoComplete="username"
                        autoFocus
                        required
                        placeholder="nama@maknende.sch.id"
                        onChange={(e) => setData("email", e.target.value)}
                        className="block h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition focus:border-green-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-700/20 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-green-500 dark:focus:ring-green-500/20"
                    />
                    <InputError
                        message={errors.email}
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    />
                </div>

                <div>
                    <label
                        htmlFor="password"
                        className="mb-1.5 block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Kata Sandi
                    </label>
                    <div className="relative">
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={data.password}
                            autoComplete="current-password"
                            required
                            placeholder="Masukkan kata sandi"
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            className="block h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 pl-3.5 pr-11 text-sm text-zinc-950 placeholder:text-zinc-400 transition focus:border-green-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-700/20 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-green-500 dark:focus:ring-green-500/20"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                            aria-label={
                                showPassword
                                    ? "Sembunyikan kata sandi"
                                    : "Tampilkan kata sandi"
                            }
                        >
                            {showPassword ? (
                                <HiOutlineEyeSlash className="h-4 w-4" />
                            ) : (
                                <HiOutlineEye className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                    <InputError
                        message={errors.password}
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    />
                </div>

                <div className="flex items-center justify-between pt-1 text-[13px]">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-zinc-600 select-none dark:text-zinc-400">
                        <input
                            type="checkbox"
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData("remember", e.target.checked)
                            }
                            className="h-4 w-4 rounded border-zinc-300 text-green-700 focus:ring-green-700 dark:border-zinc-700 dark:bg-zinc-900"
                        />
                        <span>Ingat sesi saya</span>
                    </label>

                    {canResetPassword && (
                        <Link
                            href={route("password.request")}
                            className="font-semibold text-zinc-900 underline underline-offset-4 transition hover:text-green-700 dark:text-zinc-200 dark:hover:text-green-400"
                        >
                            Lupa sandi?
                        </Link>
                    )}
                </div>

                {/* 10% SHARP GREEN PRIMARY CTA */}
                <div className="pt-2">
                    <button
                        type="submit"
                        disabled={processing}
                        className="motion-press inline-flex h-11 w-full items-center justify-center rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-700 focus-visible:ring-offset-2 disabled:opacity-60 dark:bg-green-600 dark:hover:bg-green-700 dark:focus-visible:ring-offset-[#121215]"
                    >
                        {processing ? "Memproses..." : "Masuk Sistem"}
                    </button>
                </div>

                <div className="rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-xs leading-relaxed text-zinc-600 dark:border-zinc-800 dark:bg-[#17171B] dark:text-zinc-400">
                    Belum punya akun? Akun <strong>Siswa</strong> dan{" "}
                    <strong>Guru</strong> dibuat langsung oleh Administrator
                    MAKN Ende.
                </div>
            </form>
        </GuestLayout>
    );
}
