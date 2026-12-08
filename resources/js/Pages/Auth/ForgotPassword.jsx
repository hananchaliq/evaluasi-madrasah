import InputError from "@/Components/InputError";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.email"));
    };

    return (
        <GuestLayout>
            <Head title="Lupa Kata Sandi" />

            <div className="mb-6">
                <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-zinc-950 dark:text-white">
                    Reset Kata Sandi
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                    Masukkan alamat email akun terdaftar Anda. Kami akan
                    mengirimkan tautan untuk membuat kata sandi baru.
                </p>
            </div>

            {status && (
                <div className="mb-4 rounded-lg border border-green-700/25 bg-green-700/10 px-3.5 py-2.5 text-xs font-medium text-green-800 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <label
                        htmlFor="email"
                        className="mb-1.5 block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Email Terdaftar
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        autoFocus
                        required
                        placeholder="nama@maknende.sch.id"
                        onChange={(e) => setData("email", e.target.value)}
                        className="block h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition focus:border-green-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-700/20 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-green-500"
                    />
                    <InputError
                        message={errors.email}
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="motion-press inline-flex h-11 w-full items-center justify-center rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60 dark:bg-green-600 dark:hover:bg-green-700"
                >
                    {processing
                        ? "Mengirim..."
                        : "Kirim Tautan Reset Kata Sandi"}
                </button>

                <div className="pt-1 text-center">
                    <Link
                        href={route("login")}
                        className="text-xs font-semibold text-zinc-600 underline underline-offset-4 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    >
                        Kembali ke halaman masuk
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
