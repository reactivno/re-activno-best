import type { CSSProperties } from "react";
import "./HolidayGarland.css";

/** Decorative only: never takes space or intercepts navigation. */
export default function HolidayGarland() {
  return (
    <div className="holiday-garland" aria-hidden="true" data-testid="holiday-garland">
      <svg className="holiday-garland-wire" viewBox="0 0 2400 20" preserveAspectRatio="none" fill="none">
        <path d={Array.from({ length: 24 }, (_, i) => `${i === 0 ? "M0 2" : ""} Q${i * 100 + 50} 10 ${(i + 1) * 100} 2`).join(" ")} />
      </svg>
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className={`holiday-garland-light${i % 3 === 0 ? " is-coral" : ""}`}
          style={{ left: `${((i + 0.5) / 24) * 100}%`, "--light-delay": `${-(i % 7) * 0.9}s` } as CSSProperties}
        />
      ))}
    </div>
  );
}