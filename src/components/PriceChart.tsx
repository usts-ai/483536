import { motion } from 'framer-motion';
import { priceHistory } from '../data/mockData';

const W = 400;
const H = 160;
const pad = 12;

function buildPath() {
  const vals = priceHistory.map((p) => p.v);
  const min = Math.min(...vals) - 200;
  const max = Math.max(...vals) + 200;
  const step = (W - pad * 2) / (vals.length - 1);
  const pts = vals.map((v, i) => {
    const x = pad + i * step;
    const y = H - pad - ((v - min) / (max - min)) * (H - pad * 2);
    return `${x},${y}`;
  });
  return { line: `M ${pts.join(' L ')}`, area: `M ${pts[0]} L ${pts.slice(1).join(' L ')} L ${W - pad},${H} L ${pad},${H} Z` };
}

export function PriceChart() {
  const { line, area } = buildPath();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <motion.div
        className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div>
          <h3 className="text-lg font-bold text-white">BTC / USDT</h3>
          <p className="text-sm text-white/60">Flux en direct - dernieres 24h</p>
        </motion.div>
        <motion.span
          className="inline-flex w-fit items-center gap-2 rounded-full bg-[#007BFF]/20 px-3 py-1 text-sm font-semibold text-[#40E0D0]"
          animate={{ boxShadow: ['0 0 0 0 rgba(64,224,208,0.4)', '0 0 0 8px rgba(64,224,208,0)', '0 0 0 0 rgba(64,224,208,0.4)'] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="h-2 w-2 rounded-full bg-[#92FE9D]" />
          Live
        </motion.span>
      </motion.div>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-36 w-full sm:h-44" preserveAspectRatio="none">
          <defs>
            <linearGradient id="chartGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00C9FF" />
              <stop offset="100%" stopColor="#92FE9D" />
            </linearGradient>
            <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#40E0D0" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#7B1FA2" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={area}
            fill="url(#areaGrad)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          />
          <motion.path
            d={line}
            fill="none"
            stroke="url(#chartGrad)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />
        </svg>
        <motion.div
          className="absolute right-2 top-2 text-right"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-2xl font-bold text-white sm:text-3xl">44 120</p>
          <p className="text-sm font-medium text-[#92FE9D]">+7.1%</p>
        </motion.div>
      </div>

      <motion.div
        className="mt-3 flex justify-between text-xs text-white/50 sm:text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {priceHistory.map((p) => (
          <span key={p.t}>{p.t}</span>
        ))}
      </motion.div>
    </motion.div>
  );
}
