"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { HiArrowRight, HiSparkles } from "react-icons/hi2";

export function Hero() {
  return (
    <section
      aria-label="Hero"
      className="relative overflow-hidden border-b border-border"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0 bg-grid" />
      <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-accent/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-accent-secondary/15 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-indigo-500/10 blur-[80px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-3xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-sm text-muted backdrop-blur-sm"
          >
            <HiSparkles className="h-4 w-4 text-accent" />
            Real-time market insights
          </motion.div>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl lg:leading-[1.1]">
            Track Cryptocurrency Markets{" "}
            <span className="bg-gradient-to-r from-accent via-violet-400 to-accent-secondary bg-clip-text text-transparent">
              Like Never Before
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Monitor prices, trends, and market movements across thousands of
            digital assets — all in one beautifully designed dashboard built
            for clarity and speed.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="#markets"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-secondary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/25 transition-all hover:shadow-accent/40 sm:w-auto"
            >
              Explore Markets
              <HiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#watchlist"
              className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-surface px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur-sm transition-colors hover:border-border-hover hover:bg-surface-hover sm:w-auto"
            >
              View Watchlist
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
