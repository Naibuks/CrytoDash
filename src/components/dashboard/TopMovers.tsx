"use client";

import { motion } from "framer-motion";
import { HiArrowTrendingDown, HiArrowTrendingUp } from "react-icons/hi2";

import {
  TOP_GAINERS,
  TOP_LOSERS,
  type CoinPreview,
} from "@/constants/placeholder-data";
import {
  ChangeBadge,
  CoinAvatar,
  CoinPrice,
} from "@/components/ui/CoinDisplay";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

interface MoverColumnProps {
  title: string;
  coins: CoinPreview[];
  type: "gainers" | "losers";
}

function MoverColumn({ title, coins, type }: MoverColumnProps) {
  const Icon = type === "gainers" ? HiArrowTrendingUp : HiArrowTrendingDown;
  const accentColor = type === "gainers" ? "text-positive" : "text-negative";
  const accentBg = type === "gainers" ? "bg-positive/10" : "bg-negative/10";

  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-lg ${accentBg}`}
        >
          <Icon className={`h-4 w-4 ${accentColor}`} />
        </div>
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      </div>

      <div className="flex flex-col gap-3">
        {coins.map((coin, index) => (
          <motion.div
            key={coin.id}
            initial={{ opacity: 0, x: type === "gainers" ? -12 : 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08, duration: 0.4 }}
          >
            <GlassCard hover className="p-4 transition-colors hover:border-border-hover hover:bg-surface-hover">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <CoinAvatar coin={coin} size="sm" />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-foreground">
                      {coin.name}
                    </p>
                    <p className="text-xs text-muted">{coin.symbol}</p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  <CoinPrice price={coin.price} />
                  <ChangeBadge value={coin.change24h} />
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function TopMovers() {
  return (
    <section aria-label="Top gainers and losers" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Top Gainers & Losers"
          description="24-hour price movers across the market."
        />

        <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
          <MoverColumn title="Top Gainers" coins={TOP_GAINERS} type="gainers" />
          <MoverColumn title="Top Losers" coins={TOP_LOSERS} type="losers" />
        </div>
      </div>
    </section>
  );
}
