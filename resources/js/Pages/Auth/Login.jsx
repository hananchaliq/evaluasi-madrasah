import Checkbox from "@/Components/Checkbox";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        role: "student",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    const getEmailLabel = () => {
        if (data.role === "student") return "EMAIL SISWA";
        if (data.role === "teacher") return "EMAIL GURU";
        return "EMAIL ADMIN";
    };

    const getFormTitle = () => {
        if (data.role === "student") return "Login Siswa";
        if (data.role === "teacher") return "Login Guru";
        return "Login Administrator";
    };

    return (
        <GuestLayout>
            <Head title="Log in" />

            {/* HEADER FORM */}
            <div className="mb-4">
                <span className="text-[10px] font-bold tracking-wider text-emerald-500 uppercase block animate-fade">
                    AUTENTIKASI
                </span>
                <h3 className="text-lg md:text-xl font-bold text-white tracking-tight mt-0.5 transition-all duration-300">
                    {getFormTitle()}
                </h3>
                <p className="text-[11px] text-gray-400 mt-0.5 leading-relaxed">
                    Masukkan email dan password untuk mengakses dashboard
                    sistem.
                </p>
            </div>

            {status && (
                <div className="mb-3 text-xs font-medium text-emerald-400 bg-emerald-500/10 p-2.5 rounded-xl border border-emerald-500/20">
                    {status}
                </div>
            )}

            {/* TABS SWITCHER ROLE: HOVER DAN TRANSISI AKTIF */}
            <div className="mb-4 p-1 bg-[#0b121f] rounded-xl flex gap-1 border border-gray-800">
                <button
                    type="button"
                    onClick={() => setData("role", "student")}
                    className={`flex-1 py-1.5 px-1.5 text-[10px] md:text-[11px] font-bold rounded-lg border transition-all duration-200 uppercase tracking-wider ${
                        data.role === "student"
                            ? "bg-[#1e293b] text-white border-gray-700 shadow-md"
                            : "text-gray-400 border-transparent hover:text-gray-200 hover:bg-gray-900/50"
                    }`}
                >
                    Siswa
                </button>
                <button
                    type="button"
                    onClick={() => setData("role", "teacher")}
                    className={`flex-1 py-1.5 px-1.5 text-[10px] md:text-[11px] font-bold rounded-lg border transition-all duration-200 uppercase tracking-wider ${
                        data.role === "teacher"
                            ? "bg-[#1e293b] text-white border-gray-700 shadow-md"
                            : "text-gray-400 border-transparent hover:text-gray-200 hover:bg-gray-900/50"
                    }`}
                >
                    Guru
                </button>
                <button
                    type="button"
                    onClick={() => setData("role", "admin")}
                    className={`flex-1 py-1.5 px-1.5 text-[10px] md:text-[11px] font-bold rounded-lg border transition-all duration-200 uppercase tracking-wider ${
                        data.role === "admin"
                            ? "bg-[#1e293b] text-white border-gray-700 shadow-md"
                            : "text-gray-400 border-transparent hover:text-gray-200 hover:bg-gray-900/50"
                    }`}
                >
                    Admin
                </button>
            </div>

            {/* FORM INPUTS DENGAN INDIKATOR FOCUS YANG INTERAKTIF */}
            <form onSubmit={submit} className="space-y-3.5">
                <div>
                    <InputLabel
                        htmlFor="email"
                        value={getEmailLabel()}
                        className="text-[10px] text-gray-400 font-bold tracking-wide uppercase transition-colors duration-200"
                    />
                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full bg-[#0b121f]/90 text-gray-100 text-xs rounded-lg border border-gray-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200 py-2 px-3 placeholder:text-gray-600 hover:border-gray-700"
                        placeholder="nama@domain.com"
                        isFocused={true}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                    />
                    <InputError
                        message={errors.email}
                        className="mt-1 text-xs text-red-400"
                    />
                </div>

                <div>
                    <InputLabel
                        htmlFor="password"
                        value="PASSWORD"
                        className="text-[10px] text-gray-400 font-bold tracking-wide uppercase"
                    />
                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full bg-[#0b121f]/90 text-gray-100 text-xs rounded-lg border border-gray-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all duration-200 py-2 px-3 placeholder:text-gray-600 hover:border-gray-700"
                        autoComplete="current-password"
                        onChange={(e) => setData("password", e.target.value)}
                        placeholder="•••••"
                        required
                    />
                    <InputError
                        message={errors.password}
                        className="mt-1 text-xs text-red-400"
                    />
                </div>

                {/* REMEMBER ME & FORGOT PASSWORD DENGAN HOVER EFFECT */}
                <div className="flex items-center justify-between pt-0.5 select-none">
                    <label className="flex items-center cursor-pointer group/check">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            className="rounded bg-[#0b121f] border-gray-800 text-emerald-500 focus:ring-emerald-500/30 transition-all w-3.5 h-3.5 group-hover/check:border-emerald-500/50"
                            onChange={(e) =>
                                setData("remember", e.target.checked)
                            }
                        />
                        <span className="ms-2 text-[11px] text-gray-500 group-hover/check:text-gray-300 transition-colors duration-200">
                            Ingat sesi saya
                        </span>
                    </label>

                    {canResetPassword && (
                        <Link
                            href={route("password.request")}
                            className="text-[11px] text-gray-500 hover:text-emerald-400 transition-colors duration-200"
                        >
                            Lupa sandi?
                        </Link>
                    )}
                </div>

                {/* BUTTON ACTIONS DENGAN AKTIFASI HOVER SHADOW */}
                <div className="pt-1.5">
                    <PrimaryButton
                        className="w-full inline-flex justify-center items-center py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest rounded-lg border border-transparent transition-all duration-150 active:scale-[0.99] shadow-lg shadow-emerald-950/20 hover:shadow-emerald-500/10"
                        disabled={processing}
                    >
                        {processing ? "Memproses..." : "MASUK SISTEM"}
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
