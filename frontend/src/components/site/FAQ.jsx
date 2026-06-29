import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How quickly can I launch my first shoppable video?", a: "Most teams ship their first interactive video within 30 minutes — upload a clip, sync your catalog from Shopify or a CSV, and ClipMat auto-tags products. No code required." },
  { q: "Do you support live streaming on mobile?", a: "Yes. ClipMat is mobile-first. Go live from iOS or Android, host on web, and viewers can shop without leaving the stream. Multi-host and replay shopping included." },
  { q: "Can ClipMat work with my existing storefront?", a: "Of course. We integrate natively with Shopify, BigCommerce, WooCommerce, and headless setups via API. Checkout stays on your domain." },
  { q: "How is the AI personalization trained?", a: "On-device transformers tune to your catalog, video style, and audience signals. No raw shopper data ever leaves the EU/US region you select." },
  { q: "Is there a free trial?", a: "Yes — every plan starts with a 14-day free trial. No credit card required. Cancel anytime, keep your data." },
  { q: "Do you support multiple languages?", a: "ClipMat auto-generates captions and dubs in 32 languages, optimized for short-form retention and accessibility." },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 lg:py-32 bg-white">
      <div className="container-mx">
        <div className="grid lg:grid-cols-[400px_1fr] gap-12 lg:gap-20">
          <div>
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#FF8A4C] px-3 py-1.5 rounded-full bg-[#FFF4E8]">
              FAQ
            </span>
            <h2 className="font-display kern-tight font-bold text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.05] text-[#111] mt-5">
              Questions, answered.
            </h2>
            <p className="mt-5 text-[16px] text-[#666] leading-[1.55]">
              Everything you need to know about ClipMat. Still curious? Our team replies within an hour.
            </p>
          </div>

          <div>
            <Accordion type="single" collapsible className="space-y-3" data-testid="faq-accordion">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border border-[#efefef] rounded-2xl px-5 bg-white">
                  <AccordionTrigger className="text-left text-[16px] font-semibold text-[#111] hover:no-underline py-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[15px] text-[#666] leading-[1.6] pb-5">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
