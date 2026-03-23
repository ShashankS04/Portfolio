const accentMap = {
  primary: {
    iconColor: "text-primary",
    hoverBorder: "hover:border-primary/50",
  },
  secondary: {
    iconColor: "text-secondary",
    hoverBorder: "hover:border-secondary/50",
  },
  tertiary: {
    iconColor: "text-tertiary",
    hoverBorder: "hover:border-tertiary/50",
  },
  "primary-dim": {
    iconColor: "text-primary-dim",
    hoverBorder: "hover:border-primary-dim/50",
  },
};

export default function SkillCard({ icon, title, description, accentColor }) {
  const accent = accentMap[accentColor] || accentMap.primary;

  return (
    <div
      className={`p-5 md:p-8 rounded-lg bg-surface-container-highest/40 backdrop-blur-sm border border-outline-variant/10 ${accent.hoverBorder} transition-all group h-full flex flex-col`}
    >
      <span
        className={`material-symbols-outlined text-4xl ${accent.iconColor} mb-6 transition-transform group-hover:scale-110 block`}
      >
        {icon}
      </span>
      <h3 className="text-lg md:text-xl font-bold mb-2">{title}</h3>
      <p className="text-xs md:text-sm text-on-surface-variant">{description}</p>
    </div>
  );
}
