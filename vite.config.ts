import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { mangoApi } from "./src/mango/server";

// Served from the domain root locally. The GitHub Pages workflow sets BASE_PATH to "/<repo-name>/".
export default defineConfig(({ mode }) => {
  // Mango (the chatbot) reads ANTHROPIC_API_KEY from .env.local on the local server only;
  // it is never exposed to the browser (only VITE_-prefixed variables are).
  const env = loadEnv(mode, process.cwd(), "");
  if (env.ANTHROPIC_API_KEY && !process.env.ANTHROPIC_API_KEY) process.env.ANTHROPIC_API_KEY = env.ANTHROPIC_API_KEY;
  return {
    base: process.env.BASE_PATH || "/",
    plugins: [react(), tailwindcss(), tsconfigPaths(), mangoApi()],
    build: { outDir: "dist", sourcemap: false },
  };
});
