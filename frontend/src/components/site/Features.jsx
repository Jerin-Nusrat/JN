import { Play, Radio, Sparkles, ArrowUpRight } from "lucide-react";

const cards = [
  {
    title: "Interactive Shopping",
    desc: "Tap-to-shop hotspots, product tags, and quizzes inside every video. Viewers buy without ever leaving the story.",
    icon: Play,
    bg: "#F5E8FF",
    accent: "#7B4DFF",
    illo: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "Live Commerce",
    desc: "Run high-energy live streams with real-time chat, polls, and one-tap checkout. Sell like a flagship store, online.",
    icon: Radio,
    bg: "#FFF4E8",
    accent: "#FF8A4C",
    illo: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=900&auto=format&fit=crop",
  },
  {
    title: "AI Video Personalization",
    desc: "Auto-cut, caption, and recompose product videos for every shopper using on-device AI tuned to your catalog.",
    icon: Sparkles,
    bg: "#FFFBE8",
    accent: "#111111",
    illo: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=900&auto=format&fit=crop",
  },
];

export default function Features() {
  return (
    <section id="products" className="py-24 lg:py-32 bg-white">
      <div className="container-mx">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7B4DFF] px-3 py-1.5 rounded-full bg-[#F5E8FF]">
            What you get
          </span>
          <h2 className="font-display kern-tight font-bold text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.05] text-[#111] mt-5">
            Designed for brands<br />that want to grow faster.
          </h2>
          <p className="mt-5 text-[17px] text-[#666] max-w-xl mx-auto">
            A complete commerce video toolkit — from short-form storytelling to live shopping to AI-driven personalization.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div key={c.title} className="soft-card p-7 lift group" data-testid={`feature-card-${c.title.toLowerCase().replace(/ /g, "-")}`}>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: c.bg, color: c.accent }}
              >
                <c.icon className="w-5 h-5" />
              </div>
              <h3 className="text-[22px] font-semibold text-[#111] tracking-tight">{c.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.55] text-[#666]">{c.desc}</p>
              <div className="mt-7 aspect-[16/10] overflow-hidden rounded-2xl">
                <img src={c.illo} alt={c.title} className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700" loading="lazy" />
              </div>
              <a href="#products" className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#111] group-hover:text-[#7B4DFF] transition-colors">
                Explore <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
