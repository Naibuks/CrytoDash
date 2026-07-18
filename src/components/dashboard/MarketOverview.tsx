"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  HiArrowTrendingUp,
  HiChartBar,
  HiCurrencyDollar,
} from "react-icons/hi2";

import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useGlobalData } from "@/hooks/useCoinGecko";
import { formatCurrency, formatPercent } from "@/utils/format";
import { LoadingSkeleton } from "@/components/common/LoadingSkeleton";
import { ErrorState } from "@/components/common/ErrorState";

const ICON_MAP = {
  "market-cap": HiCurrencyDollar,
  volume: HiChartBar,
  dominance: HiArrowTrendingUp,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function MarketOverview() {
  const { data, isLoading, error, refetch } = useGlobalData();

  const stats = useMemo(() => {
    const totalMarketCap = data?.total_market_cap?.usd ?? 0;
    const totalVolume = data?.total_volume?.usd ?? 0;
    const btcDominance = data?.market_cap_percentage?.btc ?? 0;
    const marketCapChange = data?.market_cap_change_percentage_24h_usd ?? 0;

    return [
      {
        id: "market-cap",
        label: "Total Market Cap",
        value: formatCurrency(totalMarketCap, true),
        change: formatPercent(marketCapChange),
        icon: "market-cap" as const,
      },
      {
        id: "volume",
        label: "24 Hour Volume",
        value: formatCurrency(totalVolume, true),
        change: formatPercent(marketCapChange),
        icon: "volume" as const,
      },
      {
        id: "dominance",
        label: "BTC Dominance",
        value: `${btcDominance.toFixed(1)}%`,
        change: formatPercent(0),
        icon: "dominance" as const,
      },
    ];
  }, [data]);

  if (isLoading) {
    return (
      <section aria-label="Market overview" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Global Market Overview"
            description="Key metrics shaping the crypto market today."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {Array.from({ length: 3 }).map((_, index) => (
              <LoadingSkeleton key={`overview-${index}`} className="min-h-[180px]" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section aria-label="Market overview" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Global Market Overview"
            description="Key metrics shaping the crypto market today."
          />
          <ErrorState
            title="Unable to load market overview"
            message="We could not fetch global market metrics from CoinGecko right now."
            onRetry={() => void refetch()}
          />
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Market overview" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Global Market Overview"
          description="Key metrics shaping the crypto market today."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {stats.map((stat) => {
            const Icon = ICON_MAP[stat.icon];
            const isPositive = stat.change?.startsWith("+");

            return (
              <motion.div key={stat.id} variants={itemVariants}>
                <GlassCard className="group p-6 transition-colors hover:border-border-hover hover:bg-surface-hover">
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                      <Icon className="h-5 w-5" />
                    </div>
                    {stat.change && (
                      <span
                        className={`text-xs font-medium ${
                          isPositive ? "text-positive" : "text-negative"
                        }`}
                      >
                        {stat.change}
                      </span>
                    )}
                  </div>
                  <p className="mt-6 font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-sm text-muted">{stat.label}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
