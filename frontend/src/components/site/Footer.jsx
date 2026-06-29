import { useState } from "react";
import { Twitter, Linkedin, Youtube, Instagram, ArrowRight, Loader2 } from "lucide-react";
import { subscribeNewsletter } from "@/lib/api";
import { toast } from "sonner";

const cols = [
  { title: "Product", items: ["Shoppable Videos", "Live Commerce", "AI Personalization", "Analytics", "Mobile App"] },
  { title: "Solutions", items: ["Fashion", "Beauty", "Home & Lifestyle", "Electronics", "Marketplaces"] },
  { title: "Resources", items: ["Documentation", "Help Center", "Case Studies", "Changelog", "Status"] },
  { title: "Company", items: ["About", "Customers", "Careers", "Press", "Contact"] },
  { title: "Legal", items: ["Privacy", "Terms", "Security", "DPA", "Cookies"] },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      setLoading(true);
      await subscribeNewsletter(email);
      toast.success("You're in! Check your inbox for a welcome note ✨");
      setEmail("");
    } catch (err) {
      const msg = err?.response?.data?.detail || "Could not subscribe. Try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-[#0E0E10] text-white pt-20 pb-10">
      <div className="container-mx">
        {/* Newsletter row */}
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10 pb-14 border-b border-white/10">
          <div>
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#111]" fill="currentColor"><path d="M8 5l10 7-10 7V5z" /></svg>
              </div>
              <span className="font-semibold text-[18px] tracking-tight">ClipMat</span>
            </div>
            <h3 className="font-display kern-tight text-[26px] sm:text-[32px] font-bold leading-tight max-w-md">
              Get the playbook<br />in your inbox.
            </h3>
            <p className="mt-3 text-white/60 text-[15px] max-w-md">
              Weekly drops on shoppable video, AI commerce, and live shopping. Zero fluff.
            </p>
          </div>
          <form onSubmit={submit} className="flex flex-col justify-end gap-3" data-testid="newsletter-form">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@brand.com"
                data-testid="newsletter-email"
                className="flex-1 bg-white/10 border border-white/10 rounded-full px-5 py-3.5 text-[15px] placeholder:text-white/40 focus:outline-none focus:border-[#7B4DFF] focus:bg-white/15 transition"
              />
              <button
                type="submit"
                disabled={loading}
                data-testid="newsletter-submit"
                className="btn-purple justify-center disabled:opacity-70"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Subscribe <ArrowRight className="w-4 h-4" /></>}
              </button>
            </div>
            <p className="text-[12px] text-white/40">By subscribing you agree to our privacy policy.</p>
          </form>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-14">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/50 mb-4">{c.title}</p>
              <ul className="space-y-3">
                {c.items.map((i) => (
                  <li key={i}>
                    <a href="#" className="text-[14px] text-white/80 hover:text-white transition-colors">{i}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-5">
          <p className="text-[13px] text-white/50">© 2026 ClipMat Labs, Inc. All rights reserved.</p>
          <div className="flex items-center gap-3">
            {[Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
              <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#7B4DFF] flex items-center justify-center transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
