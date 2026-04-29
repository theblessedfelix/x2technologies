import type { Solution } from "../solutions/data";

export function SolutionIcon({ icon }: { icon: Solution["icon"] }) {
  if (icon === "cloud") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 18h9.2a4.3 4.3 0 0 0 .2-8.6 6.2 6.2 0 0 0-11.8 2.3A3.3 3.3 0 0 0 7.5 18z" />
        <path d="M9 13.5h6M12 10.5v6" />
      </svg>
    );
  }

  if (icon === "code") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8.5 8L5 12l3.5 4M15.5 8L19 12l-3.5 4" />
        <path d="M13.5 6.5l-3 11" />
      </svg>
    );
  }

  if (icon === "monitor") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="11" rx="2" />
        <path d="M9 20h6M12 16v4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.8l7 3.5v9.4l-7 3.5-7-3.5V7.3l7-3.5z" />
      <path d="M5.5 7.6L12 11l6.5-3.4M12 11v8.8" />
    </svg>
  );
}
