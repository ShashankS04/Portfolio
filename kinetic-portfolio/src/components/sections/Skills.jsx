import { skills } from "../../data/content";
import SkillCard from "../ui/SkillCard";
import useScrollReveal from "../../hooks/useScrollReveal";

export default function Skills() {
  const { ref: headerRef, visible: headerVisible } = useScrollReveal(0.2);
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.1);

  return (
    <section
      className="py-32 bg-surface-container-low relative overflow-hidden"
      id="skills"
    >
      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#85adff 0.5px, transparent 0.5px)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header — centered, matching Professional Path style */}
        <div
          ref={headerRef}
          className={`mb-12 md:mb-20 text-center transition-all duration-[900ms] ease-out ${
            headerVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          <span className="text-xs text-primary tracking-widest mb-4 block uppercase">
            Core Engine
          </span>
          <h2 className="text-5xl font-extrabold tracking-tight">
            Tech Stack
          </h2>
        </div>

        {/* Cards — staggered scale-up */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {skills.map((skill, i) => (
            <div
              key={skill.title}
              className={`h-full transition-all duration-[800ms] ease-out ${
                gridVisible
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-8 scale-95"
              }`}
              style={{ transitionDelay: gridVisible ? `${i * 120}ms` : "0ms" }}
            >
              <SkillCard {...skill} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
