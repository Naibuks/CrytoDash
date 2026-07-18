import { CoinTable } from "@/components/dashboard/CoinTable";
import { Hero } from "@/components/dashboard/Hero";
import { MarketOverview } from "@/components/dashboard/MarketOverview";
import { TopMovers } from "@/components/dashboard/TopMovers";
import { TrendingCoins } from "@/components/dashboard/TrendingCoins";
import { MainLayout } from "@/components/layout/MainLayout";

export default function Home() {
  return (
    <MainLayout>
      <Hero />
      <MarketOverview />
      <TrendingCoins />
      <TopMovers />
      <CoinTable />
    </MainLayout>
  );
}
