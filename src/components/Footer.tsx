import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

const socialLinks = [
  { href: 'https://github.com/alexandermadrigal', icon: FiGithub, label: 'GitHub' },
  { href: 'https://linkedin.com/in/alexandermadrigal', icon: FiLinkedin, label: 'LinkedIn' },
  { href: 'mailto:alexander.madrigal@example.com', icon: FiMail, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="py-8 bg-white dark:bg-dark-lighter border-t border-gray-100 dark:border-gray-800">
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
    </footer>
  );
}
