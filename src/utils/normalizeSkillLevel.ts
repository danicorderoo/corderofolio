export function normalizeSkillLevel(level: number) {
  if (level >= 90) return "Expert";
  if (level >= 75) return "Advanced";
  if (level >= 60) return "Intermediate";
  if (level >= 40) return "Basic";
  return "Beginner";
}
