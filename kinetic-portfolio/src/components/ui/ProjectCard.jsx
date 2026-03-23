import Chip from "./Chip";

const linkColorMap = {
  primary: "text-primary",
  secondary: "text-secondary",
};

export default function ProjectCard({
  title,
  description,
  image,
  chips,
  linkColor,
  offset = false,
}) {
  return (
    <div
      className={`group relative flex flex-col gap-8 ${offset ? "md:translate-y-24" : ""}`}
    >
      <div className="relative rounded-xl overflow-hidden bg-surface-container-high aspect-[16/10]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-surface-container-lowest/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
          <span className="bg-white text-black px-8 py-3 rounded-full font-bold">
            View Project
          </span>
        </div>
      </div>
      <div>
        <div className="flex gap-3 mb-4">
          {chips.map((chip) => (
            <Chip key={chip.label} label={chip.label} color={chip.color} />
          ))}
        </div>
        <h3 className="text-3xl font-bold mb-3">{title}</h3>
        <p className="text-on-surface-variant text-base mb-6">{description}</p>
        <a
          href="#"
          className={`inline-flex items-center gap-2 ${linkColorMap[linkColor] || "text-primary"} hover:gap-4 transition-all`}
        >
          Check repository{" "}
          <span className="material-symbols-outlined">arrow_forward</span>
        </a>
      </div>
    </div>
  );
}
