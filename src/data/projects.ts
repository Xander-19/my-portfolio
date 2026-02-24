export interface Project {
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  live?: string;
  image?: string;
}

export const projects: Project[] = [
  {
    title: 'QR-Based Access Control System',
    description:
      'A mobile and web application for secure facility access using encrypted QR codes and guard-side authentication.',
    longDescription:
      'Built a comprehensive access control system featuring QR code encryption for visitor passes, real-time guard authentication dashboards, and a mobile scanning interface. The system handles visitor registration, QR generation with expiry, and audit logging.',
    tech: ['React', 'Node.js', 'QR Encryption', 'Mobile', 'REST API'],
    github: '#',
    live: '#',
  },
  {
    title: 'Payroll System',
    description:
      'A full-featured payroll management application with dynamic tabbed interfaces and comprehensive employee modules.',
    longDescription:
      'Developed a payroll management system featuring dynamic tab navigation, employee CRUD modules, salary computation, deduction tracking, and report generation. Built with Vue 3 and Quasar Framework for a polished desktop-class UI.',
    tech: ['Vue 3', 'Quasar Framework', 'JavaScript', 'REST API'],
    github: '#',
  },
  {
    title: 'Climate Quest',
    description:
      'A dynamic content website promoting climate awareness through interactive educational content and resources.',
    longDescription:
      'Created an engaging Django-powered website focused on climate education. Features dynamic content management, interactive data visualizations, and resource libraries to raise awareness about climate change.',
    tech: ['Django', 'Python', 'HTML/CSS', 'JavaScript'],
    github: '#',
    live: '#',
  },
];
