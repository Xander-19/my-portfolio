import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin, FiDownload } from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const contactLinks = [
  {
    label: 'Email',
    href: 'mailto:madrigalalex2001@gmail.com',
    icon: FiMail,
    text: 'madrigalalex2001@gmail.com',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Xander-19',
    icon: FiGithub,
    text: 'github.com/Xander-19',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/alexmadrigaljr/',
    icon: FiLinkedin,
    text: 'linkedin.com/in/alexmadrigaljr',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-light dark:bg-dark">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a project in mind or want to connect? Reach out!"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: '-80px' }}
          className="space-y-5"
        >
          {contactLinks.map((link) => (
            <motion.a
              key={link.label}
              variants={itemVariants}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-white dark:bg-dark-card rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 dark:bg-navy/30 text-accent">
                <link.icon size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider">
                  {link.label}
                </p>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-200">
                  {link.text}
                </p>
              </div>
            </motion.a>
          ))}

          <motion.div variants={itemVariants} className="pt-4 text-center">
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 px-8 py-3 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition-colors"
            >
              <FiDownload size={18} />
              Download Resume
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
