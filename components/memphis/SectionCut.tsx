"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const shapes = {
  step: {
    backgroundColor: "currentColor",
    clipPath: "polygon(0 0, 100% 0, 100% 35%, 55% 35%, 55% 100%, 0 100%)",
  },
  diagonal: {
    backgroundColor: "currentColor",
    clipPath: "polygon(0 0, 100% 0, 100% 15%, 0 100%)",
  },
  // Franja recta de 8px y, debajo, semicírculos de 28px de radio.
  circles: {
    backgroundImage:
      "linear-gradient(currentColor, currentColor), radial-gradient(circle at 50% 0, currentColor 28px, transparent 28.5px)",
    backgroundSize: "100% 8px, 56px 28px",
    backgroundPosition: "0 0, 0 8px",
    backgroundRepeat: "no-repeat, repeat-x",
  },
};

/**
 * Corte decorativo en el borde superior de una sección, con el color de la
 * anterior (`className="text-*"`). Sube 2px sobre ella para que no asome una línea.
 */
export function SectionCut({
  shape,
  className,
}: {
  shape: keyof typeof shapes;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Arranca en 0, igual que el HTML del servidor.
  const x = useTransform(scrollYProgress, [0, 1], [0, 64]);

  return (
    <div
      ref={ref}
      aria-hidden
      data-cut={shape}
      className={`pointer-events-none absolute inset-x-0 -top-0.5 z-0 h-10 overflow-hidden sm:h-14 ${className}`}
    >
      <motion.div
        className="absolute -left-20 -right-20 inset-y-0"
        style={{ ...shapes[shape], x: reduce ? 0 : x }}
      />
    </div>
  );
}
