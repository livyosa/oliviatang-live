import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// Case study links navigate within React. Re-enter the static homepage at its target.
export default function Home() {
  const location = useLocation();
  useLayoutEffect(() => {
    const sections = { "projects-section": "#work", "contact-section": "#contact" };
    const hash = sections[location.state?.scrollTo] || location.hash;
    window.location.replace("/starlight.html" + hash);
  }, [location]);
  return <a href="/starlight.html">Return to portfolio</a>;
}
