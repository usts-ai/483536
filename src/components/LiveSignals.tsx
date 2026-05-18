import { motion, AnimatePresence } from 'framer-motion';
import { signals } from '../data/mockData';

const typeColors: Record<string, string> = {
  Achat: 'text-[#92FE9D] bg-[#92FE9D]/15',
  Vente: 'text-[#FF5252] bg-[#FF5252]/15',
  Neutre: 'text-white/70 bg-white/10',
};

export function LiveSignals() {
  return (
    <motion.div
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Signaux ML en temps reel</h3>
        <motion.span
          className="text-xs font-medium text-[#40E0D0]"
          animate={{ opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          Synchronise
        </motion.span>
      </div>
      <div className="space-y-2">
        <AnimatePresence mode="popLayout">
          {signals.map((sig, i) => (
            <motion.div
              key={`${sig.pair}-${i}`}
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.01 }}
              className="flex items-center justify-between rounded-xl border border-white/5 bg-black/20 px-3 py-2.5 sm:px-4"
            >
              <span className="font-medium text-white">{sig.pair}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${typeColors[sig.type]}`}>
                {sig.type}
              </span>
              <span className="hidden text-xs text-white/50 sm:inline">{sig.strength}</span>
              <span className="text-xs text-white/40">{sig.time}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
