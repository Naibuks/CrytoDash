import WatchlistButton from "@/components/dashboard/WatchListButton";
import Image from "next/image";
import PriceChart from "@/components/dashboard/PriceChart";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function getCoin(id: string) {
  const res = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}`,
    {
      headers: {
        "x-cg-demo-api-key": process.env.COINGECKO_API_KEY!,
      },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to fetch coin");
  }

  return res.json();
}

async function getChart(id: string) {
  const res = await fetch(
    `https://api.coingecko.com/api/v3/coins/${id}/market_chart?vs_currency=usd&days=7`,
    {
      headers: {
        "x-cg-demo-api-key": process.env.COINGECKO_API_KEY!,
      },
      next: { revalidate: 60 },
    }
  );

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to fetch chart");
  }

  return res.json();
}

export default async function CoinPage({ params }: PageProps) {
  const { id } = await params;

  const [coin, chart] = await Promise.all([
    getCoin(id),
    getChart(id),
  ]);

  return (
    <main className="min-h-screen bg-background p-8 text-white">
      <div className="mx-auto max-w-5xl">

        {/* Back Button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-slate-900 px-4 py-2 text-sm transition hover:bg-slate-800"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-12 flex items-center gap-6">

          {coin.image?.large || coin.image?.small ? (
            <Image
              src={coin.image.large || coin.image.small}
              alt={coin.name}
              width={90}
              height={90}
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-800 text-3xl font-bold">
              {coin.symbol?.toUpperCase() || "?"}
            </div>
          )}

          <div>
            <h1 className="text-5xl font-bold">{coin.name}</h1>

            <p className="mt-2 text-lg uppercase tracking-[0.3em] text-indigo-400">
              {coin.symbol}
            </p>

            <div className="mt-5">
              <WatchlistButton coinId={coin.id} />
            </div>
          </div>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">

          <div className="rounded-2xl bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800">
            <h3 className="mb-2 text-gray-400">💰 Current Price</h3>

            <p className="text-3xl font-bold">
              $
              {coin.market_data.current_price.usd.toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800">
            <h3 className="mb-2 text-gray-400">📈 24h Change</h3>

            <p
              className={`text-3xl font-bold ${
                coin.market_data.price_change_percentage_24h >= 0
                  ? "text-green-500"
                  : "text-red-500"
              }`}
            >
              {coin.market_data.price_change_percentage_24h.toFixed(2)}%
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800">
            <h3 className="mb-2 text-gray-400">💵 Market Cap</h3>

            <p className="text-2xl">
              $
              {coin.market_data.market_cap.usd.toLocaleString()}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-slate-800">
            <h3 className="mb-2 text-gray-400">🏆 Rank</h3>

            <p className="text-2xl">
              #{coin.market_cap_rank}
            </p>
          </div>

        </div>

        {/* Chart */}
        <div className="mt-8 rounded-2xl bg-slate-900 p-6">
          <h2 className="mb-6 text-2xl font-bold">
            7-Day Price History
          </h2>

          {chart?.prices?.length ? (
            <PriceChart prices={chart.prices} />
          ) : (
            <div className="text-center text-slate-400">
              Chart unavailable.
            </div>
          )}
        </div>

        {/* About */}
        <div className="mt-8 rounded-2xl bg-slate-900 p-6">

          <h2 className="mb-4 text-2xl font-bold">
            About {coin.name}
          </h2>

          <p className="leading-8 text-gray-300">
            {(coin.description?.en || "No description available.")
              .replace(/<[^>]*>/g, "")
              .slice(0, 900)}
            ...
          </p>

        </div>

      </div>
    </main>
  );
}