import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: "autoUpdate",

            workbox: {
                globPatterns: [
                    "**/*.{js,css,html,ico,png,svg,jpg,jpeg,webp,gif,woff2}",
                ],
            },
        }),
    ],
    server: {
        host: "0.0.0.0",
        allowedHosts: [
            // "restoration-encountered-revealed-mistakes.trycloudflare.com",
            "http://localhost:5173"
        ],
    },

    preview: {
        host: "0.0.0.0",
        allowedHosts: [
            "restoration-encountered-revealed-mistakes.trycloudflare.com",
        ],
    },
});
