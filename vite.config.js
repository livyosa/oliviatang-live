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
        const origin = "https://oliviatang.design";
        const escapeHtml = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
        const projects = [
          ["orbit", "ORBIT — Satellite Tracking & Orbital Visualization", "Explore a satellite tracking interface built with React: simulated orbital paths, 3D and map views, and source-data freshness. UX/UI and QA case study.", "orbit/p3-follow-desktop.png", "ORBIT satellite tracking interface showing Earth and an orbital path"],
          ["growthmind", "GrowthMind — Habit Tracking App UX/UI Case Study", "Explore the design of a mobile habit tracker, daily planner and focus timer, from user research and wireframes to interactive prototyping.", "growthmind-focus.png", "GrowthMind mobile habit tracking app focus timer screen"],
          ["aba-companion", "ABA Companion — Behavioral Health Software UX/UI Case Study", "Explore an independent behavioral health software prototype for session scheduling, behavior data collection, and clinical documentation workflows.", "aba-session.webp", "ABA Companion behavioral health session data collection interface"]
        ];
        for (const [slug, title, description, image, imageAlt] of projects) {
          const url = origin + "/" + slug;
          const preview = origin + "/" + image;
          const fullTitle = title + " | Olivia Tang";
          const work = { "@context": "https://schema.org", "@type": "CreativeWork", "@id": url + "#case-study", name: title, description, url, image: preview, author: { "@type": "Person", "@id": origin + "/#olivia-tang", name: "Olivia Tang", url: origin + "/" }, isPartOf: { "@type": "WebSite", "@id": origin + "/#website", url: origin + "/" } };
          const page = base.replace(/<title>.*?<\/title>/s, () => "<title>" + escapeHtml(fullTitle) + "</title>")
            .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g, (_, prefix) => prefix + escapeHtml(fullTitle))
            .replace(/(<meta (?:property="og:description"|name="twitter:description"|name="description") content=")[^"]*/g, (_, prefix) => prefix + escapeHtml(description))
            .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*/g, (_, prefix) => prefix + preview)
            .replace(/(<meta (?:property="og:image:alt"|name="twitter:image:alt") content=")[^"]*/g, (_, prefix) => prefix + escapeHtml(imageAlt))
            .replace(/(<meta property="og:url" content=")[^"]*/g, (_, prefix) => prefix + url)
            .replace(/(<link rel="canonical" href=")[^"]*/g, (_, prefix) => prefix + url)
            .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => '<script type="application/ld+json">' + JSON.stringify(work).replaceAll("<", "\\u003c") + '</script>');
          this.emitFile({ type: "asset", fileName: slug + ".html", source: page });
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
