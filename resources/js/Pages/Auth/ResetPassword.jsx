import InputError from "@/Components/InputError";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, useForm } from "@inertiajs/react";

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.store"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    const inputClass =
        "block h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition focus:border-green-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-700/20 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-white dark:placeholder:text-zinc-500 dark:focus:border-green-500";

    return (
        <GuestLayout>
            <Head title="Buat Kata Sandi Baru" />

            <div className="mb-6">
                <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-zinc-950 dark:text-white">
                    Buat Kata Sandi Baru
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Masukkan kata sandi baru yang kuat untuk mengamankan akun
                    Anda.
                </p>
            </div>

            <form onSubmit={submit} className="space-y-4">
                <div>
                    <label
                        htmlFor="email"
                        className="mb-1.5 block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        autoComplete="username"
                        onChange={(e) => setData("email", e.target.value)}
                        className={inputClass}
                        required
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
                        Kata Sandi Baru
                    </label>
                    <input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        autoComplete="new-password"
                        autoFocus
                        onChange={(e) => setData("password", e.target.value)}
                        className={inputClass}
                        required
                    />
                    <InputError
                        message={errors.password}
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    />
                </div>

                <div>
                    <label
                        htmlFor="password_confirmation"
                        className="mb-1.5 block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Konfirmasi Kata Sandi Baru
                    </label>
                    <input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        autoComplete="new-password"
                        onChange={(e) =>
                            setData("password_confirmation", e.target.value)
                        }
                        className={inputClass}
                        required
                    />
                    <InputError
                        message={errors.password_confirmation}
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="motion-press inline-flex h-11 w-full items-center justify-center rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60 dark:bg-green-600 dark:hover:bg-green-700"
                >
                    {processing ? "Menyimpan..." : "Simpan Kata Sandi Baru"}
                </button>
            </form>
        </GuestLayout>
    );
}
