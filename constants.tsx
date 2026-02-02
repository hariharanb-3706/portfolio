
import { Project, SkillCategory, EducationItem, ExperienceItem } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Insync',
    category: 'General',
    status: 'Active',
    description: 'INSYNC bridges the gap between students, teachers, and parents by providing a unified platform to practice, learn, and communicate seamlessly using Text↔Speech, Gesture↔Text/Speech, and live translation.',
    image: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=800&q=80',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide React', 'Web Speech API', 'Socket.io', 'i18next'],
    links: { demo: '#', github: '#' }
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Frontend Mastery',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 }
    ]
  },
  {
    title: 'Backend & Cloud',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'AWS Services', level: 75 }
    ]
  },
  {
    title: 'Design & Tools',
    skills: [
      { name: 'Canva', level: 88 },
      { name: 'WindSurf', level: 80 },
      { name: 'Git / GitHub', level: 95 }
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'St.Joseph Hr Sec School',
    degree: 'HSE',
    period: '2022 - 2024',
    description: 'Completed Higher Secondary Education with a focus on science and mathematics.'
  },
  {
    institution: 'Sri Manakula Vinayagar Engineering College',
    degree: 'Computer and Communication Engineering',
    period: '2024 - 2028',
    description: 'Focusing on the intersection of computer science and modern communication systems.'
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Technosprint Info Solution 2026 – Present',
    role: 'Service Delivery Manager (SDM)',
    period: '',
    description: 'Driving efficient service delivery, client satisfaction, and operational excellence across IT support and project engagements.',
    highlights: [
      'Managing end-to-end service delivery while ensuring adherence to SLAs and KPIs.',
      'Acting as the primary point of contact for clients, handling escalations and service improvements.',
      'Coordinating cross-functional teams to deliver projects on time and within scope.',
      'Monitoring service performance metrics and driving continuous improvement initiatives.',
      'Overseeing resource allocation, reporting, and service documentation.'
    ]
  },
  {
    company: 'Entry-Level / Beginner 2024 – Present',
    role: 'Full Stack Developer',
    period: '',
    description: 'Developing and maintaining full-stack web applications while building a strong foundation in both frontend and backend technologies.',
    highlights: [
      'Built responsive user interfaces using HTML, CSS, JavaScript, and basic frameworks.',
      'Developed simple backend APIs and server-side logic using Node.js / Java / PHP.',
      'Integrated frontend with backend and databases for CRUD operations.',
      'Worked with Git and GitHub for version control and collaborative development.',
      'Learned debugging, testing, and deployment basics for web applications.'
    ]
  }
];
