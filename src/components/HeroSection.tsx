import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <motion.section
      ref={ref}
      style={{ opacity }}
      className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16"
    >
      <motion.div
        className="pointer-events-none absolute -left-32 top-0 h-64 w-64 rounded-full bg-[#007BFF]/30 blur-[100px]"
        style={{ y }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="pointer-events-none absolute -right-20 top-20 h-72 w-72 rounded-full bg-[#7B1FA2]/40 blur-[120px]"
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      <motion.div
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <motion.span
            className="mb-4 inline-block rounded-full border border-[#40E0D0]/30 bg-[#40E0D0]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#40E0D0] sm:text-sm"
            animate={{ boxShadow: ['0 0 0 0 rgba(64,224,208,0.2)', '0 0 0 12px rgba(64,224,208,0)', '0 0 0 0 rgba(64,224,208,0.2)'] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            Trading multi-chaines en temps reel
          </motion.span>

          <h1 className="text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            <motion.span
              className="block"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              Tableau de bord
            </motion.span>
            <motion.span
              className="mt-1 block bg-gradient-to-r from-[#00C9FF] via-[#40E0D0] to-[#92FE9D] bg-clip-text text-transparent"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35 }}
            >
              marche & automatisation
            </motion.span>
          </h1>

          <motion.p
            className="mt-4 max-w-xl text-base text-white/60 sm:mt-6 sm:text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Pilotez Ethereum, BSC, Solana et Base depuis une interface unifiee.
            Robots IA, signaux ML et backtesting pour optimiser chaque strategie.
          </motion.p>
        </motion.div>

        <motion.div
          className="relative mt-8 hidden overflow-hidden rounded-2xl border border-white/10 sm:block lg:mt-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          style={{ y: imageY }}
        >
          <img
            src="https://images.unsplash.com/photo-1621761196291-6aecb0c2d0e0?w=1200&q=80"
            alt="Visualisation trading crypto"
            className="h-48 w-full object-cover opacity-80 lg:h-56"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f1c] via-transparent to-transparent" />
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
