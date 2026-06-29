const items = [
  {
    name: "Amara Patel",
    role: "Head of Growth, Bloom Labs",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=400&auto=format&fit=crop",
    quote: "ClipMat replaced four tools and doubled our conversion within a quarter. Our shoppers stay 3x longer.",
  },
  {
    name: "Marco Aliyev",
    role: "CMO, Peak Motion",
    photo: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=400&auto=format&fit=crop",
    quote: "The live shopping experience feels native to mobile. We sold a season's worth of stock in two evenings.",
  },
  {
    name: "Yuki Tanaka",
    role: "Founder, Luma Skin",
    photo: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=400&auto=format&fit=crop",
    quote: "AI personalization is unreal — every visitor sees a different cut, and our return rate dropped 18%.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-[#FAF7FF]">
      <div className="container-mx">
        <div className="max-w-3xl">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7B4DFF] px-3 py-1.5 rounded-full bg-white border border-[#efefef]">
            Loved by teams
          </span>
          <h2 className="font-display kern-tight font-bold text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.05] text-[#111] mt-5">
            What customers are<br />saying about ClipMat.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <div key={t.name} className="soft-card p-7 lift" data-testid={`testimonial-${i}`}>
              <div className="flex items-center gap-1.5">
                {[0,1,2,3,4].map((s) => (
                  <svg key={s} viewBox="0 0 20 20" className="w-4 h-4 fill-[#FFD95C]"><path d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.77l-5.2 2.73.99-5.78L1.58 7.62l5.82-.85L10 1.5z" /></svg>
                ))}
              </div>
              <p className="mt-5 text-[17px] leading-[1.55] text-[#111] font-medium">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-7 flex items-center gap-3">
                <img src={t.photo} alt={t.name} className="w-11 h-11 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="text-[14px] font-semibold text-[#111]">{t.name}</p>
                  <p className="text-[12px] text-[#666]">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
