import { ArrowRight } from "lucide-react";

export default function FinalCTA({ onStartFree, onBookDemo }) {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container-mx">
        <div className="relative overflow-hidden rounded-[36px] bg-[#F5E8FF] p-10 sm:p-16 lg:p-24 text-center">
          {/* Glow blobs */}
          <div className="absolute -top-20 -left-16 w-72 h-72 rounded-full bg-[#7B4DFF]/30 blur-3xl cta-glow" />
          <div className="absolute -bottom-24 -right-20 w-80 h-80 rounded-full bg-[#FF8A4C]/30 blur-3xl cta-glow" style={{ animationDelay: "2s" }} />
          <div className="absolute top-1/3 right-1/4 w-40 h-40 rounded-full bg-[#FFD95C]/40 blur-3xl cta-glow" style={{ animationDelay: "4s" }} />

          <div className="relative z-10">
            <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7B4DFF] px-3 py-1.5 rounded-full bg-white">
              Get started today
            </span>
            <h2 className="font-display kern-tight font-bold text-[36px] sm:text-[48px] lg:text-[60px] leading-[1.05] text-[#111] mt-6 max-w-3xl mx-auto">
              Ready to transform<br />your video strategy?
            </h2>
            <p className="mt-6 text-[17px] text-[#444] max-w-xl mx-auto leading-[1.55]">
              Join thousands of brands turning everyday videos into measurable revenue with ClipMat.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <button onClick={onStartFree} data-testid="final-start-free" className="btn-primary ripple">
                Start Your Free Trial <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={onBookDemo} data-testid="final-talk-sales" className="btn-secondary">
                Talk to Sales
              </button>
            </div>
            <p className="mt-5 text-[13px] text-[#666]">14-day free trial · No credit card required</p>
          </div>
        </div>
      </div>
    </section>
  );
}
