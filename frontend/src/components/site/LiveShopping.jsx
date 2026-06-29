import { Heart, MessageCircle, Users, ShoppingBag } from "lucide-react";

export default function LiveShopping({ onStartFree }) {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container-mx">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Left visual */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-[#FFF4E8] via-white to-[#F5E8FF]" />
            <div className="relative aspect-[5/6] rounded-[36px] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop"
                alt="Live shopping host"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/55 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black/65 to-transparent" />

              {/* Live badge */}
              <div className="absolute top-5 left-5 flex items-center gap-2 bg-[#FF3B5C] text-white px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Live</span>
              </div>
              {/* Viewer count */}
              <div className="absolute top-5 right-5 bg-white/90 backdrop-blur rounded-full px-3 py-1 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#111]" />
                <span className="text-[12px] font-semibold text-[#111] tabular-nums">12,482</span>
              </div>

              {/* Chat */}
              <div className="absolute left-5 bottom-24 space-y-2 max-w-[60%]">
                {[
                  { u: "@mia.r", t: "Obsessed with that coat 🧥" },
                  { u: "@hugo.k", t: "Does it run small?" },
                  { u: "@sofia", t: "Just ordered 💜" },
                ].map((m, i) => (
                  <div key={i} className="bg-white/90 backdrop-blur rounded-2xl px-3 py-1.5 text-[12px] floaty" style={{ animationDelay: `${i * 0.5}s` }}>
                    <span className="font-semibold text-[#7B4DFF]">{m.u}</span>{" "}
                    <span className="text-[#111]">{m.t}</span>
                  </div>
                ))}
              </div>

              {/* Floating heart reactions */}
              <div className="absolute right-6 bottom-28 flex flex-col gap-3">
                {[0,1,2].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-[#FF8A4C] flex items-center justify-center shadow-lg floaty" style={{ animationDelay: `${i * 0.8}s` }}>
                    <Heart className="w-5 h-5 fill-white text-white" />
                  </div>
                ))}
              </div>

              {/* Bottom buy bar */}
              <div className="absolute left-5 right-5 bottom-5 bg-white rounded-2xl p-3 flex items-center gap-3 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=200&auto=format&fit=crop"
                  alt="product"
                  className="w-11 h-11 rounded-xl object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] text-[#666] line-clamp-1">Featured now</p>
                  <p className="text-[14px] font-semibold text-[#111] truncate">Linen Wrap Coat · $189</p>
                </div>
                <button className="px-4 py-2 rounded-full bg-[#111] text-white text-[12px] font-semibold flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" /> Buy
                </button>
              </div>
            </div>
          </div>

          {/* Right content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FF8A4C] px-3 py-1.5 rounded-full bg-[#FFF4E8]">
              Live Shopping
            </span>
            <h2 className="font-display kern-tight font-bold text-[34px] sm:text-[42px] lg:text-[50px] leading-[1.05] text-[#111] mt-5">
              Sell in real time<br />like a flagship store.
            </h2>
            <p className="mt-5 text-[17px] text-[#666] max-w-[520px] leading-[1.55]">
              Go live in one tap. ClipMat handles streaming, in-stream checkout, replay shopping, and audience moderation —
              so you can focus on the show.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {[
                { icon: MessageCircle, label: "Real-time chat & polls", color: "#7B4DFF", bg: "#F5E8FF" },
                { icon: ShoppingBag, label: "In-stream checkout", color: "#FF8A4C", bg: "#FFF4E8" },
                { icon: Users, label: "Co-host & guest creators", color: "#111", bg: "#F4F2EE" },
                { icon: Heart, label: "Replay shopping", color: "#FF3B5C", bg: "#FFE8EE" },
              ].map((f) => (
                <div key={f.label} className="soft-card p-4 flex items-center gap-3 lift">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: f.bg, color: f.color }}>
                    <f.icon className="w-4.5 h-4.5" />
                  </div>
                  <p className="text-[14px] font-medium text-[#111]">{f.label}</p>
                </div>
              ))}
            </div>

            <button onClick={onStartFree} className="btn-primary mt-8 ripple">
              Go live in minutes
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
