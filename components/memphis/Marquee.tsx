import { Sparkle } from "./Shapes";

type MarqueeProps = {
  items: string[];
  bgClass?: string;
  reverse?: boolean;
  slow?: boolean;
  rotate?: string;
  className?: string;
};

/**
 * Banda de texto en scroll infinito. Dos tracks idénticos trasladando -50%
 * hacen el loop perfecto; con reduced-motion queda congelada y legible.
 */
export function Marquee({
  items,
  bgClass = "bg-accent-pink",
  reverse = false,
  slow = false,
  rotate = "-rotate-1",
  className,
}: MarqueeProps) {
  const track = (ariaHidden: boolean) => (
    <div
      aria-hidden={ariaHidden || undefined}
      className={`marquee-track ${slow ? "!animate-marquee-slow" : ""}`}
      style={reverse ? { animationDirection: "reverse" } : undefined}
    >
      {items.map((item, i) => (
        <span
          key={`${item}-${i}`}
          className="flex items-center gap-6 font-display text-sm uppercase text-ink sm:text-base"
        >
          {item}
          <Sparkle className="h-4 w-4 shrink-0" color="#161016" />
        </span>
      ))}
    </div>
  );

  return (
    <div className={`${rotate} -mx-[1%] w-[102%] ${className ?? ""}`}>
      <div className={`marquee ${bgClass}`}>
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
