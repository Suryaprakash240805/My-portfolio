export interface StatItem {
  id: string;
  value: string;
  label: string;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  duration: string;
  grade: string;
  achievements: string[];
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  category: 'languages' | 'core-cs' | 'ai-ml-core' | 'tools-frameworks';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: 'core' | 'ai' | 'deep-learning' | 'llms' | 'cloud' | 'web';
  technologies: string[];
  imageUrl: string;
  githubUrl: string;
  demoUrl?: string;
  achievements: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
  achievements: string[];
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  verificationUrl: string;
  credentialId: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organizer: string;
  year: string;
  description: string;
  metric?: string; // e.g. "1st / 500+ teams"
}
