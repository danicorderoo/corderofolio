import {
  Squiggle,
  Zigzag,
  Cross,
  Donut,
  Triangle,
  Sparkle,
  DotGrid,
} from "./Shapes";

type Variant = "hero" | "left" | "right" | "center" | "footer";

/**
 * Capa de confetti geométrico por sección. Sustituye a los antiguos
 * glow-blobs: shapes absolutos, algunos animados, 2-3 ocultos en móvil.
 */
export function Confetti({ variant }: { variant: Variant }) {
  return (
    <div
      aria-hidden
      // Sin anclaje de scroll: si el navegador se ancla a un adorno animado,
      // no conserva la posición al redimensionar.
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden [overflow-anchor:none]"
    >
      {variant === "hero" && (
        <>
          <Squiggle className="absolute left-[4%] top-24 h-6 w-24 -rotate-12 animate-wiggle" color="#FF4FA3" />
          <Donut className="absolute right-[8%] top-20 h-12 w-12 animate-float opacity-80" color="#FFD23F" />
          <Cross className="absolute left-[12%] bottom-24 h-8 w-8 rotate-12 animate-spin-slow opacity-70" color="#3DDAD7" />
          <Triangle className="hidden sm:block absolute right-[30%] bottom-16 h-10 w-10 -rotate-6 opacity-70" color="#9B5DE5" />
          <DotGrid className="hidden sm:block absolute left-[40%] top-16 h-16 w-16 opacity-30" />
          <Zigzag className="hidden lg:block absolute right-[4%] bottom-40 h-5 w-20 rotate-6" color="#FF8552" />
        </>
      )}

      {variant === "left" && (
        <>
          <Zigzag className="absolute left-[3%] top-32 h-5 w-20 -rotate-6" color="#3DDAD7" />
          <Donut className="absolute left-[6%] bottom-1/3 h-10 w-10 animate-float opacity-70" color="#FF4FA3" />
          <Sparkle className="hidden sm:block absolute left-[14%] top-2/3 h-6 w-6 animate-wiggle" color="#FFD23F" />
          <Cross className="hidden sm:block absolute right-[5%] top-20 h-7 w-7 rotate-45 opacity-60" color="#9B5DE5" />
        </>
      )}

      {variant === "right" && (
        <>
          <Squiggle className="absolute right-[4%] top-28 h-5 w-20 rotate-6 animate-wiggle" color="#FF8552" />
          <Triangle className="absolute right-[8%] bottom-24 h-9 w-9 rotate-12 opacity-70" color="#3DDAD7" />
          <Donut className="hidden sm:block absolute left-[5%] bottom-1/4 h-10 w-10 animate-float opacity-60" color="#9B5DE5" />
          <DotGrid className="hidden sm:block absolute left-[10%] top-24 h-14 w-14 opacity-25" />
        </>
      )}

      {variant === "center" && (
        <>
          <Cross className="absolute left-[6%] top-24 h-7 w-7 rotate-12 animate-spin-slow opacity-70" color="#FF4FA3" />
          <Sparkle className="absolute right-[7%] top-36 h-7 w-7 animate-wiggle" color="#FFD23F" />
          <Zigzag className="hidden sm:block absolute left-[10%] bottom-28 h-5 w-20 rotate-3" color="#9B5DE5" />
          <Donut className="hidden sm:block absolute right-[12%] bottom-20 h-10 w-10 animate-float opacity-70" color="#3DDAD7" />
        </>
      )}

      {variant === "footer" && (
        <>
          <Squiggle className="absolute left-[8%] top-10 h-5 w-20 -rotate-6 opacity-30" color="#FF4FA3" />
          <Triangle className="hidden sm:block absolute right-[10%] top-16 h-8 w-8 rotate-12 opacity-30" color="#3DDAD7" />
          <Sparkle className="hidden sm:block absolute right-[25%] top-8 h-5 w-5 opacity-30" color="#FFD23F" />
        </>
      )}
    </div>
  );
}
