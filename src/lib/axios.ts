import axios, { type AxiosInstance } from "axios";

import {
  API_TIMEOUT_MS,
  COINGECKO_API_BASE_URL,
} from "@/constants/api";

const apiKey = process.env.NEXT_PUBLIC_COINGECKO_API_KEY ?? "";

/**
 * Reusable Axios instance preconfigured for CoinGecko API requests.
 * Request/response interceptors can be added here as the app grows.
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: COINGECKO_API_BASE_URL,
  timeout: API_TIMEOUT_MS,
  headers: {
    Accept: "application/json",
    "x-cg-demo-api-key": apiKey,
  },
});
