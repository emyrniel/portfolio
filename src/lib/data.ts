// All portfolio content lives here, so text can be updated without touching layout code.
import type { LucideIcon } from 'lucide-react';
import {
  ShieldCheck, Shuffle, Users, MessageCircle, Lightbulb, Clock, Rocket, BookOpen,
  School, Building2, GraduationCap, Landmark, Award, Cpu, Bot, Recycle, Star,
} from 'lucide-react';

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;

export const profile = {
  fullName: 'Emirul Daniel Bin IbrahimJee',
  nickname: 'Dani',
  role: 'Software Development Student',
  status: 'Undergraduate Bachelor Degree student at UTeM (3rd year)',
  intro:
    'Pursuing myself, searching for every opportunity to upgrade myself. I am always in a learning phase, even after I have achieved what I seek. Everyone has their own starting point and story, and this is my story.',
  email: 'emyrniel@gmail.com',
  phone: '+601153552254',
  phoneDisplay: '+60 11-5355 2254',
  github: 'EmiDan',
  githubUrl: 'https://github.com/emyrniel',
  linkedin: 'Emirul Daniel',
  // Replace with your exact LinkedIn profile URL (e.g. https://www.linkedin.com/in/your-handle)
  linkedinUrl: 'https://www.linkedin.com/search/results/people/?keywords=Emirul%20Daniel',
  location: 'Melaka, Malaysia',
};

export const skills = ['Python', 'Linux', 'MySQL', 'GitHub', 'Docker', 'Java', 'Kotlin', 'C++', 'Roblox Studio'];

export const whatIDo = [
  { name: 'Software Development', desc: 'Building programs in Python, Java and C++ with clean structure, from coursework assignments to personal tools.' },
  { name: 'Game Development', desc: 'Designing and scripting a multiplayer racing game in Roblox Studio that connects players from around the world.' },
  { name: 'Mobile Apps', desc: 'Creating Android apps with Kotlin and Java, with attention to layout, usability and the people who will use them.' },
  { name: 'Databases', desc: 'Modelling and querying data with MySQL so applications stay organised, fast and reliable.' },
  { name: 'Dev Tools & Linux', desc: 'Working comfortably on Linux, versioning with Git and GitHub, and packaging projects with Docker.' },
];

export type Project = {
  no: string;
  title: string;
  category: string;
  type: string;
  date: string;
  status: string;
  tools: string[];
  description: string;
  objective: string;
  images: string[];
  planned?: boolean;
};

export const projects: Project[] = [
  {
    no: '01',
    title: 'Racing Testing',
    category: 'Roblox Game',
    type: 'Individual',
    date: '2025 - now',
    status: 'In progress',
    tools: ['Roblox Studio', 'Luau scripting'],
    description: 'A racing game on Roblox connecting players from the whole world. It has a racing garage hub with numbered bays, car spawn points and a snowy race track with checkpoints.',
    objective: 'To build a game that can generate income while sharpening my game design and scripting skills.',
    images: [asset('projects/racing-2.webp'), asset('projects/racing-3.webp'), asset('projects/racing-1.webp')],
  },
  {
    no: '02',
    title: 'Personal Portfolio',
    category: 'Web · HCI',
    type: 'Individual (coursework)',
    date: '2026',
    status: 'Completed',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'WebGL'],
    description: 'This website. A multi-page portfolio with an interactive living portrait, scroll animations and a family-friendly red and white design.',
    objective: 'To apply HCI principles: information organisation, user-interface design and design principles.',
    images: [asset('face/rest.png'), asset('projects/racing-1.webp'), asset('projects/portrait-original.webp')],
  },
  {
    no: '03',
    title: 'Business Website',
    category: 'Web · Planned',
    type: 'Individual',
    date: 'Future',
    status: 'Planned',
    tools: ['To be decided'],
    description: 'A business website planned for the future to support my game and services.',
    objective: 'To grow my projects into a real business with an online presence.',
    images: [],
    planned: true,
  },
];

export type School = { name: string; level: string; qualification: string; years: string; icon: LucideIcon; note?: string };

export const schools: School[] = [
  { name: 'SK Gangsa', level: 'Primary School', qualification: 'Primary education', years: 'Primary', icon: School },
  { name: 'SMK Durian Tunggal', level: 'Secondary School', qualification: 'SPM', years: '2021', icon: Building2 },
  { name: 'Kolej Matrikulasi Melaka', level: 'College', qualification: 'Matriculation', years: '2021 - 2023', icon: Landmark },
  {
    name: 'Universiti Teknikal Malaysia Melaka (UTeM)',
    level: 'University',
    qualification: 'Bachelor of Computer Science (Software Development) with Honours',
    years: '2024 - now',
    icon: GraduationCap,
    note: 'Currently in 3rd year',
  },
];

export const achievements: { title: string; year: string; icon: LucideIcon }[] = [
  { title: "Taekwon-Do 7th Grade Kup", year: '2012', icon: Award },
  { title: 'Basic Arduino Course', year: '2018', icon: Cpu },
  { title: 'Robotic Mindstorm Competition', year: '2018', icon: Bot },
  { title: 'E-Waste Electrical & Electronic Collection Competition', year: '2020', icon: Recycle },
  { title: "Dean's List (Sem II, 2025/2026)", year: '2026', icon: Star },
];

export const qualities: { name: string; desc: string; icon: LucideIcon }[] = [
  { name: 'Responsible', desc: 'Able to complete assigned tasks and manage responsibilities.', icon: ShieldCheck },
  { name: 'Adaptable', desc: 'Willing to learn new skills and adjust to different situations.', icon: Shuffle },
  { name: 'Teamwork', desc: 'Able to cooperate and contribute to group projects.', icon: Users },
  { name: 'Communication', desc: 'Able to communicate with customers and team members.', icon: MessageCircle },
  { name: 'Problem-solving', desc: 'Interested in identifying problems and finding effective solutions.', icon: Lightbulb },
  { name: 'Time management', desc: 'Able to organise tasks and prioritise deadlines.', icon: Clock },
  { name: 'Self-motivated', desc: 'Willing to improve personal knowledge and skills independently.', icon: Rocket },
  { name: 'Willingness to learn', desc: 'Open to feedback, new experiences and continuous improvement.', icon: BookOpen },
];

export const pages = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academic', label: 'Academic' },
  { to: '/projects', label: 'Projects' },
  { to: '/qualities', label: 'Qualities' },
  { to: '/contact', label: 'Contact' },
];
