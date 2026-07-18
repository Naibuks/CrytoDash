export interface MarketStat {
  id: string;
  label: string;
  value: string;
  change?: string;
  icon: "market-cap" | "volume" | "dominance";
}

export interface CoinPreview {
  id: string;
  rank: number;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  volume: number;
  color: string;
}

export const MARKET_STATS: MarketStat[] = [
  {
    id: "market-cap",
    label: "Total Market Cap",
    value: "$2.84T",
    change: "+2.41%",
    icon: "market-cap",
  },
  {
    id: "volume",
    label: "24h Trading Volume",
    value: "$98.6B",
    change: "+5.12%",
    icon: "volume",
  },
  {
    id: "dominance",
    label: "BTC Dominance",
    value: "52.4%",
    change: "-0.18%",
    icon: "dominance",
  },
];

export const TRENDING_COINS: CoinPreview[] = [
  {
    id: "bitcoin",
    rank: 1,
    name: "Bitcoin",
    symbol: "BTC",
    price: 68420.5,
    change24h: 2.84,
    marketCap: 1340000000000,
    volume: 28500000000,
    color: "#F7931A",
  },
  {
    id: "ethereum",
    rank: 2,
    name: "Ethereum",
    symbol: "ETH",
    price: 3842.12,
    change24h: 1.56,
    marketCap: 462000000000,
    volume: 15200000000,
    color: "#627EEA",
  },
  {
    id: "solana",
    rank: 5,
    name: "Solana",
    symbol: "SOL",
    price: 178.34,
    change24h: 4.21,
    marketCap: 82000000000,
    volume: 4100000000,
    color: "#9945FF",
  },
  {
    id: "ripple",
    rank: 6,
    name: "XRP",
    symbol: "XRP",
    price: 0.62,
    change24h: -0.84,
    marketCap: 34000000000,
    volume: 1800000000,
    color: "#23292F",
  },
];

export const TOP_GAINERS: CoinPreview[] = [
  {
    id: "pepe",
    rank: 24,
    name: "Pepe",
    symbol: "PEPE",
    price: 0.0000124,
    change24h: 18.42,
    marketCap: 5200000000,
    volume: 890000000,
    color: "#3D9970",
  },
  {
    id: "injective",
    rank: 18,
    name: "Injective",
    symbol: "INJ",
    price: 28.64,
    change24h: 12.87,
    marketCap: 2700000000,
    volume: 420000000,
    color: "#00F2FE",
  },
  {
    id: "near",
    rank: 15,
    name: "NEAR Protocol",
    symbol: "NEAR",
    price: 6.82,
    change24h: 9.34,
    marketCap: 7200000000,
    volume: 560000000,
    color: "#00C08B",
  },
];

export const TOP_LOSERS: CoinPreview[] = [
  {
    id: "aptos",
    rank: 22,
    name: "Aptos",
    symbol: "APT",
    price: 9.14,
    change24h: -6.28,
    marketCap: 4100000000,
    volume: 310000000,
    color: "#2DD8A3",
  },
  {
    id: "arbitrum",
    rank: 28,
    name: "Arbitrum",
    symbol: "ARB",
    price: 0.84,
    change24h: -4.91,
    marketCap: 2800000000,
    volume: 240000000,
    color: "#28A0F0",
  },
  {
    id: "optimism",
    rank: 31,
    name: "Optimism",
    symbol: "OP",
    price: 1.92,
    change24h: -3.67,
    marketCap: 2100000000,
    volume: 180000000,
    color: "#FF0420",
  },
];

export const MARKET_TABLE_COINS: CoinPreview[] = [
  ...TRENDING_COINS,
  {
    id: "binancecoin",
    rank: 4,
    name: "BNB",
    symbol: "BNB",
    price: 612.45,
    change24h: 0.92,
    marketCap: 89000000000,
    volume: 1200000000,
    color: "#F3BA2F",
  },
  {
    id: "cardano",
    rank: 9,
    name: "Cardano",
    symbol: "ADA",
    price: 0.58,
    change24h: -1.24,
    marketCap: 20500000000,
    volume: 420000000,
    color: "#0033AD",
  },
  {
    id: "dogecoin",
    rank: 8,
    name: "Dogecoin",
    symbol: "DOGE",
    price: 0.16,
    change24h: 3.18,
    marketCap: 22800000000,
    volume: 980000000,
    color: "#C2A633",
  },
  {
    id: "avalanche",
    rank: 12,
    name: "Avalanche",
    symbol: "AVAX",
    price: 38.72,
    change24h: -2.11,
    marketCap: 15400000000,
    volume: 510000000,
    color: "#E84142",
  },
  {
    id: "chainlink",
    rank: 14,
    name: "Chainlink",
    symbol: "LINK",
    price: 14.86,
    change24h: 1.44,
    marketCap: 8900000000,
    volume: 380000000,
    color: "#375BD2",
  },
];
