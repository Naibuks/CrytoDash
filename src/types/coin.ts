/**
 * Core cryptocurrency domain types.
 * Shaped to align with CoinGecko API responses and UI-ready dashboard data.
 */

export interface CoinImage {
  thumb: string;
  small: string;
  large: string;
}

export interface CoinMarketData {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number;
  fully_diluted_valuation: number | null;
  total_volume: number;
  high_24h: number;
  low_24h: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap_change_24h: number;
  market_cap_change_percentage_24h: number;
  circulating_supply: number;
  total_supply: number | null;
  max_supply: number | null;
  ath: number;
  ath_change_percentage: number;
  ath_date: string;
  atl: number;
  atl_change_percentage: number;
  atl_date: string;
  last_updated: string;
  sparkline_in_7d?: {
    price: number[];
  };
}

export interface Coin {
  id: string;
  symbol: string;
  name: string;
  image: CoinImage;
  description?: {
    en: string;
  };
  market_data?: Partial<CoinMarketData>;
  market_cap_rank?: number;
}

export interface TrendingCoinItem {
  id: string;
  coin_id: number;
  name: string;
  symbol: string;
  market_cap_rank: number;
  thumb: string;
  small: string;
  large: string;
  slug: string;
  price_btc: number;
  score: number;
}

export interface TrendingCoinsResponse {
  coins: Array<{
    item: TrendingCoinItem;
  }>;
}

export interface GlobalMarketData {
  active_cryptocurrencies: number;
  upcoming_icos: number;
  ongoing_icos: number;
  ended_icos: number;
  markets: number;
  total_market_cap: Record<string, number>;
  total_volume: Record<string, number>;
  market_cap_percentage: Record<string, number>;
  market_cap_change_percentage_24h_usd: number;
  updated_at: number;
}

export interface TrendingCoinDisplay {
  id: string;
  name: string;
  symbol: string;
  image: string;
  marketCapRank: number;
  price: number;
  priceChange24h: number;
  marketCap: number;
  volume: number;
}

export interface PriceChartPoint {
  timestamp: number;
  price: number;
}

export interface CoinPriceHistory {
  coinId: string;
  currency: string;
  prices: PriceChartPoint[];
}
