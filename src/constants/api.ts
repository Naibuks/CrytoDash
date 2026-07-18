/**
 * External API configuration constants.
 */

export const COINGECKO_API_BASE_URL = "https://api.coingecko.com/api/v3";

export const API_TIMEOUT_MS = 10_000;

export const DEFAULT_CURRENCY = "usd";

export const COINGECKO_ENDPOINTS = {
  markets: "/coins/markets",
  trending: "/search/trending",
  global: "/global",
  coin: (id: string) => `/coins/${id}`,
  marketChart: (id: string) => `/coins/${id}/market_chart`,
} as const;
