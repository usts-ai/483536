import { motion } from 'framer-motion';
import { bots } from '../data/mockData';

export function BotPanel() {
  return (
    <motion.div
      layout
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <h3 className="mb-4 text-lg font-bold text-white">Robots de trading</h3>
      <div className="space-y-3">
        {bots.map((bot, i) => (
          <motion.div
            key={bot.name}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.08)' }}
            className="flex flex-col gap-2 rounded-xl border border-white/5 bg-white/5 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4"
          >
            <motion.div className="flex items-center gap-3">
              <motion.div
                className={`h-3 w-3 rounded-full ${
                  bot.status === 'actif' ? 'bg-[#92FE9D]' : 'bg-amber-400'
                }`}
                animate={
                  bot.status === 'actif'
                    ? { scale: [1, 1.3, 1], opacity: [1, 0.7, 1] }
                    : {}
                }
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <div>
                <p className="font-semibold text-white">{bot.name}</p>
                <p className="text-xs text-white/50">{bot.chain}</p>
              </div>
            </motion.div>
            <div className="flex items-center gap-4 text-sm">
              <span className="font-medium text-[#92FE9D]">{bot.pnl}</span>
              <span className="text-white/60">WR {bot.winRate}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium uppercase ${
                  bot.status === 'actif'
                    ? 'bg-[#007BFF]/30 text-[#40E0D0]'
                    : 'bg-amber-500/20 text-amber-300'
                }`}
              >
                {bot.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
