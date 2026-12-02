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
import { CookieConsent, Footer } from "@/components/Layout";
import { CineHeader, Cursor } from "@/components/cine/Chrome";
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
  const { pathname } = useLocation();
  const home = pathname === "/";
  // Inner pages: Lenis smooth scroll. The home stage smooths scroll itself (in its render loop).
  useEffect(() => {
    if (home || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.11, autoRaf: true });
    window.__lenis = lenis;
    return () => { lenis.destroy(); delete window.__lenis; };
  }, [home]);
  return (
    <>
      <ScrollReset />
      <Cursor />
      <CineHeader />
      <main>
        <Suspense fallback={<div className="min-h-screen bg-navy" />}>
        {/* each page rises in after navigation (no exit animation, so scroll never jumps).
            Home is not wrapped: a transformed parent would break its fixed stage. */}
        {home ? (
          <Home />
        ) : (
        <motion.div key={pathname} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}>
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
        )}
        </Suspense>
      </main>
      {!home && <Footer onCookies={() => setCookies(true)} />}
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
