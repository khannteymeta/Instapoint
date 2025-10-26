"use client";

import type { HTMLAttributes } from "react";
import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Bar,
  ComposedChart,
} from "recharts";
import { cn } from "@/lib/utils";

type SeriesPoint = {
  date: string;
  customers: number;
  transactions: number;
  points_issued: number;
  points_redeemed: number;
};

export type BusinessRegistrationsChartProps = {
  data?: SeriesPoint[];
  className?: string;
} & HTMLAttributes<HTMLDivElement>;

const chartConfig = {
  customers: {
    label: "New Customers",
    color: "hsl(142.1 70.6% 45.3%)", // emerald-500
  },
  transactions: {
    label: "Transactions",
    color: "hsl(217.2 91.2% 59.8%)", // blue-500
  },
  points_issued: {
    label: "Points Issued",
    color: "hsl(271.5 81.3% 55.8%)", // purple-500
  },
  points_redeemed: {
    label: "Points Redeemed",
    color: "hsl(0 84.2% 60.2%)", // red-500
  },
} satisfies ChartConfig;

export default function BusinessRegistrationsChart({
  data = [],
  className,
  ...props
}: BusinessRegistrationsChartProps) {
  
  if (!data || data.length === 0) {
    return (
      <div
        className={cn(
          "w-full h-[360px] flex items-center justify-center",
          className
        )}
        {...props}
      >
        <p className="text-muted-foreground">No data available</p>
      </div>
    );
  }
  return (
    <div className={cn("w-full", className)} {...props}>
      <ChartContainer config={chartConfig} className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data}>
            <defs>
              <linearGradient
                id="customersGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="hsl(142.1 70.6% 45.3%)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(142.1 70.6% 45.3%)"
                  stopOpacity={0.05}
                />
              </linearGradient>
              <linearGradient
                id="transactionsGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="hsl(217.2 91.2% 59.8%)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(217.2 91.2% 59.8%)"
                  stopOpacity={0.05}
                />
              </linearGradient>
              <linearGradient
                id="pointsIssuedGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="hsl(217.2 91.2% 59.8%)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(217.2 91.2% 59.8%)"
                  stopOpacity={0.05}
                />
              </linearGradient>
              <linearGradient
                id="pointsRedeemedGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor="hsl(217.2 91.2% 59.8%)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(217.2 91.2% 59.8%)"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
            />
            <YAxis
              yAxisId="left"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={40}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={40}
            />
            <ChartTooltip
              cursor={{
                stroke: "hsl(var(--muted-foreground))",
                strokeDasharray: "4 4",
              }}
              content={<ChartTooltipContent indicator="dot" />}
            />
            <Area
              yAxisId="left"
              dataKey="customers"
              name="New Customers"
              type="monotone"
              stroke="hsl(142.1 70.6% 45.3%)"
              fill="url(#customersGradient)"
              strokeWidth={2}
            />
            <Area
              yAxisId="left"
              dataKey="transactions"
              name="Transactions"
              type="monotone"
              stroke="hsl(217.2 91.2% 59.8%)"
              fill="url(#transactionsGradient)"
              strokeWidth={2}
            />
            <Bar
              yAxisId="right"
              dataKey="points_issued"
              name="Points Issued"
              fill="hsl(271.5 81.3% 55.8%)"
              fillOpacity={0.8}
              radius={[2, 2, 0, 0]}
            />
            <Bar
              yAxisId="right"
              dataKey="points_redeemed"
              name="Points Redeemed"
              fill="hsl(0 84.2% 60.2%)"
              fillOpacity={0.8}
              radius={[2, 2, 0, 0]}
            />
            <ChartLegend content={<ChartLegendContent />} />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
