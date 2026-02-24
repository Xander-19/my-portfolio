import { motion } from 'framer-motion';
import {
  SiReact,
  SiVuedotjs,
  SiQuasar,
  SiTailwindcss,
  SiBootstrap,
  SiSass,
  SiNodedotjs,
  SiNestjs,
  SiLaravel,
  SiDjango,
  SiOpenapiinitiative,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSupabase,
} from 'react-icons/si';
import { techStack } from '../data/techStack';
import SectionHeading from './SectionHeading';
import type { IconType } from 'react-icons';

const iconMap: Record<string, IconType> = {
  SiReact,
  SiVuedotjs,
  SiQuasar,
  SiTailwindcss,
  SiBootstrap,
  SiSass,
  SiNodedotjs,
  SiNestjs,
  SiLaravel,
  SiDjango,
  SiOpenapiinitiative,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSupabase,
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function TechStack() {
  return (
    <section id="techstack" className="py-20 bg-light dark:bg-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Tech Stack"
          subtitle="Technologies I work with day to day"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {techStack.map((category) => (
            <motion.div
              key={category.title}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-5 text-center">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {category.items.map((item) => {
                  const Icon = iconMap[item.icon];
                  return (
                    <motion.div
                      key={item.name}
                      variants={itemVariants}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-lighter transition-colors"
                    >
                      {Icon && (
                        <Icon className="w-5 h-5 text-accent flex-shrink-0" />
                      )}
                      <span className="text-sm text-gray-700 dark:text-gray-300">
                        {item.name}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
