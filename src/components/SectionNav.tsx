import { motion } from 'framer-motion';
import { navSections, SectionId } from '../data/mockData';

type SectionNavProps = {
  active: SectionId;
  onChange: (id: SectionId) => void;
};

export function SectionNav({ active, onChange }: SectionNavProps) {
  return (
    <motion.nav
      className="sticky top-[57px] z-40 hidden border-b border-white/10 bg-[#0a0f1c]/90 backdrop-blur-xl lg:block"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="mx-auto flex max-w-7xl gap-1 px-4 py-2 sm:px-6 lg:px-8">
        {navSections.map((sec) => (
          <motion.button
            key={sec.id}
            onClick={() => onChange(sec.id)}
            className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              active === sec.id ? 'text-white' : 'text-white/50 hover:text-white/80'
            }`}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {active === sec.id && (
              <motion.span
                layoutId="section-pill"
                className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#007BFF]/30 to-[#7B1FA2]/30"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{sec.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.nav>
  );
}
