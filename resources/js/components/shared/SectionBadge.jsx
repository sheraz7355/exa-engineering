/** Pill label that opens every section. `tone="dark"` is for navy panels. */
export default function SectionBadge({ children, tone = "light", className = "" }) {
  const tones = {
    light: "border-[#0b3c82] text-[#0b3c82]",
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
