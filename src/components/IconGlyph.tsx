type IconName =
  | "menu"
  | "close"
  | "arrow"
  | "layers"
  | "spark"
  | "grid"
  | "compass"
  | "pulse"
  | "note"
  | "check";

type IconGlyphProps = {
  name: IconName;
  className?: string;
};

export function IconGlyph({ name, className }: IconGlyphProps) {
  const paths: Record<IconName, JSX.Element> = {
    menu: (
      <>
        <path d="M4 7h16" />
        <path d="M4 12h16" />
        <path d="M4 17h16" />
      </>
    ),
    close: (
      <>
        <path d="M6 6l12 12" />
        <path d="M18 6 6 18" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    layers: (
      <>
        <path d="m12 4 8 4-8 4-8-4 8-4Z" />
        <path d="m4 12 8 4 8-4" />
        <path d="m4 16 8 4 8-4" />
      </>
    ),
    spark: (
      <>
        <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      </>
    ),
    grid: (
      <>
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </>
    ),
    compass: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m10 10 6-2-2 6-6 2 2-6Z" />
      </>
    ),
    pulse: (
      <>
        <path d="M4 13h4l2.2-5 3.6 9 2.2-4H20" />
      </>
    ),
    note: (
      <>
        <path d="M8 5h8a2 2 0 0 1 2 2v10l-4-3-4 3-4-3-4 3V7a2 2 0 0 1 2-2h4Z" />
      </>
    ),
    check: (
      <>
        <path d="m5 12 4 4L19 6" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}
