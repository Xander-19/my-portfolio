export interface TechItem {
  name: string;
  icon: string;
  rating: number;
}

export interface TechCategory {
  title: string;
  items: TechItem[];
}

export const techStack: TechCategory[] = [
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: 'SiReact', rating: 90 },
      { name: 'Vue 3', icon: 'SiVuedotjs', rating: 85 },
      { name: 'Quasar', icon: 'SiQuasar', rating: 80 },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', rating: 95 },
      { name: 'Bootstrap', icon: 'SiBootstrap', rating: 85 },
      { name: 'SCSS', icon: 'SiSass', rating: 80 },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: 'SiNodedotjs', rating: 85 },
      { name: 'NestJS', icon: 'SiNestjs', rating: 80 },
      { name: 'Laravel', icon: 'SiLaravel', rating: 75 },
      { name: 'Django', icon: 'SiDjango', rating: 70 },
      { name: 'REST APIs', icon: 'SiOpenapiinitiative', rating: 90 },
    ],
  },
  {
    title: 'Databases & Services',
    items: [
      { name: 'PostgreSQL', icon: 'SiPostgresql', rating: 85 },
      { name: 'MySQL', icon: 'SiMysql', rating: 80 },
      { name: 'MongoDB', icon: 'SiMongodb', rating: 75 },
      { name: 'Supabase', icon: 'SiSupabase', rating: 80 },
    ],
  },
];
