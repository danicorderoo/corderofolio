type ShapeProps = {
  className?: string;
  color?: string;
};

export function Squiggle({ className, color = "#FF4FA3" }: ShapeProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 16"
      fill="none"
      className={className}
    >
      <path
        d="M2 8c5-8 10-8 15 0s10 8 15 0 10-8 15 0 10 8 15 0"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Zigzag({ className, color = "#FFD23F" }: ShapeProps) {
  return (
    <svg aria-hidden viewBox="0 0 64 16" fill="none" className={className}>
      <polyline
        points="2,14 10,2 18,14 26,2 34,14 42,2 50,14 58,2"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Cross({ className, color = "#3DDAD7" }: ShapeProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 3v18M3 12h18"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Donut({ className, color = "#FF8552" }: ShapeProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="8" stroke={color} strokeWidth="5" />
    </svg>
  );
}

export function Triangle({ className, color = "#9B5DE5" }: ShapeProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M12 4 21 20H3L12 4Z"
        stroke={color}
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className, color = "#F7EFE0" }: ShapeProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className}>
      <path
        d="M12 2c1 5 2 7 3 8s3 2 7 2c-4 0-6 1-7 2s-2 3-3 8c-1-5-2-7-3-8s-3-2-7-2c4 0 6-1 7-2s2-3 3-8Z"
        fill={color}
      />
    </svg>
  );
}

export function DotGrid({ className, color = "#F7EFE0" }: ShapeProps) {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className={className}>
      {[0, 1, 2, 3].map((row) =>
        [0, 1, 2, 3].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={5 + col * 10}
            cy={5 + row * 10}
            r="2"
            fill={color}
          />
        ))
      )}
    </svg>
  );
}
