import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route("verification.send"));
    };

    return (
        <GuestLayout>
            <Head title="Verifikasi Email" />

            <div className="mb-6">
                <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-zinc-950 dark:text-white">
                    Verifikasi Alamat Email
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                    Silakan verifikasi alamat email Anda melalui tautan yang
                    dikirim ke kotak masuk email Anda. Jika belum menerima, klik
                    tombol di bawah untuk mengirim ulang.
                </p>
            </div>

            {status === "verification-link-sent" && (
                <div className="mb-4 rounded-lg border border-green-700/25 bg-green-700/10 px-3.5 py-2.5 text-xs font-medium text-green-800 dark:border-green-500/30 dark:bg-green-500/10 dark:text-green-400">
                    Tautan verifikasi baru telah dikirim ke alamat email
                    terdaftar Anda.
                </div>
            )}

            <form onSubmit={submit} className="space-y-3">
                <button
                    type="submit"
                    disabled={processing}
                    className="motion-press inline-flex h-11 w-full items-center justify-center rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60 dark:bg-green-600 dark:hover:bg-green-700"
                >
                    {processing ? "Mengirim..." : "Kirim Ulang Email Verifikasi"}
                </button>

                <div className="text-center">
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className="text-xs font-semibold text-zinc-600 underline underline-offset-4 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                    >
                        Keluar dari sesi
                    </Link>
                </div>
            </form>
        </GuestLayout>
    );
}
