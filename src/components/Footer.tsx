import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const socialLinks = [
  { href: 'https://github.com/Xander-19', icon: FiGithub, label: 'GitHub' },
  { href: 'https://www.linkedin.com/in/alexmadrigaljr/', icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'mailto:madrigalalex2001@gmail.com', icon: FiMail, label: 'Email' },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false }}
      transition={{ duration: 0.5 }}
      className="py-8 bg-white dark:bg-dark-lighter border-t border-gray-100 dark:border-gray-800"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-gray-500 dark:text-gray-500">
          &copy; {new Date().getFullYear()} Alexander Madrigal Jr. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-gray-400 hover:text-accent transition-colors"
            >
              <link.icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </motion.footer>
  );
}
