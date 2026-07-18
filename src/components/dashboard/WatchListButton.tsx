"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";

interface Props {
  coinId: string;
}

export default function WatchlistButton({ coinId }: Props) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const watchlist = JSON.parse(
      localStorage.getItem("watchlist") || "[]"
    );

    setSaved(watchlist.includes(coinId));
  }, [coinId]);

  function toggleWatchlist() {
    let watchlist = JSON.parse(
      localStorage.getItem("watchlist") || "[]"
    );

    if (watchlist.includes(coinId)) {
      watchlist = watchlist.filter((id: string) => id !== coinId);
      setSaved(false);
    } else {
      watchlist.push(coinId);
      setSaved(true);
    }

    localStorage.setItem(
      "watchlist",
      JSON.stringify(watchlist)
    );
  }

  return (
    <button
      onClick={toggleWatchlist}
      className="flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 font-medium transition hover:bg-indigo-500"
    >
      <Star
        fill={saved ? "currentColor" : "none"}
        size={18}
      />

      {saved ? "Saved" : "Add to Watchlist"}
    </button>
  );
}