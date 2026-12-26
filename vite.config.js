import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), {
    name: "portfolio-project-thumbnails",
    async generateBundle() {
      const { readFile } = await import("node:fs/promises");
      for (const [name, file] of [["growthmind-focus.png","focus-timer.png"],["growthmind-habits.png","habit-list.png"]]) {
        this.emitFile({type:"asset",fileName:name,source:await readFile(new URL("./src/assets/images/screens/"+file,import.meta.url))});
      }
    },
  }],
  base: "/",
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          // Ensure CNAME gets copied to dist/ exactly as-is
          if (assetInfo.name === "CNAME") return "CNAME";
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
});
