import { Activity, Announcement, ProgressStat, VocabularyTerm } from './types';
import { Microscope, BookOpen, BrainCircuit, GraduationCap } from 'lucide-react';

export const DEMO_TEACHER = {
  email: 'teacher.demo@linguabridge.edu',
  password: 'TeachBio2026',
  name: 'Professor Alex',
};

export const DEMO_STUDENT = {
  email: 'student.demo@linguabridge.edu',
  password: 'LearnBio2026',
  name: 'Sarah Jenkins',
};

export const STUDENT_STATS: ProgressStat[] = [
  { label: 'Overall Completion', value: 68, suffix: '%', color: '#137fec', icon: 'pie_chart' },
  { label: 'Weekly Streak', value: 5, suffix: ' Days', color: '#f59e0b', icon: 'local_fire_department' },
  { label: 'Next Achievement', value: 80, suffix: '', color: '#10b981', icon: 'emoji_events' },
];

export const RECENT_ACTIVITIES: Activity[] = [
  { id: '1', title: 'Cellular Respiration Quiz', type: 'quiz', status: 'completed', score: 95, maxScore: 100, xp: 50 },
  { id: '2', title: 'DNA Structure Reading', type: 'reading', status: 'completed', xp: 20 },
  { id: '3', title: 'Unit 3 Review: Genetics', type: 'quiz', status: 'pending', xp: 100 },
  { id: '4', title: 'Photosynthesis Lab Report', type: 'assignment', status: 'in-progress', dueDate: 'Tomorrow', xp: 150 },
];

export const VOCABULARY_LIST: VocabularyTerm[] = [
  { id: '1', term: 'Mitochondrion', definition: 'An organelle found in large numbers in most cells, in which the biochemical processes of respiration and energy production occur.', example: 'The mitochondrion is often called the powerhouse of the cell.', mastered: false },
  { id: '2', term: 'Photosynthesis', definition: 'The process by which green plants and some other organisms use sunlight to synthesize foods from carbon dioxide and water.', example: 'Photosynthesis in plants generally involves the green pigment chlorophyll.', mastered: true },
  { id: '3', term: 'Osmosis', definition: 'A process by which molecules of a solvent tend to pass through a semipermeable membrane from a less concentrated solution into a more concentrated one.', example: 'Root hairs take up water from the soil by osmosis.', mastered: true },
  { id: '4', term: 'Mitosis', definition: 'A type of cell division that results in two daughter cells each having the same number and kind of chromosomes as the parent nucleus.', example: 'Mitosis is essential for growth and repair.', mastered: false },
];

export const TEACHER_ANNOUNCEMENTS: Announcement[] = [
  { id: '1', title: 'Mid-term Examination Schedule Released', content: 'The biology mid-term schedule for the fall semester has been finalized. Please review the dates with your students. Key topics include Cell Biology and Genetics.', date: 'Oct 23, 10:00 AM', author: 'Admin', type: 'exam' },
  { id: '2', title: 'New Lab Equipment Arrived', content: 'The new electron microscopes are set up in Lab 3. Training sessions start next Monday.', date: 'Oct 22, 2:30 PM', author: 'Dept Head', type: 'general' },
];
