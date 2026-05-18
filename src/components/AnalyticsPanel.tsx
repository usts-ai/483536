import { motion } from 'framer-motion';

const bars = [
  { label: 'Jan', h: 45 },
  { label: 'Fev', h: 62 },
  { label: 'Mar', h: 58 },
  { label: 'Avr', h: 78 },
  { label: 'Mai', h: 85 },
  { label: 'Juin', h: 72 },
];

const metrics = [
  { name: 'Sharpe ratio', value: '1.84', pct: 84 },
  { name: 'Drawdown max', value: '-8.2%', pct: 32 },
  { name: 'Backtests reussis', value: '94%', pct: 94 },
];

export function AnalyticsPanel() {
  return (
    <motion.div
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid gap-4 lg:grid-cols-2"
    >
      <motion.div
        className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
        whileHover={{ borderColor: 'rgba(64,224,208,0.3)' }}
      >
        <h3 className="mb-6 text-lg font-bold text-white">Performance backtesting</h3>
        <motion.div className="flex h-40 items-end justify-between gap-2 sm:h-48">
          {bars.map((bar, i) => (
            <div key={bar.label} className="flex flex-1 flex-col items-center gap-2">
              <motion.div
                className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-[#7B1FA2] to-[#00C9FF]"
                initial={{ height: 0 }}
                animate={{ height: `${bar.h}%` }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scaleY: 1.05, filter: 'brightness(1.2)' }}
              />
              <span className="text-xs text-white/50">{bar.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6">
        <h3 className="text-lg font-bold text-white">Indicateurs ML</h3>
        {metrics.map((m, i) => (
          <motion.div
            key={m.name}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.12 }}
          >
            <motion.div className="mb-1 flex justify-between text-sm">
              <span className="text-white/70">{m.name}</span>
              <span className="font-semibold text-[#40E0D0]">{m.value}</span>
            </motion.div>
            <motion.div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#007BFF] to-[#92FE9D]"
                initial={{ width: 0 }}
                animate={{ width: `${m.pct}%` }}
                transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
              />
            </motion.div>
          </motion.div>
        ))}
        <motion.div
          className="mt-4 rounded-xl border border-[#40E0D0]/20 bg-[#40E0D0]/5 p-3 text-sm text-white/70"
          animate={{ borderColor: ['rgba(64,224,208,0.2)', 'rgba(64,224,208,0.5)', 'rgba(64,224,208,0.2)'] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Prediction ML : tendance haussiere moderee sur ETH/USDT (confiance 78%)
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
