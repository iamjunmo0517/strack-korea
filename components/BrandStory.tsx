export default function BrandStory() {
  return (
    <section id="brand" className="relative bg-black py-32 px-6 overflow-hidden">
      {/* Subtle background text */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="text-white font-black whitespace-nowrap"
          style={{ fontSize: "clamp(80px, 18vw, 240px)", opacity: 0.025, letterSpacing: "-0.05em" }}
        >
          STRACK
        </span>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-24">
          <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-6">Brand Story</p>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight max-w-3xl">
            30년의 독일<br />
            <span className="text-white/30">공학이 만든 신뢰</span>
          </h2>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-3xl overflow-hidden mb-24">
          {[
            { value: "1990", label: "설립 연도" },
            { value: "50+", label: "납품 국가" },
            { value: "ISO", label: "9001 인증" },
            { value: "1", label: "한국 공식 파트너" },
          ].map((s) => (
            <div key={s.label} className="bg-white/[0.03] px-8 py-10">
              <div className="text-white text-4xl sm:text-5xl font-bold mb-2">{s.value}</div>
              <div className="text-white/40 text-xs tracking-widest uppercase">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { year: "1990", text: "독일 STRACK GmbH 설립. 정밀 금형 부품 전문 제조 시작" },
            { year: "2000", text: "유럽 자동차·항공우주 산업 공급망 진입" },
            { year: "2010", text: "ISO 9001 인증 획득 및 아시아 시장 확장 개시" },
            { year: "2024", text: "한국 공식 배포처 지정 — 국내 직접 지원 시작" },
          ].map((m, i) => (
            <div key={m.year} className="relative">
              <div className="text-white/20 text-xs tracking-widest uppercase mb-3">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="text-white/50 text-sm font-semibold mb-2">{m.year}</div>
              <div className="w-8 h-px bg-white/20 mb-4" />
              <p className="text-white/40 text-sm leading-relaxed">{m.text}</p>
            </div>
          ))}
        </div>

        {/* Official partner badge */}
        <div className="mt-24 flex items-center gap-6 p-8 border border-white/10 rounded-3xl">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shrink-0">
            <span className="text-black font-black text-xs tracking-tight">ST</span>
          </div>
          <div>
            <div className="text-white font-semibold text-sm mb-1">공식 배포처 인증</div>
            <p className="text-white/40 text-sm leading-relaxed max-w-2xl">
              독일 STRACK GmbH로부터 정식 인가받은 한국 유일 공식 배포처. 정품 보증·기술 지원·A/S가 제공됩니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
