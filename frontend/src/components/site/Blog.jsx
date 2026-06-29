import { ArrowUpRight, Clock } from "lucide-react";

const posts = [
  {
    img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1200&auto=format&fit=crop",
    category: "Playbook",
    title: "The 2026 shoppable video playbook: 9 frameworks that convert",
    read: "8 min read",
  },
  {
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop",
    category: "Insights",
    title: "How AI is reshaping post-purchase loyalty for DTC brands",
    read: "6 min read",
  },
  {
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?q=80&w=1200&auto=format&fit=crop",
    category: "Case Study",
    title: "Inside Peak Motion's $1.2M live shopping debut on ClipMat",
    read: "5 min read",
  },
];

export default function Blog() {
  return (
    <section id="resources" className="py-24 lg:py-32 bg-white">
      <div className="container-mx">
        <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
          <div>
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7B4DFF] px-3 py-1.5 rounded-full bg-[#F5E8FF]">
              Resources
            </span>
            <h2 className="font-display kern-tight font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.05] text-[#111] mt-5">
              Latest insights.
            </h2>
          </div>
          <a href="#resources" className="text-[14px] font-semibold text-[#111] inline-flex items-center gap-1.5 hover:text-[#7B4DFF] transition">
            View all articles <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <a key={i} href="#resources" className="group soft-card overflow-hidden lift block" data-testid={`blog-${i}`}>
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-700" loading="lazy" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F5E8FF] text-[#7B4DFF]">
                    {p.category}
                  </span>
                  <span className="flex items-center gap-1 text-[12px] text-[#666]">
                    <Clock className="w-3 h-3" /> {p.read}
                  </span>
                </div>
                <h3 className="mt-4 text-[19px] font-semibold text-[#111] leading-snug group-hover:text-[#7B4DFF] transition-colors">
                  {p.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
