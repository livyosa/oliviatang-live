import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), {
    name: "portfolio-project-thumbnails",
    generateBundle: { order: "post", async handler(_, bundle) {
      const html = bundle["index.html"];
      if (!html || html.type !== "asset") this.error("Expected built index.html before generating project pages");
      {
        const base = String(html.source);
        const projects = [
          ["orbit","ORBIT — Space Visualization","Interactive satellite tracking, orbital visualization and QA.","orbit/p3-follow-desktop.png"],
          ["growthmind","GrowthMind — UX/UI Case Study","Mobile product design for focus and habit building.","growthmind-focus.png"],
          ["aba-companion","ABA Companion — Product Design","Independent behavior tracking and documentation prototype.","aba-session.webp"]
        ];
        for (const [slug,title,description,image] of projects) {
          const url = "https://oliviatang.design/" + slug;
          const preview = "https://oliviatang.design/" + image;
          const page = base.replace(/<title>.*?<\/title>/s, "<title>"+title+" | Olivia Tang</title>")
            .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, "$1"+title)
            .replace(/(<meta (?:property="og:description"|name="twitter:description"|name="description") content=")[^"]*/g, "$1"+description)
            .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*/g, "$1"+preview)
            .replace(/(<meta property="og:image:alt" content=")[^"]*/g, "$1"+title)
            .replace(/(<meta property="og:url" content=")[^"]*/g, "$1"+url)
            .replace("</head>", '<link rel="canonical" href="'+url+'"></head>');
          this.emitFile({type:"asset",fileName:slug+".html",source:page});
        }
      }
      const { readFile } = await import("node:fs/promises");
      for (const [name, file] of [["growthmind-focus.png","focus-timer.png"],["growthmind-habits.png","habit-list.png"]]) {
        this.emitFile({type:"asset",fileName:name,source:await readFile(new URL("./src/assets/images/screens/"+file,import.meta.url))});
      }
    } },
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
