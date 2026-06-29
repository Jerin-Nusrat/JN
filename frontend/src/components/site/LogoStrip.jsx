import { useState } from "react";

const brands = [
  "NovaWear",
  "Urban Hive",
  "Bloom Labs",
  "Peak Motion",
  "Luma Skin",
  "Fresh Theory",
  "Vertex Style",
  "North Studio",
];

const icons = [
  // simple unique mini logos for each brand
  (k) => (<svg key={k} viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 19l9-14 9 14H3z" /></svg>),
  (k) => (<svg key={k} viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><circle cx="6" cy="12" r="3" /><circle cx="18" cy="12" r="3" /><rect x="9" y="9" width="6" height="6" /></svg>),
  (k) => (<svg key={k} viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C8 8 8 16 12 22M12 2c4 6 4 14 0 20M2 12h20" /></svg>),
  (k) => (<svg key={k} viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.4"><path d="M4 20l5-12 4 8 7-14" /></svg>),
  (k) => (<svg key={k} viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M12 2l3 7h7l-5.6 4.1L18 21l-6-4.4L6 21l1.6-7.9L2 9h7z" /></svg>),
  (k) => (<svg key={k} viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M3 13h18M13 3v18" /></svg>),
  (k) => (<svg key={k} viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><polygon points="12,2 22,22 2,22" /></svg>),
  (k) => (<svg key={k} viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" /></svg>),
];

export default function LogoStrip() {
  const [paused, setPaused] = useState(false);
  const list = [...brands, ...brands];
  return (
    <section className="py-14 border-y border-[#efefef] bg-white">
      <div className="container-mx">
        <p className="text-center text-[13px] font-medium uppercase tracking-[0.18em] text-[#666] mb-8">
          Trusted by ambitious commerce teams worldwide
        </p>
      </div>
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        data-testid="logo-strip"
      >
        <div className={`flex gap-14 whitespace-nowrap marquee-track ${paused ? "paused" : ""}`} style={{ width: "max-content" }}>
          {list.map((b, i) => (
            <div key={i} className="flex items-center gap-2.5 text-[#666] hover:text-[#111] transition-colors px-2">
              {icons[i % icons.length](i)}
              <span className="text-[20px] font-semibold tracking-tight">{b}</span>
            </div>
          ))}
        </div>
        {/* fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
      </div>
    </section>
  );
}
