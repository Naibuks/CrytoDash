import { COINGECKO_ENDPOINTS, DEFAULT_CURRENCY } from "@/constants/api";
import { apiClient } from "@/lib/axios";
import type {
  Coin,
  CoinMarketData,
  CoinPriceHistory,
  GlobalMarketData,
  PriceChartPoint,
  TrendingCoinDisplay,
  TrendingCoinsResponse,
} from "@/types/coin";

interface CoinGeckoGlobalResponse {
  data: GlobalMarketData;
}

export async function getTopCoins(): Promise<CoinMarketData[]> {
  const { data } = await apiClient.get<CoinMarketData[]>(
    COINGECKO_ENDPOINTS.markets,
    {
      params: {
        vs_currency: DEFAULT_CURRENCY,
        order: "market_cap_desc",
        per_page: 20,
        page: 1,
        sparkline: false,
        price_change_percentage: "24h",
      },
    },
  );

  return data;
}

export async function getTrendingCoins(): Promise<TrendingCoinDisplay[]> {
  const { data: trendingData } = await apiClient.get<TrendingCoinsResponse>(
    COINGECKO_ENDPOINTS.trending,
  );

  const trendingItems = trendingData.coins.slice(0, 4);
  if (trendingItems.length === 0) {
    return [];
  }

  const ids = trendingItems.map(({ item }) => item.id).join(",");

  const { data: marketData } = await apiClient.get<CoinMarketData[]>(
    COINGECKO_ENDPOINTS.markets,
    {
      params: {
        vs_currency: DEFAULT_CURRENCY,
        ids,
        per_page: 4,
        page: 1,
        sparkline: false,
        price_change_percentage: "24h",
      },
    },
  );

  const coinLookup = new Map(marketData.map((coin) => [coin.id, coin]));

  return trendingItems.map(({ item }) => {
    const market = coinLookup.get(item.id);

    return {
      id: item.id,
      name: item.name,
      symbol: item.symbol.toUpperCase(),
      image: item.large || item.small || item.thumb,
      marketCapRank: item.market_cap_rank ?? market?.market_cap_rank ?? 0,
      price: market?.current_price ?? 0,
      priceChange24h: market?.price_change_percentage_24h ?? 0,
      marketCap: market?.market_cap ?? 0,
      volume: market?.total_volume ?? 0,
    };
  });
}

export async function getGlobalMarketData(): Promise<GlobalMarketData> {
  const { data } = await apiClient.get<CoinGeckoGlobalResponse>(
    COINGECKO_ENDPOINTS.global,
  );

  return data.data;
}

export async function getCoinDetails(id: string): Promise<Coin | null> {
  const { data } = await apiClient.get<Coin>(COINGECKO_ENDPOINTS.coin(id), {
    params: {
      localization: false,
      tickers: false,
      market_data: true,
      community_data: false,
      developer_data: false,
      sparkline: false,
    },
  });

  return data;
}

export async function getCoinMarketChart(
  id: string,
  days = 30,
): Promise<CoinPriceHistory> {
  const { data } = await apiClient.get<{
    prices: Array<[number, number]>;
  }>(COINGECKO_ENDPOINTS.marketChart(id), {
    params: {
      vs_currency: DEFAULT_CURRENCY,
      days,
      interval: "daily",
    },
  });

  const prices: PriceChartPoint[] = data.prices.map(([timestamp, price]) => ({
    timestamp,
    price,
  }));

  return {
    coinId: id,
    currency: DEFAULT_CURRENCY,
    prices,
  };
}

export const coingeckoService = {
  getTopCoins,
  getTrendingCoins,
  getGlobalMarketData,
  getCoinDetails,
  getCoinMarketChart,
};
