import { projects } from "../../data/content";
import ProjectCard from "../ui/ProjectCard";
import useScrollReveal from "../../hooks/useScrollReveal";

export default function Projects() {
  const { ref: headingRef, visible: headingVisible } = useScrollReveal(0.3);
  const { ref: gridRef, visible: gridVisible } = useScrollReveal(0.1);

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto" id="projects">
      {/* Heading — fades up with a slight scale */}
      <div
        ref={headingRef}
        className={`mb-24 text-center transition-all duration-[900ms] ease-out ${
          headingVisible
            ? "opacity-100 translate-y-0 scale-100"
            : "opacity-0 translate-y-8 scale-[0.97]"
        }`}
      >
        <h2 className="text-6xl font-black tracking-tighter mb-6">
          Selected Installations
        </h2>
        <div className="w-24 h-1 bg-gradient-main mx-auto rounded-full" />
      </div>

      {/* Cards — staggered slide up */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {projects.map((project, i) => (
          <div
            key={project.title}
            className={`transition-all duration-[1000ms] ease-out ${
              gridVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-16"
            }`}
            style={{ transitionDelay: gridVisible ? `${i * 200}ms` : "0ms" }}
          >
            <ProjectCard {...project} />
          </div>
        ))}
      </div>
    </section>
  );
}
