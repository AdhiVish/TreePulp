import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import Lenis from "lenis";
import Home from "@/pages/Home";
// inner pages load on demand so the homepage ships less JavaScript
const inner = () => import("@/pages/Inner");
const page = (k: keyof Awaited<ReturnType<typeof inner>>) => lazy(() => inner().then((m) => ({ default: m[k] as React.ComponentType })));
const About = page("About"), ServicesIndex = page("ServicesIndex"), ServicePage = page("ServicePage"), Work = page("Work"),
  CaseStudyPage = page("CaseStudyPage"), Insights = page("Insights"), PostPage = page("PostPage"), ContactPage = page("ContactPage"),
  Privacy = page("Privacy"), NotFound = page("NotFound");
import { CookieConsent } from "@/components/Layout";
import { PillHeader } from "@/components/inspo/PillHeader";
import { SwarmBackground } from "@/components/inspo/SwarmBackground";
import { Curtain } from "@/components/inspo/Curtain";
import { Finale } from "@/components/inspo/Finale";
import { motion } from "motion/react";

/** New route = start at the top (or at #hash). */
function ScrollReset() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 80);
      return () => clearTimeout(t);
    }
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Shell() {
  const [cookies, setCookies] = useState(false);
  useEffect(() => {
    const open = () => setCookies(true);
    window.addEventListener("tp:cookies", open);
    return () => window.removeEventListener("tp:cookies", open);
  }, []);
  const { pathname } = useLocation();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, autoRaf: true });
    window.__lenis = lenis;
    return () => { lenis.destroy(); delete window.__lenis; };
  }, []);
  return (
    <>
      <ScrollReset />
      <SwarmBackground />
      <PillHeader />
      <Curtain />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-navy" />}>
        {/* each page rises in after navigation (no exit animation, so scroll never jumps) */}
        <motion.div key={pathname} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<CaseStudyPage />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/insights/:slug" element={<PostPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </motion.div>
        </Suspense>
      </main>
      <Finale onCookies={() => setCookies(true)} />
      <CookieConsent open={cookies} setOpen={setCookies} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Shell />
    </BrowserRouter>
  );
}
