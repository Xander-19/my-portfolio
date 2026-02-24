import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white dark:bg-dark-lighter">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="About Me"
          subtitle="A snapshot of who I am and what I do"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="space-y-5 text-gray-600 dark:text-gray-300 leading-relaxed text-base sm:text-lg"
        >
          <p>
            I&apos;m a Full Stack Developer passionate about building end-to-end web
            applications that solve real-world problems. From intuitive user interfaces
            to reliable backend systems, I enjoy working across the entire stack to
            deliver polished, production-ready software.
          </p>
          <p>
            My frontend toolkit includes <strong className="text-gray-900 dark:text-white">React</strong>,{' '}
            <strong className="text-gray-900 dark:text-white">Vue 3</strong>, and the{' '}
            <strong className="text-gray-900 dark:text-white">Quasar Framework</strong>, styled with{' '}
            <strong className="text-gray-900 dark:text-white">Tailwind CSS</strong>,{' '}
            Bootstrap, and SCSS. On the backend, I work with{' '}
            <strong className="text-gray-900 dark:text-white">Node.js</strong>,{' '}
            <strong className="text-gray-900 dark:text-white">NestJS</strong>,{' '}
            <strong className="text-gray-900 dark:text-white">Laravel</strong>, and{' '}
            <strong className="text-gray-900 dark:text-white">Django</strong>, backed by databases like
            PostgreSQL, MySQL, MongoDB, and Supabase.
          </p>
          <p>
            Whether it&apos;s a QR-based access control system, a payroll management platform,
            or a climate awareness website, I focus on writing clean, maintainable code
            that scales. I thrive on breaking down complex problems and turning them
            into elegant solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
