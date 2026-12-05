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
      { tag: "meta", attrs: { name: "color-scheme", content: "light" }, injectTo: "head" },
      { tag: "meta", attrs: { name: "theme-color", content: THEME_COLOR.light }, injectTo: "head" },
      { tag: "script", children: themeBootScript(), injectTo: "head" },
    ],
  };
}

/** Where the app is served: "/" locally, "/roadbook/" on GitHub Pages (set by the deploy workflow). */
const base = process.env.BASE_PATH ?? "/";

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    themeHead(),
    // The manifest and a precaching service worker, so a second load works with no network.
    // A new version waits for the user (UpdatePrompt).
    VitePWA({
      registerType: "prompt",
      manifest: {
        name: "Roadbook",
        short_name: "Roadbook",
        description: "החבר לדרך שמכיר את המקום. מדריך טיול משפחתי בעברית.",
        lang: "he",
        dir: "rtl",
        start_url: base,
        scope: base,
        id: base,
        display: "standalone",
        orientation: "portrait",
        background_color: THEME_COLOR.light,
        theme_color: THEME_COLOR.light,
        icons: [
          { src: "icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
          { src: "icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
          { src: "icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Fonts: only the upright Latin and Hebrew woff2 files; the other scripts never appear in a Hebrew trip.
        // Photos: the AVIF files are precached (every iPhone the app supports decodes AVIF, about 280 KB for all
        // of them); the WebP fallbacks are fetched and cached only by a browser that asks for them.
        globPatterns: [
          "**/*.{js,css,html,svg,png,webmanifest}",
          "**/*-{latin,hebrew}-wght-normal-*.woff2",
          "photos/*.avif",
        ],
        globIgnores: ["**/*-latin-ext-*"],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.pathname.includes("/photos/") && url.pathname.endsWith(".webp"),
            handler: "CacheFirst",
            options: { cacheName: "photos-webp", expiration: { maxEntries: 40 } },
          },
        ],
        navigateFallback: `${base}index.html`,
      },
    }),
  ],
});
