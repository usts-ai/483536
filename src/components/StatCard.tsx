import { motion } from 'framer-motion';

type StatCardProps = {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
  delay?: number;
};

export function StatCard({ label, value, delta, positive, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-5"
    >
      <motion.div
        className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#40E0D0]/20 blur-2xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <p className="text-xs font-medium uppercase tracking-wider text-[#40E0D0]/80 sm:text-sm">
        {label}
      </p>
      <p className="mt-2 text-xl font-bold text-white sm:text-2xl">{value}</p>
      <p
        className={`mt-1 text-sm font-semibold ${
          positive ? 'text-[#92FE9D]' : 'text-[#FF5252]'
        }`}
      >
        {delta}
      </p>
    </motion.div>
  );
}
