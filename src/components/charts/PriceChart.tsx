interface PriceChartProps {
  coinId?: string;
}

export function PriceChart({ coinId }: PriceChartProps) {
  void coinId;

  return (
    <section aria-label="Price chart">
      <p>Price chart placeholder</p>
    </section>
  );
}
