import { ArrowRight } from "lucide-react";

function CamVisual() {
  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto">
      <svg viewBox="0 0 320 320" className="w-full h-full" fill="none">
        {/* Outer ring */}
        <circle cx="160" cy="160" r="140" stroke="white" strokeWidth="1" strokeOpacity="0.1" />
        <circle cx="160" cy="160" r="110" stroke="white" strokeWidth="1.5" strokeOpacity="0.2" />
        {/* Main cam body */}
        <ellipse cx="160" cy="160" rx="90" ry="70" fill="white" fillOpacity="0.04" stroke="white" strokeWidth="1.5" strokeOpacity="0.6" />
        {/* Cam lobe */}
        <ellipse cx="160" cy="100" rx="28" ry="40" fill="white" fillOpacity="0.08" stroke="white" strokeWidth="1.5" strokeOpacity="0.8" />
        {/* Center shaft */}
        <circle cx="160" cy="160" r="18" fill="white" fillOpacity="0.1" stroke="white" strokeWidth="2" />
        <circle cx="160" cy="160" r="6" fill="white" />
        {/* Keyway */}
        <rect x="157" y="145" width="6" height="14" fill="white" fillOpacity="0.6" />
        {/* Bolt holes */}
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x = 160 + 70 * Math.cos(rad);
          const y = 160 + 70 * Math.sin(rad);
          return <circle key={i} cx={x} cy={y} r="5" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />;
        })}
        {/* Rotation arrows */}
        <path d="M 160 50 A 110 110 0 0 1 260 140" stroke="white" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" fill="none" />
        <polygon points="263,128 268,145 255,138" fill="white" fillOpacity="0.3" />
        {/* Dimension lines */}
        <line x1="20" y1="160" x2="70" y2="160" stroke="white" strokeWidth="0.5" strokeOpacity="0.25" />
        <line x1="250" y1="160" x2="300" y2="160" stroke="white" strokeWidth="0.5" strokeOpacity="0.25" />
        <line x1="160" y1="20" x2="160" y2="50" stroke="white" strokeWidth="0.5" strokeOpacity="0.25" />
        <line x1="160" y1="270" x2="160" y2="300" stroke="white" strokeWidth="0.5" strokeOpacity="0.25" />
      </svg>
      {/* Glow */}
      <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle, rgba(43,95,138,0.15) 0%, transparent 70%)" }} />
    </div>
  );
}

function LatchVisual() {
  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto">
      <svg viewBox="0 0 320 320" className="w-full h-full" fill="none">
        {/* Outer frame */}
        <rect x="80" y="160" width="160" height="120" rx="8" stroke="black" strokeWidth="2" strokeOpacity="0.8" fill="black" fillOpacity="0.05" />
        {/* Body */}
        <rect x="90" y="170" width="140" height="100" rx="6" fill="black" fillOpacity="0.08" stroke="black" strokeWidth="1.5" strokeOpacity="0.6" />
        {/* Shackle */}
        <path
          d="M 115 170 L 115 130 Q 115 90 160 90 Q 205 90 205 130 L 205 170"
          stroke="black"
          strokeWidth="14"
          strokeLinecap="round"
          fill="none"
          strokeOpacity="0.15"
        />
        <path
          d="M 115 170 L 115 130 Q 115 90 160 90 Q 205 90 205 130 L 205 170"
          stroke="black"
          strokeWidth="10"
          strokeLinecap="round"
          fill="none"
          strokeOpacity="0.7"
        />
        {/* Keyhole */}
        <circle cx="160" cy="225" r="14" fill="black" fillOpacity="0.2" stroke="black" strokeWidth="2" strokeOpacity="0.8" />
        <rect x="156" y="225" width="8" height="16" rx="2" fill="black" fillOpacity="0.6" />
        {/* Latch mechanism lines */}
        <line x1="100" y1="195" x2="220" y2="195" stroke="black" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="3 3" />
        {/* Corner brackets */}
        <path d="M90 175 L90 165 L100 165" stroke="black" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <path d="M230 175 L230 165 L220 165" stroke="black" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <path d="M90 265 L90 275 L100 275" stroke="black" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
        <path d="M230 265 L230 275 L220 275" stroke="black" strokeWidth="1.5" strokeOpacity="0.5" fill="none" />
      </svg>
      <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle, rgba(232,99,10,0.1) 0%, transparent 70%)" }} />
    </div>
  );
}

const specs_cam = [
  { label: "작동 각도", value: "15° ~ 60°" },
  { label: "스트로크", value: "최대 120mm" },
  { label: "반복 정밀도", value: "±0.005mm" },
  { label: "소재", value: "특수 합금강" },
];

const specs_latch = [
  { label: "잠금력", value: "최대 50kN" },
  { label: "작동 방식", value: "기계식 / 스프링" },
  { label: "사이클 수명", value: "100만 회+" },
  { label: "소재", value: "고강도 공구강" },
];

export default function Products() {
  return (
    <>
      {/* CAM — Dark section */}
      <section
        id="cam"
        className="relative min-h-screen bg-black flex flex-col items-center justify-center py-24 px-6 overflow-hidden"
      >
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Visual */}
          <div className="order-2 lg:order-1">
            <CamVisual />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-4">Product 01</p>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              캠<br />
              <span className="text-white/30 text-4xl sm:text-5xl font-light">Cam</span>
            </h2>
            <p className="text-white/60 text-lg leading-relaxed mb-10 max-w-md">
              금형 내부의 복잡한 언더컷과 슬라이드를 구동하는 핵심 기구. 독일 정밀 가공으로 탄생한 반복 정확도의 새로운 기준.
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden mb-10">
              {specs_cam.map((s) => (
                <div key={s.label} className="bg-white/5 px-5 py-4">
                  <div className="text-white/40 text-xs tracking-wider uppercase mb-1">{s.label}</div>
                  <div className="text-white font-semibold text-sm">{s.value}</div>
                </div>
              ))}
            </div>

            <a
              href="#support"
              className="inline-flex items-center gap-2 text-white font-medium text-sm border-b border-white/40 pb-0.5 hover:border-white transition-colors group"
            >
              도면 요청 및 문의
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* LATCH LOCK — Light section */}
      <section
        id="latch"
        data-theme="light"
        className="relative min-h-screen bg-white flex flex-col items-center justify-center py-24 px-6 overflow-hidden"
      >
        <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-black/40 text-xs tracking-[0.3em] uppercase mb-4">Product 02</p>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-black leading-tight mb-6">
              래치 락<br />
              <span className="text-black/30 text-4xl sm:text-5xl font-light">Latch Lock</span>
            </h2>
            <p className="text-black/60 text-lg leading-relaxed mb-10 max-w-md">
              금형 개폐의 정확한 시퀀스 제어. 오작동을 원천 차단하는 안전 잠금 시스템으로 금형과 제품을 보호합니다.
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-px bg-black/10 rounded-2xl overflow-hidden mb-10">
              {specs_latch.map((s) => (
                <div key={s.label} className="bg-black/5 px-5 py-4">
                  <div className="text-black/40 text-xs tracking-wider uppercase mb-1">{s.label}</div>
                  <div className="text-black font-semibold text-sm">{s.value}</div>
                </div>
              ))}
            </div>

            <a
              href="#support"
              className="inline-flex items-center gap-2 text-black font-medium text-sm border-b border-black/40 pb-0.5 hover:border-black transition-colors group"
            >
              도면 요청 및 문의
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Visual */}
          <div>
            <LatchVisual />
          </div>
        </div>
      </section>
    </>
  );
}
