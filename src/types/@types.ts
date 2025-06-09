export interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  level: number;
  years?: number;
  keywords?: string[];
}
