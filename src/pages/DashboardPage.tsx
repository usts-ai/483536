import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { HeroSection } from '../components/HeroSection';
import { SectionNav } from '../components/SectionNav';
import { StatCard } from '../components/StatCard';
import { PriceChart } from '../components/PriceChart';
import { BotPanel } from '../components/BotPanel';
import { ChainGrid } from '../components/ChainGrid';
import { LiveSignals } from '../components/LiveSignals';
import { AnalyticsPanel } from '../components/AnalyticsPanel';
import { stats, SectionId } from '../data/mockData';

const sectionVariants = {
  initial: { opacity: 0, y: 24, filter: 'blur(8px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -16, filter: 'blur(4px)' },
};

export function DashboardPage() {
  const [activeSection, setActiveSection] = useState<SectionId>('overview');

  return (
    <motion.div
      className="min-h-screen bg-[#0a0f1c] text-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <Header activeSection={activeSection} onSectionChange={setActiveSection} />
      <SectionNav active={activeSection} onChange={setActiveSection} />

      <main className="relative mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <HeroSection />

        <motion.div
          className="mb-6 flex flex-wrap gap-2 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {(['overview', 'bots', 'chains', 'analytics'] as SectionId[]).map((id) => (
            <motion.button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                activeSection === id
                  ? 'bg-gradient-to-r from-[#00C9FF] to-[#7B1FA2] text-white'
                  : 'border border-white/10 text-white/60'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {id === 'overview'
                ? 'Vue'
                : id === 'bots'
                  ? 'Robots'
                  : id === 'chains'
                    ? 'Chaines'
                    : 'Analyses'}
            </motion.button>
          ))}
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            variants={sectionVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6"
          >
            {activeSection === 'overview' && (
              <>
                <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
                  {stats.map((s, i) => (
                    <StatCard key={s.label} {...s} delay={i * 0.08} />
                  ))}
                </div>
                <motion.div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
                  <div className="lg:col-span-2">
                    <PriceChart />
                  </div>
                  <LiveSignals />
                </motion.div>
                <BotPanel />
              </>
            )}

            {activeSection === 'bots' && (
              <div className="grid gap-6 lg:grid-cols-2">
                <BotPanel />
                <LiveSignals />
                <div className="lg:col-span-2">
                  <AnalyticsPanel />
                </div>
              </div>
            )}

            {activeSection === 'chains' && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mb-2"
                >
                  <h2 className="text-2xl font-bold text-white">Integration multi-chaines</h2>
                  <p className="text-white/50">
                    Donnees et contrats intelligents synchronises en temps reel
                  </p>
                </motion.div>
                <ChainGrid />
                <div className="grid gap-4 lg:grid-cols-2">
                  <PriceChart />
                  <LiveSignals />
                </div>
              </>
            )}

            {activeSection === 'analytics' && (
              <>
                <AnalyticsPanel />
                <div className="grid gap-4 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <PriceChart />
                  </div>
                  <LiveSignals />
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </motion.div>
  );
}
