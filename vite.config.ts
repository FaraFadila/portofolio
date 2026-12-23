import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative paths so dist/ works when uploaded to any folder (e.g. PENS student hosting).
  base: "./",
  plugins: [react(), tailwindcss()],
});
