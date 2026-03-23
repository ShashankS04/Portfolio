import { experiences } from "../../data/content";
import TimelineItem from "../ui/TimelineItem";
import useScrollReveal from "../../hooks/useScrollReveal";

export default function Experience() {
  const { ref: headingRef, visible: headingVisible } = useScrollReveal(0.3);

  return (
    <section className="py-52 px-6 max-w-4xl mx-auto relative" id="experience">
      {/* Center timeline line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-outline-variant/30 to-transparent" />

      {/* Heading */}
      <div
        ref={headingRef}
        className={`mb-24 text-center transition-all duration-[900ms] ease-out ${
          headingVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <span className="text-xs text-tertiary mb-4 block uppercase tracking-widest">
          Chronology
        </span>
        <h2 className="text-5xl font-extrabold tracking-tight">
          Professional Path
        </h2>
      </div>

      {/* Timeline items — each observed individually */}
      <div className="space-y-32">
        {experiences.map((exp, i) => (
          <RevealTimelineItem key={exp.title} exp={exp} index={i} />
        ))}
      </div>
    </section>
  );
}

function RevealTimelineItem({ exp, index }) {
  const { ref, visible } = useScrollReveal(0.2);

  // Alternate: even items slide from left, odd from right
  const hiddenClass =
    index % 2 === 0
      ? "opacity-0 -translate-x-12"
      : "opacity-0 translate-x-12";

  return (
    <div
      ref={ref}
      className={`transition-all duration-[900ms] ease-out ${
        visible ? "opacity-100 translate-x-0" : hiddenClass
      }`}
    >
      <TimelineItem {...exp} />
    </div>
  );
}
