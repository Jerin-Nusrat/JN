import { useEffect, useState } from "react";
import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import LogoStrip from "@/components/site/LogoStrip";
import Features from "@/components/site/Features";
import Storefront from "@/components/site/Storefront";
import LiveShopping from "@/components/site/LiveShopping";
import Metrics from "@/components/site/Metrics";
import Testimonials from "@/components/site/Testimonials";
import Blog from "@/components/site/Blog";
import Pricing from "@/components/site/Pricing";
import FAQ from "@/components/site/FAQ";
import FinalCTA from "@/components/site/FinalCTA";
import Footer from "@/components/site/Footer";
import DemoDialog from "@/components/site/DemoDialog";

function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return p;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function Landing() {
  const [demoOpen, setDemoOpen] = useState(false);
  const progress = useScrollProgress();
  useReveal();

  const onStartFree = () => {
    const el = document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const onBookDemo = () => setDemoOpen(true);

  return (
    <div data-testid="landing-page" className="bg-white text-[#111]">
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <Header onStartFree={onStartFree} onBookDemo={onBookDemo} />
      <main>
        <Hero onStartFree={onStartFree} onBookDemo={onBookDemo} />
        <div className="reveal"><LogoStrip /></div>
        <div className="reveal"><Features /></div>
        <div className="reveal"><Storefront onStartFree={onStartFree} /></div>
        <div className="reveal"><LiveShopping onStartFree={onStartFree} /></div>
        <div className="reveal"><Metrics /></div>
        <div className="reveal"><Testimonials /></div>
        <div className="reveal"><Blog /></div>
        <div className="reveal"><Pricing onStartFree={onStartFree} onBookDemo={onBookDemo} /></div>
        <div className="reveal"><FAQ /></div>
        <div className="reveal"><FinalCTA onStartFree={onStartFree} onBookDemo={onBookDemo} /></div>
      </main>
      <Footer />
      <DemoDialog open={demoOpen} onOpenChange={setDemoOpen} />
    </div>
  );
}
