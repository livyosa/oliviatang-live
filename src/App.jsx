import AbaCaseStudy from "./pages/AbaCaseStudy";
import OrbitCaseStudy from "./pages/OrbitCaseStudy";
import { MotionConfig } from "framer-motion";
import { useLayoutEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import GrowthMindCaseStudy from "./pages/GrowthMindCaseStudy";

export default function App() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const pages = {
      "/": { title: "Olivia Tang | Product Designer & Developer | Los Angeles", description: "Olivia Tang is a Los Angeles-based product designer and developer focused on UX/UI design, React development, and quality assurance. Explore ORBIT, GrowthMind and ABA Companion." },
      "/aba-companion": { title: "ABA Companion — UX/UI Case Study | Olivia Tang", description: "Explore a behavior technician workflow design concept." },
      "/orbit": { title: "ORBIT — Space Tracking Case Study | Olivia Tang", description: "Explore ORBIT, Olivia Tang's space tracking product design and development case study." },
      "/growthmind": { title: "GrowthMind — UX/UI Case Study | Olivia Tang", description: "Explore Olivia Tang's GrowthMind UX/UI design case study." },
    };
    const page = pages[pathname.replace(/\/$/, "") || "/"] || pages["/"];
    document.title = page.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", page.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", page.description);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = "https://oliviatang.design" + (pages[pathname.replace(/\/$/, "") || "/"] ? pathname.replace(/\/$/, "") || "/" : "/");
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/growthmind" element={<GrowthMindCaseStudy />} />
        <Route path="/orbit" element={<OrbitCaseStudy />} />
        <Route path="/aba-companion" element={<AbaCaseStudy />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </MotionConfig>
  );
}
