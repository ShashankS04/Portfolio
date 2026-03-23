import { footerLinks } from "../../data/content";
import useScrollReveal from "../../hooks/useScrollReveal";

export default function Footer() {
  const { ref, visible } = useScrollReveal(0.2);

  return (
    <footer
      ref={ref}
      className={`bg-neutral-950 w-full border-t border-white/5 px-12 py-16 transition-all duration-[800ms] ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
        <div className="text-center md:text-left">
          <div className="text-lg font-bold text-white mb-2 tracking-widest">
            KINETIC
          </div>
          <p className="font-sans text-xs uppercase tracking-[0.2em] text-neutral-500">
            &copy; 2024 Kinetic Luminal. Crafted with precision.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-8 font-sans text-xs uppercase tracking-[0.2em]">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-neutral-500 hover:text-blue-400 hover:translate-y-[-2px] transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
