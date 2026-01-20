import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["calcicon.png"],
      manifest: {
        name: "Premium Calculator",
        short_name: "Calculator",
        description: "Smart, modern calculator with advanced functions",
        theme_color: "#000000",
        background_color: "#000000",
        display: "standalone",
        orientation: "portrait",
        icons: [
          {
            src: "/calcicon.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "/calcicon.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      }
    })
  ]
});
