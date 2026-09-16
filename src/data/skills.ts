export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon?: string;
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Mobile Development',
    icon: '📱',
    skills: [
      { name: 'Flutter' },
      { name: 'Dart' },
    ],
  },
  {
    title: 'Backend & Services',
    icon: '⚡',
    skills: [
      { name: 'Firebase' },
      { name: 'Supabase' },
      { name: 'REST APIs' },
      { name: 'Flask' },
    ],
  },
  {
    title: 'State Management',
    icon: '🔄',
    skills: [
      { name: 'Provider' },
      { name: 'BLoC' },
      { name: 'Riverpod' },
    ],
  },
  {
    title: 'Tools & Languages',
    icon: '🛠️',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Android Studio' },
      { name: 'VS Code' },
      { name: 'Python' },
      { name: 'HTML' },
      { name: 'CSS' },
      { name: 'JavaScript' },
    ],
  },
];

export const techBadges = ['Flutter', 'Dart', 'Firebase', 'REST API', 'BLoC', 'Git'];
