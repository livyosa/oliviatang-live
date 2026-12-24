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
    document.title = pathname === "/orbit" ? "ORBIT | Olivia Tang" : "Olivia Tang";
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/growthmind" element={<GrowthMindCaseStudy />} />
        <Route path="/orbit" element={<OrbitCaseStudy />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </MotionConfig>
  );
}
