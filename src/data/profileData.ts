import resumePdf from '../assets/Resume.pdf';
import { DeveloperProfile } from '../types/project';

export const DEVELOPER_PROFILE: DeveloperProfile = {
  name: 'Vishal Saini',
  initials: 'VS',
  title: 'Frontend Developer / Software Developer',
  experienceShort: '1+ Year Industry Experience',
  experienceDetail: '1 Year 3 Months',
  education: 'B.Tech in Computer Science and Engineering, COER University',
  availability: 'Available for Immediate Joining',
  coreTechnologies: [
    'React.js',
    'Next.js',
    'JavaScript',
    'TypeScript',
    'HTML',
    'CSS',
    'Tailwind CSS',
    'REST APIs',
    'Zustand',
    'TanStack Query',
  ],
  additionalTechnologies: [
    'Node.js',
    'Express.js',
    'Python',
    'FastAPI',
    'PostgreSQL',
    'MongoDB',
    'Docker',
    'Git',
    'CI/CD',
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/vishal-saini-a6667b287/',
    github: 'https://github.com/Vishal-Saini-2001',
    portfolio: 'https://portfolio-rho-three-8kufzcsa63.vercel.app/',
    resume: resumePdf,
    resumeFileName: 'Vishal_Saini_Resume.pdf',
  },
};
