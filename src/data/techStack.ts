export interface TechItem {
  name: string;
  icon: string;
}

export interface TechCategory {
  title: string;
  items: TechItem[];
}

export const techStack: TechCategory[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: 'SiReact' },
      { name: 'Vue 3', icon: 'SiVuedotjs' },
      { name: 'Quasar', icon: 'SiQuasar' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss' },
      { name: 'Bootstrap', icon: 'SiBootstrap' },
      { name: 'SCSS', icon: 'SiSass' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: 'SiNodedotjs' },
      { name: 'NestJS', icon: 'SiNestjs' },
      { name: 'Laravel', icon: 'SiLaravel' },
      { name: 'Django', icon: 'SiDjango' },
      { name: 'REST APIs', icon: 'SiOpenapiinitiative' },
    ],
  },
  {
    title: 'Databases & Services',
    items: [
      { name: 'PostgreSQL', icon: 'SiPostgresql' },
      { name: 'MySQL', icon: 'SiMysql' },
      { name: 'MongoDB', icon: 'SiMongodb' },
      { name: 'Supabase', icon: 'SiSupabase' },
    ],
  },
];
