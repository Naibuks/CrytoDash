"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import type {
  ValueType,
  NameType,
} from "recharts/types/component/DefaultTooltipContent";

interface PriceChartProps {
  prices: [number, number][];
}

export default function PriceChart({ prices }: PriceChartProps) {
  const data = prices.map(([timestamp, price]) => ({
    date: new Date(timestamp).toLocaleDateString("en-US", {
      weekday: "short",
    }),
    price,
  }));

  return (
    <div className="mt-10 rounded-2xl bg-slate-900 p-6">
      <h2 className="mb-6 text-2xl font-bold">7 Day Price Chart</h2>

      <ResponsiveContainer width="100%" height={350}>
        <LineChart data={data}>
          <XAxis dataKey="date" />

          <YAxis
            domain={["dataMin", "dataMax"]}
            tickFormatter={(value) => `$${Number(value).toLocaleString()}`}
          />

          <Tooltip
              contentStyle={{
             backgroundColor: "#0f172a",
              border: "1px solid #334155",
             borderRadius: "12px",
         }}
          />

          <Line
            type="monotone"
            dataKey="price"
            stroke="#6366F1"
            strokeWidth={3}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}