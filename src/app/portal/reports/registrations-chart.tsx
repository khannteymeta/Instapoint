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
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import { cn } from "@/lib/utils";

type SeriesPoint = { date: string; merchants: number; users: number };

export type RegistrationsChartProps = {
  data?: SeriesPoint[];
  className?: string;
} & HTMLAttributes<HTMLDivElement>;

const chartConfig = {
  merchants: {
    label: "Merchants",
    color: "hsl(142.1 70.6% 45.3%)", // emerald-500
  },
  users: {
    label: "Users",
    color: "hsl(271.5 81.3% 55.8%)", // purple-500 (not blue)
  },
} satisfies ChartConfig;

export default function RegistrationsChart({
  data = [],
  className,
  ...props
}: RegistrationsChartProps) {
  return (
    <div className={cn("w-full", className)} {...props}>
      <ChartContainer config={chartConfig} className="h-[360px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="merchantsGradient"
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
              <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="hsl(271.5 81.3% 55.8%)"
                  stopOpacity={0.35}
                />
                <stop
                  offset="95%"
                  stopColor="hsl(271.5 81.3% 55.8%)"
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
              dataKey="merchants"
              name="Merchants"
              type="monotone"
              stroke="hsl(142.1 70.6% 45.3%)"
              fill="url(#merchantsGradient)"
              strokeWidth={2}
            />
            <Area
              dataKey="users"
              name="Users"
              type="monotone"
              stroke="hsl(271.5 81.3% 55.8%)"
              fill="url(#usersGradient)"
              strokeWidth={2}
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
}
