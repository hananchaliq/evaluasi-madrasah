import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Standalone static Vite build configuration used ONLY on the `vercel-preview`
 * branch to deploy an interactive visual showcase to Vercel without PHP/MySQL.
 */
export default defineConfig({
    root: path.resolve(__dirname, "demo"),
    publicDir: path.resolve(__dirname, "demo/public"),
    plugins: [tailwindcss(), react()],
    resolve: {
        alias: {
            "@inertiajs/react": path.resolve(__dirname, "demo/inertiaShim.jsx"),
            "@": path.resolve(__dirname, "resources/js"),
        },
    },
    build: {
        outDir: path.resolve(__dirname, "dist-demo"),
        emptyOutDir: true,
    },
});
