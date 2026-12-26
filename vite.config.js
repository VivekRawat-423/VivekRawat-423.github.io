import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// A relative base keeps assets working on both username.github.io
// and username.github.io/repository-name GitHub Pages deployments.
export default defineConfig({
  plugins: [react()],
  base: "./",
});