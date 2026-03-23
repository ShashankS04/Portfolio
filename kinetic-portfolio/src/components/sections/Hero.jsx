import { useEffect, useState } from "react";
import { PrimaryButton, SecondaryButton } from "../ui/Button";
import { GitHubIcon, LinkedInIcon } from "../ui/SocialIcons";
import useTypingEffect from "../../hooks/useTypingEffect";

const ROLE = ["Full Stack Engineer"];

export default function Hero() {
  const { display, cursor } = useTypingEffect(ROLE);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Small delay so the browser paints the initial hidden state first
    const id = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-32 pb-36 md:pb-24 px-6 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-secondary/15 rounded-full blur-[150px] mix-blend-screen animate-pulse delay-700" />

      {/* Fade-in wrapper */}
      <div
        className={`relative z-10 max-w-5xl w-full text-center transition-all duration-[1200ms] ease-out ${
          visible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-8"
        }`}
      >
        {/* Typing effect label */}
        <span className="inline-block text-xs text-tertiary tracking-[0.3em] uppercase mb-6 opacity-80 h-5">
          {display}
          <span className="text-tertiary/60 font-light">{cursor}</span>
        </span>

        <h1
          className={`text-[clamp(2.5rem,8vw,5.5rem)] font-extrabold tracking-[-0.04em] leading-[1.1] mb-8 text-white transition-all duration-[1200ms] ease-out delay-200 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          Building Digital <br />
          <span className="text-gradient">Experiences</span>
        </h1>

        <p
          className={`text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed transition-all duration-[1200ms] ease-out delay-400 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          Crafting high-performance web applications where engineering meets
          refined aesthetics. I specialize in architecting scalable systems and
          pixel-perfect interfaces.
        </p>

        <div
          className={`flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 mb-8 md:mb-12 transition-all duration-[1200ms] ease-out delay-500 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <PrimaryButton href="#projects">View Work</PrimaryButton>
          <SecondaryButton href="#contact">Let&apos;s Talk</SecondaryButton>
        </div>

        {/* Social & Quick Actions Row */}
        <div
          className={`flex items-center justify-center gap-3 transition-all duration-[1200ms] ease-out delay-700 ${
            visible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="glass-action rounded-full flex items-center p-1.5 gap-2 pr-4 shadow-lg border-white/5 hover:shadow-[0_0_20px_rgba(133,173,255,0.15)] hover:border-[rgba(133,173,255,0.3)] transition-all">
            <a
              href="#"
              title="GitHub"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <GitHubIcon />
            </a>
            <a
              href="#"
              title="LinkedIn"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <LinkedInIcon />
            </a>
            <div className="w-px h-6 bg-white/10 mx-2" />
            <a
              href="#"
              className="flex items-center gap-2 text-xs font-bold text-white/80 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-lg">
                download
              </span>
              Download CV
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator — bouncing animation */}
      <div
        className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-[1200ms] ease-out delay-1000 ${
          visible ? "opacity-50 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <span className="text-[10px] uppercase tracking-widest animate-scroll-bounce">
          Explore
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent animate-scroll-bounce delay-100" />
      </div>
    </section>
  );
}
