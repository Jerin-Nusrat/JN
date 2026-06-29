import { useState } from "react";
import { Check } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const tiers = [
  {
    name: "Starter",
    desc: "For new brands ready to test shoppable video.",
    monthly: 0,
    yearly: 0,
    cta: "Start free",
    highlight: false,
    features: ["Up to 50 shoppable videos", "Basic analytics", "Stripe checkout", "Email support"],
  },
  {
    name: "Growth",
    desc: "For scaling DTC teams running campaigns.",
    monthly: 89,
    yearly: 71,
    cta: "Start 14-day trial",
    highlight: true,
    features: ["Unlimited videos & live streams", "AI personalization", "Replay shopping", "Custom branding", "Priority support"],
  },
  {
    name: "Enterprise",
    desc: "For high-volume brands & marketplaces.",
    monthly: null,
    yearly: null,
    cta: "Talk to sales",
    highlight: false,
    features: ["SSO & advanced security", "Dedicated success manager", "SLA & uptime guarantees", "Custom integrations"],
  },
];

export default function Pricing({ onStartFree, onBookDemo }) {
  const [yearly, setYearly] = useState(false);
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-[#FAF7FF]">
      <div className="container-mx">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7B4DFF] px-3 py-1.5 rounded-full bg-white border border-[#efefef]">
            Pricing
          </span>
          <h2 className="font-display kern-tight font-bold text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.05] text-[#111] mt-5">
            Simple pricing. Powerful results.
          </h2>
          <p className="mt-5 text-[17px] text-[#666]">Start free. Upgrade anytime. Cancel whenever.</p>

          <div className="mt-8 inline-flex items-center gap-3 bg-white border border-[#efefef] rounded-full px-4 py-2 shadow-sm">
            <span className={`text-[13px] font-medium ${!yearly ? "text-[#111]" : "text-[#666]"}`}>Monthly</span>
            <Switch checked={yearly} onCheckedChange={setYearly} data-testid="pricing-toggle" />
            <span className={`text-[13px] font-medium ${yearly ? "text-[#111]" : "text-[#666]"}`}>Yearly</span>
            <span className="text-[11px] font-bold text-[#7B4DFF] bg-[#F5E8FF] px-2 py-0.5 rounded-full">Save 20%</span>
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5 items-stretch">
          {tiers.map((t, i) => {
            const price = yearly ? t.yearly : t.monthly;
            const isCustom = price === null;
            return (
              <div
                key={t.name}
                data-testid={`pricing-${t.name.toLowerCase()}`}
                className={`relative rounded-3xl p-7 lift transition-all ${
                  t.highlight
                    ? "bg-[#111] text-white border-0 shadow-[0_30px_60px_-15px_rgba(123,77,255,0.45)]"
                    : "bg-white border border-[#efefef] text-[#111]"
                }`}
                style={t.highlight ? { transform: "scale(1.02)" } : {}}
              >
                {t.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFD95C] text-[#111] text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                    Most popular
                  </span>
                )}
                <p className="text-[14px] font-semibold opacity-90">{t.name}</p>
                <p className={`mt-2 text-[14px] ${t.highlight ? "text-white/70" : "text-[#666]"}`}>{t.desc}</p>
                <div className="mt-6 flex items-end gap-2">
                  {isCustom ? (
                    <span className="text-[42px] font-bold leading-none">Custom</span>
                  ) : (
                    <>
                      <span className="text-[48px] font-bold leading-none tabular-nums">${price}</span>
                      <span className={`pb-2 text-[13px] ${t.highlight ? "text-white/70" : "text-[#666]"}`}>{yearly ? "/ mo · billed yearly" : "/ mo"}</span>
                    </>
                  )}
                </div>
                <button
                  onClick={t.name === "Enterprise" ? onBookDemo : onStartFree}
                  className={`mt-6 w-full justify-center ${t.highlight ? "btn-secondary !bg-white !text-[#111] !border-white hover:!bg-[#FFD95C] hover:!border-[#FFD95C]" : "btn-primary"} ripple`}
                >
                  {t.cta}
                </button>
                <ul className="mt-7 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[14px]">
                      <span className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center ${t.highlight ? "bg-[#7B4DFF] text-white" : "bg-[#F5E8FF] text-[#7B4DFF]"}`}>
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      <span className={t.highlight ? "text-white/90" : "text-[#111]"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
