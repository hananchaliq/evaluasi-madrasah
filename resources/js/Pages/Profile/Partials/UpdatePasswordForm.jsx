import InputError from "@/Components/InputError";
import { Transition } from "@headlessui/react";
import { useForm } from "@inertiajs/react";
import { useRef } from "react";

export default function UpdatePasswordForm({ className = "" }) {
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        recentlySuccessful,
    } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const updatePassword = (e) => {
        e.preventDefault();

        put(route("password.update"), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errs) => {
                if (errs.password) {
                    reset("password", "password_confirmation");
                    passwordInput.current?.focus();
                }

                if (errs.current_password) {
                    reset("current_password");
                    currentPasswordInput.current?.focus();
                }
            },
        });
    };

    const inputClass =
        "mt-1.5 block h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 transition focus:border-green-700 focus:bg-white focus:outline-none focus:ring-2 focus:ring-green-700/20 dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-white dark:focus:border-green-500";

    return (
        <section className={className}>
            <header>
                <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                    Perbarui Kata Sandi
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Gunakan kata sandi yang kuat dan tidak mudah ditebak untuk
                    menjaga keamanan akun Anda.
                </p>
            </header>

            <form onSubmit={updatePassword} className="mt-5 space-y-4">
                <div>
                    <label
                        htmlFor="current_password"
                        className="block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Kata Sandi Saat Ini
                    </label>
                    <input
                        id="current_password"
                        ref={currentPasswordInput}
                        value={data.current_password}
                        onChange={(e) =>
                            setData("current_password", e.target.value)
                        }
                        type="password"
                        className={inputClass}
                        autoComplete="current-password"
                    />
                    <InputError
                        message={errors.current_password}
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    />
                </div>

                <div>
                    <label
                        htmlFor="password"
                        className="block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Kata Sandi Baru
                    </label>
                    <input
                        id="password"
                        ref={passwordInput}
                        value={data.password}
                        onChange={(e) => setData("password", e.target.value)}
                        type="password"
                        className={inputClass}
                        autoComplete="new-password"
                    />
                    <InputError
                        message={errors.password}
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    />
                </div>

                <div>
                    <label
                        htmlFor="password_confirmation"
                        className="block text-[13px] font-semibold text-zinc-700 dark:text-zinc-300"
                    >
                        Konfirmasi Kata Sandi Baru
                    </label>
                    <input
                        id="password_confirmation"
                        value={data.password_confirmation}
                        onChange={(e) =>
                            setData("password_confirmation", e.target.value)
                        }
                        type="password"
                        className={inputClass}
                        autoComplete="new-password"
                    />
                    <InputError
                        message={errors.password_confirmation}
                        className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                    />
                </div>

                <div className="flex items-center gap-4 pt-1">
                    <button
                        type="submit"
                        disabled={processing}
                        className="motion-press inline-flex h-10 items-center justify-center rounded-lg bg-green-700 px-5 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-60 dark:bg-green-600 dark:hover:bg-green-700"
                    >
                        Perbarui Sandi
                    </button>

                    <Transition
                        show={recentlySuccessful}
                        enter="transition ease-in-out"
                        enterFrom="opacity-0"
                        leave="transition ease-in-out"
                        leaveTo="opacity-0"
                    >
                        <p className="text-sm font-medium text-green-700 dark:text-green-400">
                            Kata sandi diperbarui.
                        </p>
                    </Transition>
                </div>
            </form>
        </section>
    );
}
