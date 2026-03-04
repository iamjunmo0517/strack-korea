"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "캠", href: "#cam" },
  { label: "래치 락", href: "#latch" },
  { label: "브랜드", href: "#brand" },
  { label: "문의", href: "#support" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      // Detect if on white section
      const whiteSections = document.querySelectorAll("[data-theme='light']");
      let onLight = false;
      whiteSections.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 80 && rect.bottom >= 80) onLight = true;
      });
      setDark(!onLight);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/80 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <a href="#" className="flex items-center gap-1.5">
              <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
                <span className="text-black font-black text-[9px] tracking-tighter">ST</span>
              </div>
              <span className="text-white font-bold text-base tracking-[0.2em] uppercase">
                STRACK
              </span>
            </a>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-white/80 hover:text-white text-sm font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="#support"
                className="text-white/80 hover:text-white text-sm font-medium transition-colors"
              >
                문의하기
              </a>
              <a
                href="tel:+82-2-0000-0000"
                className="bg-white text-black text-sm font-semibold px-4 py-1.5 rounded-full hover:bg-white/90 transition-colors"
              >
                02-0000-0000
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              className="md:hidden text-white p-1"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8">
          <a href="#" className="flex items-center gap-1.5 absolute top-4 left-6">
            <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
              <span className="text-black font-black text-[9px]">ST</span>
            </div>
            <span className="text-white font-bold text-base tracking-[0.2em] uppercase">STRACK</span>
          </a>
          <button className="absolute top-4 right-6 text-white" onClick={() => setOpen(false)}>
            <X size={22} />
          </button>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="text-white text-3xl font-light hover:text-white/60 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#support"
            onClick={() => setOpen(false)}
            className="mt-4 bg-white text-black text-base font-semibold px-8 py-3 rounded-full"
          >
            문의하기
          </a>
        </div>
      )}
    </>
  );
}
