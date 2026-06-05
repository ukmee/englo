export type UserRole = 'student' | 'teacher' | null;

export interface User {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface VocabularyTerm {
  id: string;
  term: string;
  definition: string;
  example: string;
  mastered: boolean;
}

export interface Activity {
  id: string;
  title: string;
  type: 'quiz' | 'reading' | 'vocabulary' | 'assignment';
  status: 'completed' | 'pending' | 'in-progress';
  score?: number;
  maxScore?: number;
  dueDate?: string;
  xp: number;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  author: string;
  type: 'general' | 'exam' | 'lesson';
}

export interface ProgressStat {
  label: string;
  value: number;
  suffix?: string;
  color: string;
  icon: string;
}
