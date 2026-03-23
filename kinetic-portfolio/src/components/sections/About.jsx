import useScrollReveal from "../../hooks/useScrollReveal";

const PORTRAIT_URL =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAD9_YpwBqRgVZr_95DHdROl_CPXv5wek4noq8EwsKy8oiYGmwelpBlsLABXPUlp8H7boERuJ2HB3n6oSKrAdR1iWUnDt-xhggID9Kjy8Y5vbOaM-pg4EeeL7OjBgdubHcnwO5T1K2kUAD7gNvPKp8JfSJVZX7v57yAk3bp75EPZ-S4FYVEhBq5Sf2Yf21LvdJJgQ-xTP-iDsRMGiYkwg6fm7jEGvlp3GTouVwSKGtnUKFT2m1mGySIg27rRFiycUqLBtqOnIqB_1NS";

export default function About() {
  const { ref: imgRef, visible: imgVisible } = useScrollReveal(0.2);
  const { ref: textRef, visible: textVisible } = useScrollReveal(0.2);

  return (
    <section className="py-20 md:py-32 px-6 max-w-7xl mx-auto" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Portrait — centered & capped on mobile, full on desktop */}
        <div
          ref={imgRef}
          className={`lg:col-span-5 relative group mx-auto w-48 sm:w-64 md:w-full transition-all duration-[1000ms] ease-out ${
            imgVisible
              ? "opacity-100 translate-y-0 lg:translate-x-0"
              : "opacity-0 translate-y-8 lg:-translate-x-16 lg:translate-y-0"
          }`}
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000" />
          <div className="relative aspect-square rounded-xl overflow-hidden bg-surface-container-low border border-white/5">
            <img
              src={PORTRAIT_URL}
              alt="Professional portrait"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        {/* Content — centered text on mobile, left-aligned on desktop */}
        <div
          ref={textRef}
          className={`lg:col-span-7 text-center lg:text-left transition-all duration-[1000ms] ease-out delay-200 ${
            textVisible
              ? "opacity-100 translate-y-0 lg:translate-x-0"
              : "opacity-0 translate-y-8 lg:translate-x-16 lg:translate-y-0"
          }`}
        >
          <h2 className="text-xl md:text-[1.75rem] text-secondary mb-4 md:mb-8 font-semibold">
            The Curator&apos;s Philosophy
          </h2>
          <p className="text-xl md:text-3xl font-light text-on-surface leading-snug mb-6 md:mb-8">
            I don&apos;t just write code; I{" "}
            <span className="text-white font-bold">
              curate digital environments
            </span>{" "}
            that resonate with users.
          </p>
          <div className="space-y-4 md:space-y-6 text-sm md:text-base text-on-surface-variant max-w-xl mx-auto lg:mx-0">
            <p>
              Based in the nexus of design and technology, I bridge the gap
              between complex backend architectures and intuitive user
              interactions. My process is rooted in mathematical precision and
              minimalist aesthetics.
            </p>
            <p>
              With 6+ years of experience, I&apos;ve led teams to ship products
              that scale to millions, always maintaining the &ldquo;No-Line&rdquo;
              rule of visual fluidity.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
