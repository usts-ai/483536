import { motion } from 'framer-motion';

const links = {
  plateforme: ['Tableau de bord', 'Robots IA', 'Multi-chaines', 'Backtesting'],
  legal: ['Mentions legales', 'CGU', 'Confidentialite', 'Cookies'],
  social: ['Twitter', 'Discord', 'Telegram', 'LinkedIn'],
};

export function Footer() {
  return (
    <footer className="relative mt-16 overflow-hidden border-t border-white/10 bg-[#060a14]">
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 100%, #7B1FA244, transparent)',
        }}
        animate={{ opacity: [0.2, 0.35, 0.2] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <motion.div
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <motion.div
              className="mb-4 flex items-center gap-2"
              whileHover={{ x: 4 }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#7B1FA2] font-bold text-white">
                T
              </div>
              <span className="text-xl font-bold text-white">Tirixa</span>
            </motion.div>
            <p className="text-sm leading-relaxed text-white/50">
              Trading crypto institutionnel, accessible a tous. Robots, analyses ML et
              integration multi-chaines en un seul tableau de bord.
            </p>
          </div>

          {Object.entries(links).map(([title, items], colIndex) => (
            <div key={title}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#40E0D0]">
                {title === 'plateforme'
                  ? 'Plateforme'
                  : title === 'legal'
                    ? 'Legal'
                    : 'Reseaux'}
              </h4>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <motion.li key={item}>
                    <motion.span
                      className="inline-block cursor-pointer text-sm text-white/60 transition-colors hover:text-white"
                      whileHover={{ x: 6, color: '#40E0D0' }}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: colIndex * 0.1 + i * 0.05 }}
                    >
                      {item}
                    </motion.span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-xs text-white/40">
            2026 Tirixa. Demo visuelle - donnees fictives.
          </p>
          <div className="flex gap-4">
            {['X', 'D', 'T', 'in'].map((icon) => (
              <motion.span
                key={icon}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-xs font-bold text-white/70"
                whileHover={{
                  scale: 1.15,
                  borderColor: '#40E0D0',
                  color: '#40E0D0',
                  boxShadow: '0 0 20px rgba(64,224,208,0.3)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                {icon}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </footer>
  );
}
