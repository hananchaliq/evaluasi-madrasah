import InputError from "@/Components/InputError";
import { Transition } from "@headlessui/react";
import { Link, useForm, usePage } from "@inertiajs/react";

export default function UpdateProfileInformation({
    mustVerifyEmail,
    status,
    className = "",
}) {
    const user = usePage().props.auth.user;

    const { data, setData, patch, errors, processing, recentlySuccessful } =
        useForm({
            name: user.name,
            email: user.email,
        });

    const submit = (e) => {
        e.preventDefault();
        patch(route("profile.update"));
    };

    const inputClass =
        "mt-1.5 block h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 transition focus:border-green-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-700/20 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-white dark:focus:border-green-500";

    return (
        <section className={className}>
            <header>
                <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                    Informasi Profil
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Perbarui nama tampilan dan alamat email akun Anda.
                </p>
            </header>

            <form onSubmit={submit} className="mt-5 space-y-4">
                <div>
                    <label
                        htmlFor="name"
                        className="block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Nama Lengkap
                    </label>
                    <input
                        id="name"
                        type="text"
                        className={inputClass}
                        value={data.name}
                        onChange={(e) => setData("name", e.target.value)}
                        required
                        autoComplete="name"
                    />
                    <InputError
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                        message={errors.name}
                    />
                </div>

                <div>
                    <label
                        htmlFor="email"
                        className="block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        className={inputClass}
                        value={data.email}
                        onChange={(e) => setData("email", e.target.value)}
                        required
                        autoComplete="username"
                    />
                    <InputError
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                        message={errors.email}
                    />
                </div>

                {mustVerifyEmail && user.email_verified_at === null && (
                    <div>
                        <p className="mt-2 text-sm text-zinc-700 dark:text-zinc-300">
                            Alamat email Anda belum terverifikasi.{" "}
                            <Link
                                href={route("verification.send")}
                                method="post"
                                as="button"
                                className="font-semibold text-green-700 underline underline-offset-4 dark:text-green-500"
                            >
                                Kirim ulang email verifikasi.
                            </Link>
                        </p>

                        {status === "verification-link-sent" && (
                            <div className="mt-2 text-xs font-medium text-green-700 dark:text-green-400">
                                Tautan verifikasi baru telah dikirim ke email
                                Anda.
                            </div>
                        )}
                    </div>
                )}

                <div className="flex items-center gap-4 pt-1">
                    <button
                        type="submit"
                        disabled={processing}
                        className="motion-press inline-flex h-10 items-center justify-center rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60 dark:bg-green-600 dark:hover:bg-green-700"
                    >
                        Simpan Perubahan
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm font-medium text-green-700 dark:text-green-400">
                            Tersimpan.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
