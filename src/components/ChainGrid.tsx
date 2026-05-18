import { motion } from 'framer-motion';
import { chains } from '../data/mockData';

export function ChainGrid() {
  return (
    <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {chains.map((chain, i) => (
        <motion.div
          key={chain.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          whileHover={{ y: -6, rotateX: 2 }}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
        >
          <motion.div
            className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
            style={{
              background: `radial-gradient(circle at top, ${chain.color}33, transparent 70%)`,
            }}
          />
          <div
            className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl text-sm font-bold text-white"
            style={{ backgroundColor: `${chain.color}44` }}
          >
            {chain.symbol.slice(0, 2)}
          </div>
          <p className="font-semibold text-white">{chain.name}</p>
          <p className="mt-1 text-lg font-bold text-white">
            {chain.balance} <span className="text-sm font-normal text-white/50">{chain.symbol}</span>
          </p>
          <p className="mt-1 text-sm font-medium text-[#92FE9D]">{chain.change}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
