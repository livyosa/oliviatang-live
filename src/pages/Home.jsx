import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/home/Header";
import Hero from "../components/home/Hero";
import Projects from "../components/home/Projects";
import Experience from "../components/home/Experience";
import Contact from "../components/home/Contact";
import Footer from "../components/home/Footer";

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;

    document.getElementById(targetId)?.scrollIntoView({ behavior: "instant" });
  }, [location.state]);

  return (
    <>
      <Header />
      <Hero />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </>
  );
}
