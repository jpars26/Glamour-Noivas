import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    outDir: "build",
    // O chunk do Firebase (~670 kB) só é baixado quando alguém envia o formulário.
    chunkSizeWarningLimit: 700,
  },
});
