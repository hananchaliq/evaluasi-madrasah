import DangerButton from "@/Components/DangerButton";
import InputError from "@/Components/InputError";
import Modal from "@/Components/Modal";
import { useForm } from "@inertiajs/react";
import { useRef, useState } from "react";

export default function DeleteUserForm({ className = "" }) {
    const [confirmingUserDeletion, setConfirmingUserDeletion] = useState(false);
    const passwordInput = useRef();

    const {
        data,
        setData,
        delete: destroy,
        processing,
        reset,
        errors,
        clearErrors,
    } = useForm({
        password: "",
    });

    const confirmUserDeletion = () => {
        setConfirmingUserDeletion(true);
    };

    const deleteUser = (e) => {
        e.preventDefault();

        destroy(route("profile.destroy"), {
            preserveScroll: true,
            onSuccess: () => closeModal(),
            onError: () => passwordInput.current?.focus(),
            onFinish: () => reset(),
        });
    };

    const closeModal = () => {
        setConfirmingUserDeletion(false);
        clearErrors();
        reset();
    };

    return (
        <section className={`space-y-5 ${className}`}>
            <header>
                <h2 className="font-display text-lg font-bold text-zinc-950 dark:text-white">
                    Hapus Akun
                </h2>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                    Setelah akun dihapus, seluruh akses login akan dinonaktifkan
                    secara permanen. Pastikan Anda benar-benar yakin sebelum
                    melanjutkan.
                </p>
            </header>

            <DangerButton onClick={confirmUserDeletion}>Hapus Akun</DangerButton>

            <Modal show={confirmingUserDeletion} onClose={closeModal}>
                <form
                    onSubmit={deleteUser}
                    className="bg-white p-6 text-zinc-950 dark:bg-[#121215] dark:text-zinc-50"
                >
                    <h2 className="font-display text-lg font-bold">
                        Yakin ingin menghapus akun Anda?
                    </h2>
                    <p className="mt-1.5 text-sm text-zinc-600 dark:text-zinc-400">
                        Masukkan kata sandi Anda untuk mengonfirmasi penghapusan
                        akun secara permanen.
                    </p>

                    <div className="mt-5">
                        <label htmlFor="delete_password" className="sr-only">
                            Kata Sandi
                        </label>
                        <input
                            id="delete_password"
                            type="password"
                            name="password"
                            ref={passwordInput}
                            value={data.password}
                            onChange={(e) =>
                                setData("password", e.target.value)
                            }
                            placeholder="Masukkan kata sandi"
                            className="block h-11 w-full rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 text-sm text-zinc-950 focus:border-red-600 focus:outline-none dark:border-zinc-700 dark:bg-[#0A0A0B] dark:text-white"
                        />
                        <InputError
                            message={errors.password}
                            className="mt-1.5 text-xs text-red-600 dark:text-red-400"
                        />
                    </div>

                    <div className="mt-6 flex justify-end gap-2.5">
                        <button
                            type="button"
                            onClick={closeModal}
                            className="motion-press inline-flex h-10 items-center justify-center rounded-lg border border-zinc-300 bg-white px-4 text-sm font-semibold text-zinc-800 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                        >
                            Batal
                        </button>
                        <DangerButton disabled={processing}>
                            Hapus Akun
                        </DangerButton>
                    </div>
                </form>
            </Modal>
        </section>
    );
}
