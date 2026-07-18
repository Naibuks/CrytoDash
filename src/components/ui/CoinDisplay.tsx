import Image from "next/image";

import { formatCurrency, formatPercent } from "@/utils/format";

interface CoinAvatarProps {
  coin: {
    symbol: string;
    color?: string;
    image?: string;
    name?: string;
  };
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

export function CoinAvatar({ coin, size = "md" }: CoinAvatarProps) {
  const fallbackColor = coin.color ?? "#6366F1";

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border/60 bg-background/80 font-semibold text-white shadow-lg ${sizeClasses[size]}`}
      style={coin.image ? undefined : {
        background: `linear-gradient(135deg, ${fallbackColor}, ${fallbackColor}cc)`,
      }}
      aria-hidden
    >
      {coin.image ? (
        <Image
         src={coin.image}
         alt={coin.name ?? coin.symbol}
         width={32}
         height={32}
         className="h-8 w-8 rounded-full object-contain"
       />
      ) : (
        <span>{coin.symbol.slice(0, 1)}</span>
      )}
    </div>
  );
}

interface ChangeBadgeProps {
  value: number;
  className?: string;
}

export function ChangeBadge({ value, className = "" }: ChangeBadgeProps) {
  const isPositive = value >= 0;

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${
        isPositive
          ? "bg-positive/10 text-positive"
          : "bg-negative/10 text-negative"
      } ${className}`}
    >
      {formatPercent(value)}
    </span>
  );
}

interface CoinPriceProps {
  price: number;
  className?: string;
}

export function CoinPrice({ price, className = "" }: CoinPriceProps) {
  return (
    <span
      className={`font-mono text-sm font-medium text-foreground ${className}`}
    >
      {formatCurrency(price)}
    </span>
  );
}
