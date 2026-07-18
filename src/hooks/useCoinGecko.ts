import { useQuery } from "@tanstack/react-query";

import {
  getGlobalMarketData,
  getTopCoins,
  getTrendingCoins,
} from "@/services/coingecko";

export function useTopCoins() {
  return useQuery({
    queryKey: ["coingecko", "top-coins"],
    queryFn: getTopCoins,
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
    retry: 1,
  });
}

export function useTrendingCoins() {
  return useQuery({
    queryKey: ["coingecko", "trending-coins"],
    queryFn: getTrendingCoins,
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
    retry: 1,
  });
}

export function useGlobalData() {
  return useQuery({
    queryKey: ["coingecko", "global-data"],
    queryFn: getGlobalMarketData,
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
    retry: 1,
  });
}
