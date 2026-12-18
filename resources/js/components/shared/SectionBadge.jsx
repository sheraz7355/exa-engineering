/** Pill label that opens every section. `tone="dark"` is for navy panels. */
export default function SectionBadge({ children, tone = "light", className = "" }) {
  const tones = {
    light: "border-dark-bg text-dark-bg",
    dark: "border-primary/60 bg-white/5 text-white",
  };
  return (
    <span
      className={`inline-block w-max rounded-full border px-5 py-1.5 text-sm font-medium tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
