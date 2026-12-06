/**
 * Brand artwork: "rising". Three bars climb like steps, a trajectory line runs through them to a
 * red sun/spark, and a triangle caps the tallest bar as the upward move. Where the sun overlaps
 * the tallest bar the colour switches to ink, so the pieces read as one built object.
 * Bars and circle echo the "t" and "a" of the TechArima logo. Colours come from CSS variables
 * so it works in light and dark mode.
 */
export function ShapeArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 480" className={className} role="img" aria-label="Abstract artwork of rising bars reaching a sun, capped by a triangle" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="sa-bar3"><rect x="262" y="110" width="92" height="320" /></clipPath>
      </defs>

      {/* orbit rings and trajectory */}
      <circle cx="396" cy="140" r="104" fill="none" stroke="rgb(var(--line))" strokeWidth="1.5" />
      <circle cx="396" cy="140" r="146" fill="none" stroke="rgb(var(--line))" strokeWidth="1.5" strokeDasharray="3 7" />
      <line x1="30" y1="450" x2="396" y2="140" stroke="rgb(var(--line))" strokeWidth="1.5" />

      {/* rising bars */}
      <rect x="62" y="300" width="92" height="130" fill="var(--logo-blue)" opacity="0.35" />
      <rect x="162" y="205" width="92" height="225" fill="var(--logo-blue)" opacity="0.7" />
      <rect x="262" y="110" width="92" height="320" fill="var(--logo-blue)" />

      {/* sun / spark */}
      <circle cx="396" cy="140" r="62" fill="var(--logo-red)" />
      <circle cx="396" cy="140" r="62" fill="rgb(var(--ink))" clipPath="url(#sa-bar3)" />

      {/* the upward move */}
      <polygon points="308,28 354,110 262,110" fill="rgb(var(--ink))" />

      {/* base */}
      <rect x="40" y="430" width="400" height="14" fill="rgb(var(--ink))" />
    </svg>
  );
}
