import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navSections, SectionId } from '../data/mockData';

type HeaderProps = {
  activeSection: SectionId;
  onSectionChange: (id: SectionId) => void;
};

const menuItems = [
  { label: 'Produits', links: ['Trading spot', 'Robots IA', 'Backtesting'] },
  { label: 'Ressources', links: ['Documentation', 'API', 'Communaute'] },
];

export function Header({ activeSection, onSectionChange }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#0a0f1c]/80 backdrop-blur-2xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <motion.div
          className="flex items-center gap-2"
          whileHover={{ scale: 1.03 }}
        >
          <motion.div
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#7B1FA2] text-sm font-black text-white"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            T
          </motion.div>
          <span className="text-xl font-bold tracking-tight text-white">
            Tirixa
          </span>
        </motion.div>

        <nav className="hidden items-center gap-1 lg:flex">
          {menuItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => setOpenDropdown(item.label)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <motion.button
                className="rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.06)' }}
              >
                {item.label}
              </motion.button>
              <AnimatePresence>
                {openDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 top-full mt-1 min-w-[180px] overflow-hidden rounded-xl border border-white/10 bg-[#121a2e] py-2 shadow-2xl"
                  >
                    {item.links.map((link, i) => (
                      <motion.span
                        key={link}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="block cursor-pointer px-4 py-2 text-sm text-white/70 transition-colors hover:bg-white/5 hover:text-[#40E0D0]"
                      >
                        {link}
                      </motion.span>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-xl border border-white/20 px-4 py-2 text-sm font-medium text-white"
          >
            Connexion
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 24px rgba(0,201,255,0.4)' }}
            whileTap={{ scale: 0.98 }}
            className="rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#7B1FA2] px-4 py-2 text-sm font-semibold text-white"
          >
            Demarrer
          </motion.button>
        </div>

        <motion.button
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/10 lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
          whileTap={{ scale: 0.95 }}
        >
          <motion.span
            className="h-0.5 w-5 bg-white"
            animate={mobileOpen ? { rotate: 45, y: 4 } : { rotate: 0, y: 0 }}
          />
          <motion.span
            className="h-0.5 w-5 bg-white"
            animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
          />
          <motion.span
            className="h-0.5 w-5 bg-white"
            animate={mobileOpen ? { rotate: -45, y: -4 } : { rotate: 0, y: 0 }}
          />
        </motion.button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0a0f1c] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {navSections.map((sec) => (
                <motion.button
                  key={sec.id}
                  onClick={() => {
                    onSectionChange(sec.id);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                    activeSection === sec.id
                      ? 'bg-[#007BFF]/20 text-[#40E0D0]'
                      : 'text-white/80'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  {sec.label}
                </motion.button>
              ))}
              <motion.button
                className="mt-2 rounded-xl bg-gradient-to-r from-[#00C9FF] to-[#7B1FA2] py-3 text-sm font-semibold text-white"
                whileTap={{ scale: 0.98 }}
              >
                Demarrer gratuitement
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
