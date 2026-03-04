import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative h-screen flex flex-col items-center justify-between bg-black overflow-hidden"
      id="hero"
    >
      {/* Background — subtle radial glow */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 60%, #1a2a3a 0%, transparent 70%)",
        }}
      />

      {/* Center Content */}
      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-6">
        {/* Eyebrow */}
        <p className="text-white/50 text-xs font-medium tracking-[0.3em] uppercase mb-6">
          STRACK GmbH · Official Korea Partner
        </p>

        {/* Main headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight mb-6 max-w-5xl">
          정밀함이
          <br />
          <span className="text-white/40">곧 신뢰입니다</span>
        </h1>

        <p className="text-white/50 text-base sm:text-lg max-w-md mb-10 leading-relaxed">
          독일 STRACK의 캠과 래치 락. 한국 제조 산업의 한계를 다시 정의합니다.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="#cam"
            className="bg-white text-black font-semibold text-sm px-8 py-3 rounded-full hover:bg-white/90 transition-colors"
          >
            제품 살펴보기
          </a>
          <a
            href="#support"
            className="border border-white/40 text-white font-semibold text-sm px-8 py-3 rounded-full hover:border-white hover:bg-white/5 transition-colors"
          >
            기술 문의
          </a>
        </div>
      </div>

      {/* Bottom: scroll indicator + stats */}
      <div className="relative w-full">
        {/* Stats bar */}
        <div className="flex items-center justify-center gap-12 sm:gap-20 py-6 border-t border-white/10">
          {[
            { value: "30+", label: "Years of Engineering" },
            { value: "50+", label: "Countries Supplied" },
            { value: "±0.005", label: "mm Precision" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-white text-xl sm:text-2xl font-bold">{s.value}</div>
              <div className="text-white/40 text-[10px] tracking-widest uppercase mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="flex justify-center pb-4">
          <ChevronDown size={18} className="text-white/30 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
