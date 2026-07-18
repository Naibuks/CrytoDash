"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

import {
  ChangeBadge,
  CoinAvatar,
  CoinPrice,
} from "@/components/ui/CoinDisplay";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useTrendingCoins } from "@/hooks/useCoinGecko";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { ErrorState } from "@/components/common/ErrorState";
import { formatCompactNumber } from "@/utils/format";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function TrendingCoins() {
  const { data, isLoading, error, refetch } = useTrendingCoins();
  const trendingCoins = useMemo(() => data ?? [], [data]);

  if (isLoading) {
    return (
      <section aria-label="Trending coins" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Trending Coins"
            description="The most searched and talked-about assets right now."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <LoadingSkeleton key={`trending-${index}`} className="min-h-[144px]" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section aria-label="Trending coins" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Trending Coins"
            description="The most searched and talked-about assets right now."
          />
          <ErrorState
            title="Unable to load trending coins"
            message="We couldn't fetch the latest trending market activity."
            onRetry={() => void refetch()}
          />
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Trending coins" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Trending Coins"
          description="The most searched and talked-about assets right now."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        >
          {trendingCoins.map((coin) => (
            <motion.div key={coin.id} variants={itemVariants} whileHover={{ y: -4, scale: 1.01 }}>
              <GlassCard className="group relative overflow-hidden border border-white/10 bg-surface/80 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.24)] backdrop-blur-xl transition-all duration-300 hover:border-accent/30 hover:bg-surface-hover">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-background/70 p-1 shadow-inner">
                      <CoinAvatar
                        coin={{
                          symbol: coin.symbol,
                          image: coin.image,
                          name: coin.name,
                        }}
                        size="md"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-foreground">
                        {coin.name}
                      </p>
                      <p className="text-xs uppercase tracking-[0.25em] text-muted">
                        {coin.symbol}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                    #{coin.marketCapRank}
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <div className="flex items-end justify-between">
                    <CoinPrice price={coin.price} className="text-lg" />
                    <ChangeBadge value={coin.priceChange24h} />
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 pt-3 text-sm text-muted">
                    <span>Market Cap</span>
                    <span className="font-mono text-foreground">
                      ${formatCompactNumber(coin.marketCap)}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
