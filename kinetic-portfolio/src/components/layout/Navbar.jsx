import { useEffect, useState } from "react";
import { navLinks } from "../../data/content";
import { GhostButton } from "../ui/Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-neutral-900/60 backdrop-blur-xl shadow-[0_20px_40px_rgba(0,0,0,0.4)] flex justify-between items-center z-50 transition-all duration-500 ease-out ${
        scrolled
          ? "top-2 w-[70%] max-w-3xl px-5 py-2"
          : "top-4 w-[90%] max-w-5xl px-8 py-3"
      }`}
    >
      <div
        className={`font-black tracking-tighter text-white transition-all duration-500 ${
          scrolled ? "text-base" : "text-xl"
        }`}
      >
        KINETIC
      </div>

      <div
        className={`hidden md:flex items-center font-sans tracking-tight font-medium transition-all duration-500 ${
          scrolled ? "gap-4 text-xs" : "gap-8 text-sm"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-neutral-400 hover:text-white transition-colors hover:scale-105 hover:bg-white/5 active:scale-95 px-3 py-1 rounded-full"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        {/* Resume button hides when scrolled */}
        <div
          className={`hidden sm:block transition-all duration-500 ${
            scrolled
              ? "w-0 opacity-0 overflow-hidden"
              : "w-auto opacity-100"
          }`}
        >
          <GhostButton href="#">
            <span className="material-symbols-outlined text-sm">download</span>
            Resume
          </GhostButton>
        </div>
        <a
          href="#contact"
          className={`bg-gradient-main text-on-primary-fixed rounded-full font-bold hover:scale-105 transition-all duration-500 ${
            scrolled ? "px-4 py-1.5 text-xs" : "px-6 py-2 text-sm"
          }`}
        >
          Contact
        </a>
      </div>
    </nav>
  );
}
