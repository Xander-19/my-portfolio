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
import type { TechItem } from '../data/techStack';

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

const allItems: TechItem[] = techStack.flatMap((cat) => cat.items);

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' as const, staggerChildren: 0.08, delayChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' as const } },
};

function CarouselCard({ item }: { item: TechItem }) {
  const Icon = iconMap[item.icon];
  return (
    <div className="flex flex-col items-center justify-center gap-2 px-8 py-4 mx-3 rounded-xl bg-white dark:bg-dark-card shadow-sm min-w-[130px]">
      {Icon && <Icon className="w-8 h-8 text-accent" />}
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">
        {item.name}
      </span>
    </div>
  );
}

function RatingBar({ item }: { item: TechItem }) {
  const Icon = iconMap[item.icon];
  return (
    <motion.div variants={itemVariants} className="flex items-center gap-3 p-2">
      {Icon && <Icon className="w-5 h-5 text-accent flex-shrink-0" />}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {item.name}
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {item.rating}%
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 dark:bg-dark-lighter rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-accent rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: `${item.rating}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ margin: '-20px' }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function TechStack() {
  return (
    <section id="techstack" className="py-20 bg-light dark:bg-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <SectionHeading
          title="Tech Stack"
          subtitle="Technologies I work with day to day"
        />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {techStack.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="bg-white dark:bg-dark-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-5 text-center">
                {category.title}
              </h3>
              <div className="flex flex-col gap-3">
                {category.items.map((item) => (
                  <RatingBar key={item.name} item={item} />
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ margin: '-80px' }}
        className="relative overflow-hidden mt-12"
        style={{
          maskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="flex animate-scroll-left w-max hover:[animation-play-state:paused]">
          {[...allItems, ...allItems].map((item, i) => (
            <CarouselCard key={`${item.name}-${i}`} item={item} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
