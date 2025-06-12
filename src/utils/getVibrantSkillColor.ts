export function getVibrantSkillColor(level: number): string {
  // Estilos base para todos los niveles
  const baseStyles = "border font-medium rounded-full backdrop-blur-sm";

  if (level >= 90)
    return `${baseStyles} text-emerald-300 border-emerald-500/20
            [text-shadow:_0_0_6px_rgba(110,231,183,0.7)]
            hover:border-emerald-500/30`;

  if (level >= 75)
    return `${baseStyles} text-blue-400 border-blue-500/15
            [text-shadow:_0_0_5px_rgba(96,165,250,0.6)]
            hover:border-blue-500/25`;

  if (level >= 60)
    return `${baseStyles} text-amber-500 border-amber-500/10
            [text-shadow:_0_0_4px_rgba(245,158,11,0.5)]
            hover:border-amber-500/20`;

  return `${baseStyles} text-gray-400 border-gray-500/10
          [text-shadow:_0_0_3px_rgba(156,163,175,0.4)]`;
}
