// FTC Scout Jamaica logo: the robot-path S starts the word SCOUT (green start
// point, gold finish), followed by a small JA tag. Designed in Figma
// ("FTC Scout Jamaica: logo", concept 04). The S is drawn on a 64-unit grid:
// cap height = 34 units (y 15→49), so it scales with the font size.

export function Logo({ sub = true }: { sub?: boolean }) {
  return (
    <span className="logo">
      <span className="logo-line">
        <svg className="logo-s" viewBox="16 10 32 44" aria-hidden="true" focusable="false">
          <path
            d="M42.5 15H30A8.5 8.5 0 0 0 30 32H34A8.5 8.5 0 0 1 34 49H21.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="6.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="42.5" cy="15" r="4.6" fill="#2FBF68" />
          <circle cx="21.5" cy="49" r="4.6" fill="#FED100" />
        </svg>
        <span className="logo-word">COUT</span>
        <span className="logo-tag">JA</span>
      </span>
      {sub ? <span className="logo-sub">FTC Scouting · Jamaica</span> : null}
      <span className="sr-only">FTC Scout Jamaica</span>
    </span>
  );
}
