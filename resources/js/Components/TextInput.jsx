import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

export default forwardRef(function TextInput(
    { type = "text", className = "", isFocused = false, ...props },
    ref,
) {
    const localRef = useRef(null);

    useImperativeHandle(ref, () => ({
        focus: () => localRef.current?.focus(),
    }));

    useEffect(() => {
        if (isFocused) {
            localRef.current?.focus();
        }
    }, [isFocused]);

    return (
        <input
            {...props}
            type={type}
            className={
                "rounded-lg border border-zinc-300 bg-white text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-green-700 focus:outline-none focus:ring-2 focus:ring-green-700/15 dark:border-zinc-700 dark:bg-[#1A1A1F] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-green-500 dark:focus:ring-green-500/20 " +
                className
            }
            ref={localRef}
        />
    );
});
