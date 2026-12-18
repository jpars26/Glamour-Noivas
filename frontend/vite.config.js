import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  define: {
    // npm run build:preview liga a navegação em memória (prévia no claude.ai)
    __MEMORY_ROUTER__: JSON.stringify(process.env.VITE_ROUTER === "memory"),
  },
  server: {
    port: 3000,
  },
  build: {
    outDir: "build",
    // O chunk do Firebase (~670 kB) só é baixado quando alguém envia o formulário.
    chunkSizeWarningLimit: 700,
  },
});
