const accentMap = {
  primary: "text-primary",
  secondary: "text-secondary",
  tertiary: "text-tertiary",
};

export default function TimelineItem({
  period,
  title,
  company,
  description,
  accentColor,
  glowColor,
}) {
  return (
    <div className="relative">
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 border-surface"
        style={{
          backgroundColor: glowColor,
          boxShadow: `0 0 20px ${glowColor}`,
        }}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-0">
        <div className="md:text-right pr-12">
          <span className={`${accentMap[accentColor]} font-bold block mb-1`}>
            {period}
          </span>
          <h3 className="text-2xl font-black">{title}</h3>
          <p className="text-on-surface-variant font-medium">{company}</p>
        </div>
        <div className="md:pl-12">
          <p className="text-sm text-on-surface-variant leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
