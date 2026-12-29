export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: 'flutter' | 'web' | 'ai';
  github?: string;
  demo?: string;
  featured?: boolean;
  badge?: string;
  features?: string[];
}

export const projects: Project[] = [
  {
    id: 'finora',
    title: 'Finora',
    description:
      'A personal finance app for tracking income and expenses, setting a monthly budget per category, and reading your spending in charts. Firebase Auth for accounts, everything else stored on the device.',
    tags: ['Flutter', 'Dart', 'Firebase', 'BLoC', 'SQLite'],
    category: 'flutter',
    features: [
      'Seven feature modules',
      'Firebase Auth',
      'SQLite local store',
      'Pie and bar charts',
      'Theme and currency settings',
    ],
    github: 'https://github.com/MARO-13-dot/Personal-Finance-Manager',
    featured: true,
    badge: 'Main project',
  },
  {
    id: 'german-learning',
    title: 'German Learning App',
    description:
      'A mobile application designed to help users learn German vocabulary through a simple, clean, and interactive interface.',
    tags: ['Flutter', 'Dart'],
    category: 'flutter',
    github: 'https://github.com/MARO-13-dot/learn_german',
  },
  {
    id: 'loan-calculator',
    title: 'Loan Calculator',
    description:
      'A clean financial calculator application that allows users to calculate loan values and monthly payments through an intuitive interface.',
    tags: ['Flutter', 'Dart'],
    category: 'flutter',
    github: 'https://github.com/MARO-13-dot/loan_task',
  },
  {
    id: 'car-dealership',
    title: 'Car Dealership System',
    description:
      'A web-based car dealership system with a Flask backend and frontend interface for displaying cars and handling customer orders.',
    tags: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    category: 'web',
    features: ['Flask Backend', 'REST Endpoints', 'JSON Data', 'Product Management', 'Order Handling'],
    github: 'https://github.com/MARO-13-dot/web_car',
  },
];
