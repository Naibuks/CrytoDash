"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import {
  ChangeBadge,
  CoinAvatar,
  CoinPrice,
} from "@/components/ui/CoinDisplay";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTopCoins } from "@/hooks/useCoinGecko";
import { formatCompactNumber } from "@/utils/format";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { ErrorState } from "@/components/common/ErrorState";


import { SearchBar } from "./SearchBar"; 
import { useRouter } from "next/navigation"; 

export function CoinTable() {
  const { data, isLoading, error, refetch } = useTopCoins();
  const [search, setSearch] = useState("");
  const router = useRouter();

const coins = useMemo(() => {
  if (!data) return [];

  return data.filter((coin) => {
    const term = search.toLowerCase();

    return (
      coin.name.toLowerCase().includes(term) ||
      coin.symbol.toLowerCase().includes(term)
    );
  });
}, [data, search]);

  if (isLoading) {
    return (
      <section id="markets" aria-label="Coin table" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Market Table"
            description="Top cryptocurrencies ranked by market capitalization."
          />
          <LoadingSkeleton className="min-h-[320px]" />
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section id="markets" aria-label="Coin table" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Market Table"
            description="Top cryptocurrencies ranked by market capitalization."
          />
          <ErrorState
            title="Unable to load market table"
            message="We couldn't fetch the latest market rankings from CoinGecko."
            onRetry={() => void refetch()}
          />
        </div>
      </section>
    );
  }

  return (
    <section
      id="markets"
      aria-label="Coin table"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Market Table"
          description="Top cryptocurrencies ranked by market capitalization."
        />

       <SearchBar
         value={search}
         onChange={setSearch}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[24px] border border-white/10 bg-surface/80 shadow-[0_14px_48px_rgba(0,0,0,0.28)] backdrop-blur-xl"
        >
          <div className="custom-scrollbar overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead className="sticky top-0 z-10 bg-surface/95 backdrop-blur-xl">
                <tr className="border-b border-white/10 text-xs uppercase tracking-[0.25em] text-muted">
                  <th className="px-4 py-4 font-medium sm:px-6">Rank</th>
                  <th className="px-4 py-4 font-medium sm:px-6">Coin</th>
                  <th className="px-4 py-4 font-medium sm:px-6">Price</th>
                  <th className="px-4 py-4 font-medium sm:px-6">24h</th>
                  <th className="px-4 py-4 font-medium sm:px-6">Market Cap</th>
                  <th className="px-4 py-4 font-medium sm:px-6">24h Volume</th>
                </tr>
              </thead>
              <tbody>
  {coins.length === 0 ? (
    <tr>
      <td
        colSpan={6}
        className="py-12 text-center text-slate-400"
      >
        No cryptocurrencies found.
      </td>
    </tr>
  ) : (
    coins.map((coin, index) => (
  <motion.tr
  key={coin.id}
  onClick={() => router.push(`/coin/${coin.id}`)}
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ delay: index * 0.03, duration: 0.25 }}
  className={`cursor-pointer border-b border-white/10 transition-all hover:bg-white/5 ${
    index % 2 === 0 ? "bg-white/[0.03]" : "bg-transparent"
  }`}
>
        <td className="px-4 py-4 text-sm font-medium text-muted sm:px-6">
          #{coin.market_cap_rank}
        </td>

        <td className="px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-background/70 p-1">
              <CoinAvatar
                coin={{
                  symbol: coin.symbol,
                  name: coin.name,
                  image: coin.image,
                }}
                size="sm"
              />
            </div>

            <div>
              <p className="text-sm font-semibold text-foreground">
                {coin.name}
              </p>

              <p className="text-xs uppercase tracking-[0.25em] text-muted">
                {coin.symbol.toUpperCase()}
              </p>
            </div>
          </div>
        </td>

        <td className="px-4 py-4 sm:px-6">
          <CoinPrice price={coin.current_price} />
        </td>

        <td className="px-4 py-4 sm:px-6">
          <ChangeBadge value={coin.price_change_percentage_24h} />
        </td>

        <td className="px-4 py-4 font-mono text-sm text-muted sm:px-6">
          ${formatCompactNumber(coin.market_cap)}
        </td>

        <td className="px-4 py-4 font-mono text-sm text-muted sm:px-6">
          ${formatCompactNumber(coin.total_volume)}
        </td>
      </motion.tr>
    ))
  )}
</tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
