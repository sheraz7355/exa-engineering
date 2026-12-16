/** Plain text from the admin, one <p> per blank-line-separated paragraph. */
export default function Paragraphs({ text, className = "" }) {
  return String(text ?? "")
    .split(/\n\s*\n/)
    .filter((part) => part.trim())
    .map((part, i) => (
      <p key={i} className={`whitespace-pre-line ${className}`}>
        {part.trim()}
      </p>
    ));
}
