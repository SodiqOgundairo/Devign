/** The mark: a square with its two right corners rounded, which is a D. It takes the theme's colour. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        fill="var(--color-primary-ink)"
        fillRule="evenodd"
        d="M4 3h11.5C22.95 3 28 8.6 28 16s-5.05 13-12.5 13H4V3Zm7 7v12h4.2c3.3 0 5.6-2.4 5.6-6s-2.3-6-5.6-6H11Z"
      />
    </svg>
  );
}
