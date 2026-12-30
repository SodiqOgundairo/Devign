/** Text with `code` in backticks. */
export function Ticks({ text }: { text: string }) {
  return text.split("`").map((part, i) => (i % 2 ? <code key={i} className="font-mono text-[0.9em] text-foreground">{part}</code> : part));
}
