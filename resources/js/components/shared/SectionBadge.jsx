/** Pill label that opens every section. `tone="dark"` is for navy panels. */
export default function SectionBadge({ children, tone = "light", className = "" }) {
  const tones = {
    light: "border-[#0a1a2f] text-[#0a1a2f]",
    dark: "border-primary/50 bg-white/5 text-primary backdrop-blur-sm",
  };
  return (
    <span
      className={`inline-block w-max rounded-full border px-5 py-1.5 text-sm font-medium tracking-wide ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
