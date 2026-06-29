import { ArrowRight, ShoppingCart, Eye, TrendingUp } from "lucide-react";

export default function Storefront({ onStartFree }) {
  return (
    <section id="solutions" className="py-24 lg:py-32 bg-[#FAF7FF]">
      <div className="container-mx">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <div data-testid="storefront-left">
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7B4DFF] px-3 py-1.5 rounded-full bg-white border border-[#efefef]">
              Interactive Commerce
            </span>
            <h2 className="font-display kern-tight font-bold text-[34px] sm:text-[42px] lg:text-[50px] leading-[1.05] text-[#111] mt-5">
              Turn every video<br />into a storefront.
            </h2>
            <p className="mt-5 text-[17px] text-[#666] max-w-[520px] leading-[1.55]">
              Track product clicks, conversions, and watch time on a single canvas. Drop in a video — ClipMat instantly tags
              SKUs, syncs your catalog, and routes shoppers to checkout in two taps.
            </p>
            <div className="mt-8 space-y-3.5">
              {["Auto-tag products from catalog","One-tap checkout with Stripe & Shop Pay","Conversion attribution per clip"].map((line) => (
                <div key={line} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#7B4DFF] text-white text-[12px] font-bold flex items-center justify-center">✓</span>
                  <span className="text-[15px] text-[#111]">{line}</span>
                </div>
              ))}
            </div>
            <button onClick={onStartFree} className="btn-primary mt-9 ripple">
              Build your first store <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: dashboard */}
          <div className="relative">
            <div className="absolute -top-10 -right-6 w-40 h-40 rounded-full bg-[#FFF4E8] -z-0" />
            <div className="absolute -bottom-12 -left-6 w-52 h-52 rounded-full bg-[#F5E8FF] -z-0" />
            <div className="relative soft-card p-6 lg:p-7" data-testid="storefront-dashboard">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[12px] font-medium text-[#666] uppercase tracking-wider">Live dashboard</p>
                  <p className="text-[20px] font-semibold text-[#111] mt-1">Fall Drop · Performance</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#4ADE80] animate-pulse" />
                  <span className="text-[12px] font-medium text-[#111]">Live</span>
                </div>
              </div>

              {/* KPI row */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { label: "Views", val: "184.2k", icon: Eye, color: "#7B4DFF" },
                  { label: "Add to cart", val: "9,402", icon: ShoppingCart, color: "#FF8A4C" },
                  { label: "Revenue", val: "$248k", icon: TrendingUp, color: "#111111" },
                ].map((k) => (
                  <div key={k.label} className="rounded-2xl bg-[#FAFAFA] p-3.5">
                    <div className="flex items-center gap-1.5 text-[#666]">
                      <k.icon className="w-3.5 h-3.5" style={{ color: k.color }} />
                      <span className="text-[11px] font-medium uppercase tracking-wider">{k.label}</span>
                    </div>
                    <p className="mt-1.5 text-[20px] font-bold text-[#111] tabular-nums">{k.val}</p>
                  </div>
                ))}
              </div>

              {/* Chart */}
              <div className="mt-6 h-44 rounded-2xl bg-white border border-[#efefef] p-4 relative overflow-hidden">
                <p className="text-[12px] font-medium text-[#666]">Conversion · last 7 days</p>
                <svg viewBox="0 0 320 120" className="absolute inset-x-4 bottom-3 w-[calc(100%-32px)] h-28">
                  <defs>
                    <linearGradient id="lg" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#7B4DFF" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#7B4DFF" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 90 L40 75 L80 82 L120 60 L160 65 L200 40 L240 48 L280 22 L320 30 L320 120 L0 120 Z" fill="url(#lg)" />
                  <path d="M0 90 L40 75 L80 82 L120 60 L160 65 L200 40 L240 48 L280 22 L320 30" fill="none" stroke="#7B4DFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  {[[40,75],[120,60],[200,40],[280,22]].map(([x,y],i) => (
                    <circle key={i} cx={x} cy={y} r="3.5" fill="#fff" stroke="#7B4DFF" strokeWidth="2.2" />
                  ))}
                </svg>
              </div>

              {/* Product clicks list */}
              <div className="mt-5 space-y-2.5">
                {[
                  { name: "Linen Wrap Coat", clicks: 1284, pct: 86, img: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=200&auto=format&fit=crop" },
                  { name: "Studio Sneakers", clicks: 942, pct: 62, img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=200&auto=format&fit=crop" },
                  { name: "Ribbed Knit Set", clicks: 681, pct: 44, img: "https://images.unsplash.com/photo-1485231183945-fffde7cc051e?q=80&w=200&auto=format&fit=crop" },
                ].map((p) => (
                  <div key={p.name} className="flex items-center gap-3 p-2.5 rounded-2xl hover:bg-[#FAFAFA] transition">
                    <img src={p.img} alt={p.name} className="w-10 h-10 rounded-xl object-cover" loading="lazy" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-[13px] font-semibold text-[#111] truncate">{p.name}</p>
                        <p className="text-[12px] text-[#666] tabular-nums">{p.clicks} clicks</p>
                      </div>
                      <div className="mt-1.5 h-1.5 rounded-full bg-[#f1edff] overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${p.pct}%`, background: "linear-gradient(90deg,#7B4DFF,#FF8A4C)" }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
