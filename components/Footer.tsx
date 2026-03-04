import { ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-16">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1.5 mb-4">
              <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                <span className="text-black font-black text-[9px]">ST</span>
              </div>
              <span className="text-white font-bold text-base tracking-[0.2em] uppercase">STRACK</span>
              <span className="text-white/30 text-xs tracking-widest ml-1 uppercase">Korea</span>
            </div>
            <p className="text-white/30 text-sm">
              STRACK GmbH 한국 공식 배포처
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-12 gap-y-6">
            <div className="space-y-3">
              <p className="text-white/30 text-xs tracking-widest uppercase mb-3">제품</p>
              {[
                { label: "캠 (Cam)", href: "#cam" },
                { label: "래치 락 (Latch Lock)", href: "#latch" },
              ].map((l) => (
                <a key={l.label} href={l.href} className="block text-white/60 hover:text-white text-sm transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
            <div className="space-y-3">
              <p className="text-white/30 text-xs tracking-widest uppercase mb-3">회사</p>
              {[
                { label: "브랜드 스토리", href: "#brand" },
                { label: "기술 문의", href: "#support" },
              ].map((l) => (
                <a key={l.label} href={l.href} className="block text-white/60 hover:text-white text-sm transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
            <div className="space-y-3">
              <p className="text-white/30 text-xs tracking-widest uppercase mb-3">연락처</p>
              <a href="tel:+82-2-0000-0000" className="block text-white/60 hover:text-white text-sm transition-colors">02-0000-0000</a>
              <a href="mailto:info@strack-korea.co.kr" className="block text-white/60 hover:text-white text-sm transition-colors">info@strack-korea.co.kr</a>
              <a
                href="https://www.strack.de"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white/60 hover:text-white text-sm transition-colors"
              >
                strack.de <ExternalLink size={10} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/20">
          <p>© 2025 STRACK Korea. All rights reserved.</p>
          <p>서울특별시 강남구 테헤란로 123</p>
        </div>
      </div>
    </footer>
  );
}
