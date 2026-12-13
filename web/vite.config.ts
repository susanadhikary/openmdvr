import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    // Installable app + offline app shell. The service worker only precaches
    // the built static files (js/css/html/icons); the API, live video and map
    // tiles are other origins and always go to the network -- fleet data must
    // never be served stale from a cache.
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.png", "logo-mark.png", "icons/apple-touch-icon.png"],
      manifest: {
        name: "OpenMDVR",
        short_name: "OpenMDVR",
        description: "Fleet video, GPS, geofences and alerts.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#090a0c",
        theme_color: "#090a0c",
        icons: [
          { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,png,svg,woff2}"],
        // The MapLibre bundle is ~1 MB; the default 2 MB cap leaves little headroom.
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
        navigateFallback: "/index.html",
        // Single-domain deployments route the API and media under these
        // prefixes (docs/architecture.md); opening them in a tab must reach
        // the server, not the cached app shell.
        navigateFallbackDenylist: [/^\/api(\/|$)/, /^\/media(\/|$)/],
      },
    }),
  ],
  server: {
    port: 5173,
  },
  // MapLibre GL v6 loads its Web Worker as an ES module (maplibre-gl-worker.mjs
  // imports a shared chunk) -- it is bundled with `?worker&url` in
  // components/MapBaseLayer.tsx; the "es" format allows that code-splitting.
  worker: {
    format: "es",
  },
});
