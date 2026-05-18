export const chains = [
  { id: 'eth', name: 'Ethereum', symbol: 'ETH', balance: '12.84', change: '+4.2%', color: '#627EEA' },
  { id: 'bsc', name: 'BNB Chain', symbol: 'BNB', balance: '48.21', change: '+1.8%', color: '#F3BA2F' },
  { id: 'sol', name: 'Solana', symbol: 'SOL', balance: '156.7', change: '+7.3%', color: '#9945FF' },
  { id: 'base', name: 'Base', symbol: 'BASE', balance: '2.41', change: '+2.1%', color: '#0052FF' },
];

export const stats = [
  { label: 'Portefeuille total', value: '€ 284 920', delta: '+12.4%', positive: true },
  { label: 'PnL 24h', value: '+ € 8 430', delta: '+3.1%', positive: true },
  { label: 'Robots actifs', value: '7 / 12', delta: '58%', positive: true },
  { label: 'Win rate moyen', value: '68.2%', delta: '+2.4%', positive: true },
];

export const priceHistory = [
  { t: '00h', v: 41200 },
  { t: '04h', v: 41850 },
  { t: '08h', v: 40520 },
  { t: '12h', v: 42100 },
  { t: '16h', v: 43280 },
  { t: '20h', v: 42890 },
  { t: '24h', v: 44120 },
];

export const bots = [
  { name: 'Momentum ETH', chain: 'Ethereum', status: 'actif', pnl: '+€ 2 140', winRate: '72%' },
  { name: 'Scalper SOL', chain: 'Solana', status: 'actif', pnl: '+€ 980', winRate: '65%' },
  { name: 'Grid BSC', chain: 'BNB Chain', status: 'pause', pnl: '+€ 420', winRate: '61%' },
  { name: 'Arb Base', chain: 'Base', status: 'actif', pnl: '+€ 310', winRate: '58%' },
];

export const signals = [
  { pair: 'ETH/USDT', type: 'Achat', strength: 'Fort', time: 'il y a 12 s' },
  { pair: 'SOL/USDT', type: 'Vente', strength: 'Moyen', time: 'il y a 28 s' },
  { pair: 'BNB/USDT', type: 'Achat', strength: 'Fort', time: 'il y a 45 s' },
  { pair: 'BTC/USDT', type: 'Neutre', strength: 'Faible', time: 'il y a 1 min' },
];

export const navSections = [
  { id: 'overview', label: 'Vue generale' },
  { id: 'bots', label: 'Robots' },
  { id: 'chains', label: 'Multi-chaines' },
  { id: 'analytics', label: 'Analyses' },
] as const;

export type SectionId = (typeof navSections)[number]['id'];
