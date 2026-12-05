import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import { THEME_COLOR, themeBootScript } from "./src/lib/theme.ts";

/** The theme metas and the no-flash script in <head>, from src/lib/theme.ts rather than a copy in index.html. */
function themeHead(): Plugin {
  return {
    name: "roadbook-theme-head",
    transformIndexHtml: () => [
      { tag: "meta", attrs: { name: "color-scheme", content: "dark" }, injectTo: "head" },
      { tag: "meta", attrs: { name: "theme-color", content: THEME_COLOR.dark }, injectTo: "head" },
      { tag: "script", children: themeBootScript(), injectTo: "head" },
    ],
  };
}

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    tailwindcss(),
    themeHead(),
    // The manifest and a precaching service worker, so a second load works with no network.
    // A new version waits for the user (UpdatePrompt).
    VitePWA({
      registerType: "prompt",
      includeAssets: [
        "favicon.svg",
        "icons/apple-touch-icon.png",
        "icons/icon-192.png",
        "icons/icon-512.png",
        "icons/icon-maskable-512.png",
      ],
      manifest: {
        name: "Roadbook",
        short_name: "Roadbook",
        description: "החבר לדרך שמכיר את המקום. מדריך טיול משפחתי בעברית.",
        lang: "he",
        dir: "rtl",
        start_url: "/",
        scope: "/",
        id: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: THEME_COLOR.dark,
        theme_color: THEME_COLOR.dark,
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,woff,woff2,webmanifest}"],
        navigateFallback: "/index.html",
      },
    }),
  ],
});
