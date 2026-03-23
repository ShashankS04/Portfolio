export function PrimaryButton({ children, href = "#", className = "" }) {
  return (
    <a
      href={href}
      className={`bg-gradient-main text-on-primary-fixed px-7 py-3 md:px-10 md:py-5 rounded-full font-bold text-base md:text-lg hover:scale-105 transition-all shadow-xl shadow-primary/20 inline-block ${className}`}
    >
      {children}
    </a>
  );
}

export function SecondaryButton({ children, href = "#", className = "" }) {
  return (
    <a
      href={href}
      className={`px-7 py-3 md:px-10 md:py-5 rounded-full font-bold text-base md:text-lg bg-surface-container-highest/40 backdrop-blur-md border border-outline-variant/20 hover:bg-surface-container-highest/60 transition-all hover:scale-105 inline-block ${className}`}
    >
      {children}
    </a>
  );
}

export function GhostButton({ children, href = "#", className = "" }) {
  return (
    <a
      href={href}
      className={`flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/10 text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-white/20 hover:scale-105 transition-all ${className}`}
    >
      {children}
    </a>
  );
}
