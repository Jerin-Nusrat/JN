import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 420, suffix: "%", label: "Increase in engagement", color: "#7B4DFF", bg: "#F5E8FF" },
  { value: 18.6, suffix: " min", label: "Average session time", color: "#FF8A4C", bg: "#FFF4E8" },
  { value: 24, suffix: "X", label: "Higher product discovery", color: "#111", bg: "#FFFBE8" },
  { value: 310, suffix: "%", label: "Revenue growth", color: "#7B4DFF", bg: "#F5E8FF" },
];

function CountUp({ end, suffix, decimals = 0 }) {
  const ref = useRef(null);
  const [val, setVal] = useState(0);
  const [started, setStarted] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        setStarted(true);
        const start = performance.now();
        const dur = 1600;
        const tick = (t) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          setVal(end * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end, started]);
  const display = decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString();
  return <span ref={ref}>{display}{suffix}</span>;
}

export default function Metrics() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container-mx">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-[12px] font-semibold uppercase tracking-[0.16em] text-[#7B4DFF] px-3 py-1.5 rounded-full bg-[#F5E8FF]">
            Performance
          </span>
          <h2 className="font-display kern-tight font-bold text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.05] text-[#111] mt-5">
            Helping brands achieve<br />measurable growth.
          </h2>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <div key={i} className="soft-card p-7 lift" data-testid={`metric-${i}`} style={{ background: s.bg, borderColor: "transparent" }}>
              <p className="stat-num text-[44px] lg:text-[52px] font-bold leading-none" style={{ color: s.color }}>
                <CountUp end={s.value} suffix={s.suffix} decimals={s.value % 1 !== 0 ? 1 : 0} />
              </p>
              <p className="mt-3 text-[14px] text-[#111] font-medium opacity-80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
