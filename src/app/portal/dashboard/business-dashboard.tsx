"use client";

import { Suspense, useEffect } from "react";
import { Users, Gift, Coins, TrendingUp } from "lucide-react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import BusinessRegistrationsChart from "./business-registrations-chart";
import MetricCard from "./metric-card";
import BusinessRecentList from "./business-recent-list";
import { useQuery } from "@tanstack/react-query";
import { QueryKeys } from "@/data/query_keys";
import { BusinessDashboardAPI } from "@/data/business/dashboard";
import { useAppContext } from "@/contexts/AppContext";
import { formatDateTimeToISO } from "@/lib/utils";

import { Skeleton } from "@/components/ui/skeleton";
import React from "react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useIsMobile } from "@/hooks/use-mobile";

function SkeletonBusinessDashboard() {
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-7xl p-4 md:px-8">
        <section className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </section>

        <section className="mt-6 md:mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Business Activity (Last 7 days)</CardTitle>
              <CardDescription>
                Daily customer activity and transactions
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-2">
              <Skeleton className="h-64 w-full" />
            </CardContent>
          </Card>
        </section>

        <section className="mt-6 md:mt-8 grid gap-4 md:gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Customers</CardTitle>
              <CardDescription>Loading...</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-48 w-full" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Loading...</CardDescription>
            </CardHeader>
            <CardContent>
              <Skeleton className="h-48 w-full" />
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}

export default function BusinessDashboard() {
  const { setTitle } = useAppContext();
  const isMobile = useIsMobile();
  const [timeRange, setTimeRange] = React.useState("90d");

  const query = useQuery({
    queryKey: [QueryKeys.bs.dashboard_analytics],
    queryFn: () => BusinessDashboardAPI.getStats(),
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("Business Dashboard");
    }
  }, []);

  useEffect(() => {
    if (isMobile) {
      setTimeRange("7d");
    }
  }, [isMobile]);

  const data = query.data;
  if (query.isLoading) {
    return <SkeletonBusinessDashboard />;
  }

  console.log("data", data);
  return (
    <main className="flex-1">
      <div className="mx-auto w-full max-w-7xl p-4 md:px-8">
        <section className="grid gap-4 md:gap-6 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            title="Total Customers"
            description="Month-over-month"
            title_current="This month"
            title_last="Last month"
            total={data?.customers.total ?? 0}
            current={data?.customers.this_month ?? 0}
            last={data?.customers.last_month ?? 0}
            changePct={
              data?.customers.this_month && data?.customers.last_month
                ? ((data.customers.this_month - data.customers.last_month) /
                    data.customers.last_month) *
                  100
                : 0
            }
            icon={Users}
          />
          <MetricCard
            title="Total Rewards"
            description="Available rewards"
            title_current="This month"
            title_last="Last month"
            total={data?.rewards?.total ?? 0}
            current={data?.rewards?.this_month ?? 0}
            last={data?.rewards?.last_month ?? 0}
            changePct={
              data?.rewards?.this_month && data?.rewards?.last_month
                ? ((data.rewards.this_month - data.rewards.last_month) /
                    data.rewards.last_month) *
                  100
                : 0
            }
            icon={Gift}
          />

          <MetricCard
            title="Points Balance"
            description="Current vs Redeemed points"
            title_current="Current"
            title_last="Redeemed"
            total={data?.points?.total_issued ?? 0}
            current={data?.points?.balance ?? 0}
            last={data?.points?.total_redeemed ?? 0}
            changePct={null}
            icon={Coins}
          />
          <MetricCard
            title="Transactions"
            description="Total value"
            title_current="This month"
            title_last="Last month"
            total={data?.transactions?.total ?? 0}
            current={data?.transactions?.this_month ?? 0}
            last={data?.transactions?.last_month ?? 0}
            changePct={
              data?.transactions?.this_month && data?.transactions?.last_month
                ? ((data.transactions.this_month -
                    data.transactions.last_month) /
                    data.transactions.last_month) *
                  100
                : 0
            }
            icon={TrendingUp}
          />
        </section>

        <section className="mt-6 md:mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Business Activity (Last 7 days)</CardTitle>
              <CardDescription>
                Daily customer registrations, transactions and points activity
              </CardDescription>
              <CardAction>
                <ToggleGroup
                  type="single"
                  value={timeRange}
                  onValueChange={setTimeRange}
                  variant="outline"
                  className="hidden *:data-[slot=toggle-group-item]:!px-4 @[767px]/card:flex"
                >
                  <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
                  <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
                  <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
                </ToggleGroup>
                <Select value={timeRange} onValueChange={setTimeRange}>
                  <SelectTrigger
                    className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
                    size="sm"
                    aria-label="Select a value"
                  >
                    <SelectValue placeholder="Last 3 months" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl">
                    <SelectItem value="90d" className="rounded-lg">
                      Last 3 months
                    </SelectItem>
                    <SelectItem value="30d" className="rounded-lg">
                      Last 30 days
                    </SelectItem>
                    <SelectItem value="7d" className="rounded-lg">
                      Last 7 days
                    </SelectItem>
                  </SelectContent>
                </Select>
              </CardAction>
            </CardHeader>
            <CardContent className="pt-2">
              <Suspense fallback={<div className="h-64 rounded-md bg-muted" />}>
                <BusinessRegistrationsChart
                  data={data?.timeseries?.map((point) => ({
                    date: formatDateTimeToISO(point.date, false),
                    customers: point.customers,
                    transactions: point.transactions,
                    points_issued: point.points_issued,
                    points_redeemed: point.points_redeemed,
                  }))}
                  className="aspect-[16/4] w-full"
                />
              </Suspense>
            </CardContent>
          </Card>
        </section>

        <section className="mt-6 md:mt-8 grid gap-4 md:gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Recent Customers</CardTitle>
              {(data?.recent?.customers?.length ?? 0) > 0 && (
                <CardDescription>
                  Newest {data?.recent?.customers?.length ?? 0} customers
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              {(data?.recent?.customers?.length ?? 0) > 0 && (
                <BusinessRecentList
                  items={data?.recent.customers ?? []}
                  type="customers"
                  emptyLabel="No recent customers"
                />
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              {(data?.recent?.transactions?.length ?? 0) > 0 && (
                <CardDescription>
                  Latest {data?.recent?.transactions?.length ?? 0} transactions
                </CardDescription>
              )}
            </CardHeader>
            <CardContent>
              {(data?.recent?.transactions?.length ?? 0) > 0 && (
                <BusinessRecentList
                  items={data?.recent?.transactions ?? []}
                  type="transactions"
                  emptyLabel="No recent transactions"
                />
              )}
            </CardContent>
          </Card>
        </section>
      </div>
    </main>
  );
}
