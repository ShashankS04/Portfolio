const colorMap = {
  primary: "text-primary border-primary/20",
  secondary: "text-secondary border-secondary/20",
  tertiary: "text-tertiary border-tertiary/20",
  "on-surface-variant": "text-on-surface-variant border-outline-variant/20",
};

export default function Chip({ label, color = "primary" }) {
  return (
    <span
      className={`px-3 py-1 rounded-full bg-surface-container-highest text-[10px] font-bold uppercase tracking-wider border ${colorMap[color] || colorMap.primary}`}
    >
      {label}
    </span>
  );
}
