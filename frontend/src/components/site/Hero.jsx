import { useEffect, useRef, useState } from "react";
import { Play, Heart, ShoppingBag, Share2, Clock, ArrowRight, Tag } from "lucide-react";

const HERO_VIDEO = "/hero.mp4";
const HERO_POSTER = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop";

export default function Hero({ onStartFree, onBookDemo }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const onTime = () => {
      if (v.duration) setProgress((v.currentTime / v.duration) * 100);
    };
    v.addEventListener("timeupdate", onTime);
    return () => v.removeEventListener("timeupdate", onTime);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      const p = v.play();
      if (p && typeof p.then === "function") {
        p.then(() => setPlaying(true)).catch(() => setPlaying(false));
      } else {
        setPlaying(true);
      }
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section id="top" className="relative pt-32 lg:pt-36 pb-24 lg:pb-32 hero-bg overflow-hidden">
      {/* decorative shapes */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="hero-circle pulse-glow" style={{ width: 720, height: 720, right: -180, top: 60 }} />
        <svg className="absolute left-[-50px] top-[300px] lg-only" width="380" height="220" viewBox="0 0 380 220" fill="none">
          <path className="curve-line" d="M0 200 C 80 80, 220 60, 380 140" />
          <path className="curve-line" d="M0 160 C 90 60, 240 30, 380 100" />
        </svg>
        <div className="absolute left-[5%] top-[20%] w-3 h-3 rounded-full bg-[#FF8A4C] opacity-60 floaty-fast" />
        <div className="absolute right-[12%] bottom-[18%] w-4 h-4 rounded-full bg-[#FFD95C] opacity-70 floaty" />
      </div>

      <div className="container-mx relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* LEFT */}
          <div data-testid="hero-content" className="relative z-10 max-w-[620px]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#efefef] shadow-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#7B4DFF] animate-pulse" />
              <span className="text-[13px] font-medium text-[#111]">New · Shoppable Live Stories</span>
            </div>
            <h1 className="font-display font-bold kern-tight text-[36px] sm:text-[48px] lg:text-[64px] leading-[1.04] text-[#111]">
              Create videos that <span className="relative inline-block">
                sell
                <svg className="absolute -bottom-2 left-0 w-full" height="10" viewBox="0 0 180 10" preserveAspectRatio="none">
                  <path d="M2 7 C 50 1, 130 1, 178 6" stroke="#7B4DFF" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                </svg>
              </span>,<br />engage, and inspire.
            </h1>
            <p className="mt-7 text-[18px] leading-[1.55] text-[#666] max-w-[560px]">
              Launch interactive shopping experiences with AI-powered videos, live streaming, quizzes, and personalized
              recommendations that turn viewers into customers.
            </p>
            <div className="mt-9 flex flex-wrap gap-3.5">
              <button onClick={onStartFree} data-testid="hero-start-free" className="btn-primary ripple">
                Start Free <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={onBookDemo} data-testid="hero-book-demo" className="btn-secondary">
                Schedule Demo
              </button>
            </div>
            <p className="mt-5 text-[13px] text-[#666]">
              No credit card required · Free 14-day trial
            </p>

            {/* Avatar trust row */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                {[
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=160&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=160&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=160&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=160&auto=format&fit=crop",
                ].map((src, i) => (
                  <img key={i} src={src} alt="customer" className="w-9 h-9 rounded-full border-2 border-white object-cover" />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  {[0,1,2,3,4].map((i) => (
                    <svg key={i} viewBox="0 0 20 20" className="w-4 h-4 fill-[#FFD95C]"><path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.77l-5.2 2.73.99-5.78L1.58 7.62l5.82-.85L10 1.5z" /></svg>
                  ))}
                  <span className="text-[13px] font-medium text-[#111] ml-1.5">4.9</span>
                </div>
                <p className="text-[12px] text-[#666]">Loved by 2,800+ commerce teams</p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div data-testid="hero-phone-wrap" className="relative flex items-center justify-center min-h-[680px]">
            {/* Phone */}
            <div className="phone-frame floaty-slow relative z-10">
              <div className="phone-notch" />
              <div className="phone-screen">
                <video
                  ref={videoRef}
                  data-testid="hero-video"
                  src={HERO_VIDEO}
                  poster={HERO_POSTER}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover"
                />
                {/* gradient overlays */}
                <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/65 to-transparent" />

                {/* product tag */}
                <div className="absolute top-[24%] right-5 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg px-3 py-2 flex items-center gap-2 floaty-fast">
                  <Tag className="w-3.5 h-3.5 text-[#7B4DFF]" />
                  <span className="text-[12px] font-semibold text-[#111]">Linen Wrap Coat</span>
                </div>

                {/* Right side action rail */}
                <div className="absolute right-4 bottom-32 flex flex-col items-center gap-5 text-white">
                  <button onClick={() => setLiked((v) => !v)} className="flex flex-col items-center gap-1" aria-label="Like">
                    <span className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${liked ? "bg-[#FF8A4C]" : "bg-white/15 backdrop-blur"}`}>
                      <Heart className={`w-5 h-5 ${liked ? "fill-white text-white" : "text-white"}`} />
                    </span>
                    <span className="text-[11px] font-semibold">12.4k</span>
                  </button>
                  <button className="flex flex-col items-center gap-1" aria-label="Bag">
                    <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-white" />
                    </span>
                    <span className="text-[11px] font-semibold">Shop</span>
                  </button>
                  <button className="flex flex-col items-center gap-1" aria-label="Share">
                    <span className="w-11 h-11 rounded-full bg-white/15 backdrop-blur flex items-center justify-center">
                      <Share2 className="w-5 h-5 text-white" />
                    </span>
                    <span className="text-[11px] font-semibold">Share</span>
                  </button>
                </div>

                {/* Play button */}
                <button
                  onClick={togglePlay}
                  data-testid="hero-play-btn"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/95 backdrop-blur flex items-center justify-center shadow-2xl hover:scale-105 transition-transform"
                  aria-label="Play"
                >
                  {playing ? (
                    <span className="flex gap-1.5">
                      <span className="w-1.5 h-5 bg-[#111] rounded-sm" />
                      <span className="w-1.5 h-5 bg-[#111] rounded-sm" />
                    </span>
                  ) : (
                    <Play className="w-6 h-6 text-[#111] fill-[#111] ml-0.5" />
                  )}
                </button>

                {/* Bottom info */}
                <div className="absolute left-4 right-20 bottom-16 text-white">
                  <p className="text-[13px] font-semibold opacity-90">@luma.studio</p>
                  <p className="text-[13px] opacity-80 leading-snug mt-1 line-clamp-2">
                    Fall edit · 3 pieces you can wear five ways ✨
                  </p>
                </div>

                {/* Progress */}
                <div className="absolute left-4 right-4 bottom-6 flex items-center gap-2">
                  <div className="flex-1 h-1 rounded-full bg-white/30 overflow-hidden">
                    <div className="h-full bg-white rounded-full" style={{ width: `${progress}%`, transition: "width 200ms linear" }} />
                  </div>
                  <span className="text-[10px] font-medium text-white/85 tabular-nums">{Math.floor(progress)}%</span>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            {/* Left top - watch time */}
            <div
              data-testid="card-watchtime"
              className="absolute -left-2 lg:-left-10 top-6 lg:top-12 bg-[#FFD95C] rounded-2xl px-5 py-4 shadow-xl floaty lift z-20"
              style={{ transform: "rotate(-4deg)" }}
            >
              <div className="flex items-center gap-2 text-[#111]">
                <Clock className="w-4 h-4" />
                <span className="text-[12px] font-semibold uppercase tracking-wider">Watch time</span>
              </div>
              <p className="mt-1 text-[28px] font-bold leading-none text-[#111]">42.8 Min</p>
              <p className="mt-1 text-[12px] text-[#111]/70">Average customer watch</p>
            </div>

            {/* Left bottom - creator card */}
            <div
              data-testid="card-creator"
              className="absolute -left-2 lg:-left-12 bottom-16 lg:bottom-24 bg-white rounded-2xl shadow-xl p-3 w-[230px] floaty-slow lift z-20"
            >
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop"
                  alt="creator"
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="text-[13px] font-semibold text-[#111] truncate">Sofia Marlow</p>
                  <p className="text-[11px] text-[#666]">@sofia.styled</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200&auto=format&fit=crop"
                  alt="product"
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <button className="flex-1 text-[12px] font-semibold py-2 rounded-full bg-[#7B4DFF] text-white hover:bg-[#5b2fe6] transition">
                  View Product
                </button>
              </div>
            </div>

            {/* Right top - product price */}
            <div
              data-testid="card-product"
              className="absolute -right-2 lg:-right-10 top-2 lg:top-10 bg-white rounded-2xl shadow-xl p-3 w-[200px] floaty-fast lift z-20"
            >
              <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#f7f2ff]">
                <img
                  src="https://images.unsplash.com/photo-1556906781-9a412961c28c?q=80&w=400&auto=format&fit=crop"
                  alt="Premium sneakers"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-2.5 text-[13px] font-semibold text-[#111] truncate">Premium Running Shoes</p>
              <div className="mt-0.5 flex items-center justify-between">
                <p className="text-[15px] font-bold text-[#111]">$149</p>
                <span className="text-[11px] font-semibold text-[#7B4DFF] bg-[#F5E8FF] px-2 py-0.5 rounded-full">In Stock</span>
              </div>
            </div>

            {/* Right middle - progress bars */}
            <div
              data-testid="card-progress"
              className="absolute -right-2 lg:-right-14 top-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl p-4 w-[210px] floaty lift z-20"
            >
              <p className="text-[12px] font-semibold text-[#111]">Live performance</p>
              <div className="mt-3 space-y-3">
                {[{ label: "Engagement", end: "88%", color: "linear-gradient(90deg,#7B4DFF,#FF8A4C)" },
                  { label: "Conversion", end: "62%", color: "linear-gradient(90deg,#FF8A4C,#FFD95C)" },
                  { label: "Retention", end: "75%", color: "linear-gradient(90deg,#7B4DFF,#FFD95C)" }].map((p) => (
                  <div key={p.label}>
                    <div className="flex justify-between text-[11px] text-[#666] mb-1">
                      <span>{p.label}</span><span className="text-[#111] font-semibold">{p.end}</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#f1edff] overflow-hidden">
                      <div className="pg-bar" style={{ "--pg-end": p.end, background: p.color }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right bottom - stats */}
            <div
              data-testid="card-stats"
              className="absolute -right-2 lg:-right-6 bottom-10 lg:bottom-16 bg-[#FF8A4C] rounded-2xl shadow-xl p-4 w-[210px] floaty-slow lift z-20"
              style={{ transform: "rotate(3deg)" }}
            >
              <p className="text-[34px] font-bold text-white leading-none">3.4M+</p>
              <p className="mt-2 text-[12px] font-medium text-white/90">Videos viewed monthly across the ClipMat network</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
