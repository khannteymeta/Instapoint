"use client";

import { useState, useMemo, useEffect } from "react";
import { useAppContext } from "@/contexts/AppContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { DateFilter } from "./date-filter";
import { ExportButton } from "./export-button";
import MetricCard from "./metric-card";
import {
  Users,
  Gift,
  TrendingUp,
  DollarSign,
  ShoppingBag,
  Repeat,
  Award,
  Target,
} from "lucide-react";
import { subDays } from "date-fns";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/report_dashboard/chart";

// Mock data for business-specific metrics
const mockBusinessMetrics = {
  totalCustomers: 1250,
  activeCustomers: 890,
  totalPointsIssued: 125000,
  totalPointsRedeemed: 89000,
  totalRewards: 15,
  activeRewards: 12,
  averageOrderValue: 45.5,
  loyaltyRevenue: 15600,
  customerRetention: 78.5,
  repeatCustomers: 65.2,
};

const mockCustomerTrends = [
  { date: "2025-01-01", customers: 1100, points: 95000, revenue: 12000 },
  { date: "2025-01-08", customers: 1150, points: 105000, revenue: 13200 },
  { date: "2025-01-15", customers: 1200, points: 115000, revenue: 14100 },
  { date: "2025-01-22", customers: 1225, points: 120000, revenue: 15000 },
  { date: "2025-01-29", customers: 1250, points: 125000, revenue: 15600 },
];

const mockRewardPerformance = [
  { name: "10% Off Next Purchase", redeemed: 45, issued: 120, rate: 37.5 },
  { name: "Free Coffee", redeemed: 38, issued: 80, rate: 47.5 },
  { name: "Buy 2 Get 1 Free", redeemed: 22, issued: 60, rate: 36.7 },
  { name: "Free Dessert", redeemed: 15, issued: 40, rate: 37.5 },
  { name: "VIP Access", redeemed: 8, issued: 20, rate: 40.0 },
];

const mockCustomerSegments = [
  { name: "VIP Customers", value: 15, count: 188, avgSpend: 125 },
  { name: "Regular Customers", value: 35, count: 438, avgSpend: 65 },
  { name: "New Customers", value: 30, count: 375, avgSpend: 35 },
  { name: "Inactive Customers", value: 20, count: 249, avgSpend: 15 },
];

const mockRecentTransactions = [
  {
    id: "TXN-B001",
    customer: "Sarah Johnson",
    type: "Earn",
    points: 225,
    amount: "$22.50",
    reward: null,
    date: "2025-01-15",
  },
  {
    id: "TXN-B002",
    customer: "Mike Chen",
    type: "Redeem",
    points: -500,
    amount: "$25.00",
    reward: "10% Off Next Purchase",
    date: "2025-01-15",
  },
  {
    id: "TXN-B003",
    customer: "Emma Davis",
    type: "Earn",
    points: 180,
    amount: "$18.00",
    reward: null,
    date: "2025-01-15",
  },
  {
    id: "TXN-B004",
    customer: "Tom Wilson",
    type: "Redeem",
    points: -300,
    amount: "$15.00",
    reward: "Free Coffee",
    date: "2025-01-14",
  },
  {
    id: "TXN-B005",
    customer: "Lisa Brown",
    type: "Earn",
    points: 95,
    amount: "$9.50",
    reward: null,
    date: "2025-01-14",
  },
];

const mockTopCustomers = [
  {
    name: "Sarah Johnson",
    visits: 45,
    points: 4500,
    spent: "$562.50",
    tier: "VIP",
  },
  {
    name: "Mike Chen",
    visits: 38,
    points: 3800,
    spent: "$475.00",
    tier: "VIP",
  },
  {
    name: "Emma Davis",
    visits: 32,
    points: 3200,
    spent: "$400.00",
    tier: "Regular",
  },
  {
    name: "Tom Wilson",
    visits: 28,
    points: 2800,
    spent: "$350.00",
    tier: "Regular",
  },
  {
    name: "Lisa Brown",
    visits: 25,
    points: 2500,
    spent: "$312.50",
    tier: "Regular",
  },
];

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
];

const chartConfig = {
  customers: {
    label: "Customers",
    color: "hsl(var(--chart-1))",
  },
  points: {
    label: "Points",
    color: "hsl(var(--chart-2))",
  },
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-3))",
  },
};

export default function BusinessReportDashboard() {
  const { setTitle } = useAppContext();

  const [dateRange, setDateRange] = useState({
    from: subDays(new Date(), 30),
    to: new Date(),
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("Business Reports");
    }
  }, []);

  const filteredTransactions = useMemo(() => {
    return mockRecentTransactions.filter((transaction) => {
      const transactionDate = new Date(transaction.date);
      return (
        transactionDate >= dateRange.from && transactionDate <= dateRange.to
      );
    });
  }, [dateRange]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Business Dashboard</h1>
              <p className="text-muted-foreground">
                Monitor your loyalty program performance and customer engagement
              </p>
            </div>
            <div className="flex items-center gap-2">
              <DateFilter
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
              />
              <ExportButton
                data={filteredTransactions}
                filename="business-analytics"
                disabled={filteredTransactions.length === 0}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Total Customers"
                description="All registered customers"
                total={mockBusinessMetrics.totalCustomers}
                current={185}
                last={168}
                changePct={10.1}
                icon={Users}
              />
              <MetricCard
                title="Active Customers"
                description="Customers this month"
                total={mockBusinessMetrics.activeCustomers}
                current={890}
                last={834}
                changePct={6.7}
                icon={TrendingUp}
              />
              <MetricCard
                title="Points Issued"
                description="Total points awarded"
                total={mockBusinessMetrics.totalPointsIssued}
                current={12500}
                last={11200}
                changePct={11.6}
                icon={Gift}
              />
              <MetricCard
                title="Loyalty Revenue"
                description="Revenue from loyalty program"
                total={mockBusinessMetrics.loyaltyRevenue}
                current={1560}
                last={1440}
                changePct={8.3}
                icon={DollarSign}
              />
            </div>

            {/* Customer Trends Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Customer & Revenue Trends</CardTitle>
                <CardDescription>
                  Growth trends over the last 30 days
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={mockCustomerTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="customers"
                        stroke="var(--color-customers)"
                        strokeWidth={2}
                        name="Customers"
                      />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="var(--color-revenue)"
                        strokeWidth={2}
                        name="Revenue ($)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Customer Segments */}
            <div className="grid gap-6 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Customer Segments</CardTitle>
                  <CardDescription>
                    Distribution by customer tier
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={mockCustomerSegments}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}%`}
                        >
                          {mockCustomerSegments.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <ChartTooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Top Customers</CardTitle>
                  <CardDescription>
                    Most valuable loyalty program members
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockTopCustomers.map((customer, index) => (
                      <div
                        key={customer.name}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{customer.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {customer.visits} visits • {customer.points}{" "}
                              points
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{customer.spent}</p>
                          <Badge
                            variant={
                              customer.tier === "VIP" ? "default" : "secondary"
                            }
                          >
                            {customer.tier}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            {/* Additional Analytics Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Avg. Order Value"
                description="Per transaction"
                total={mockBusinessMetrics.averageOrderValue}
                current={45.5}
                last={42.3}
                changePct={7.6}
                icon={ShoppingBag}
              />
              <MetricCard
                title="Customer Retention"
                description="Monthly retention rate"
                total={mockBusinessMetrics.customerRetention}
                current={78.5}
                last={75.2}
                changePct={4.4}
                icon={Repeat}
              />
              <MetricCard
                title="Active Rewards"
                description="Currently available"
                total={mockBusinessMetrics.activeRewards}
                current={12}
                last={10}
                changePct={20.0}
                icon={Award}
              />
              <MetricCard
                title="Redemption Rate"
                description="Points redeemed vs issued"
                total={71.2}
                current={71.2}
                last={68.9}
                changePct={3.3}
                icon={Target}
              />
            </div>

            {/* Reward Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Reward Performance</CardTitle>
                <CardDescription>
                  Redemption rates by reward type
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockRewardPerformance}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <ChartTooltip />
                      <Bar
                        dataKey="rate"
                        fill="hsl(var(--chart-1))"
                        name="Redemption Rate %"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>Latest customer activity</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Points</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Reward</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-medium">
                          {transaction.customer}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              transaction.type === "Earn"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {transaction.type}
                          </Badge>
                        </TableCell>
                        <TableCell
                          className={
                            transaction.points > 0
                              ? "text-green-600"
                              : "text-red-600"
                          }
                        >
                          {transaction.points > 0 ? "+" : ""}
                          {transaction.points}
                        </TableCell>
                        <TableCell>{transaction.amount}</TableCell>
                        <TableCell>{transaction.reward || "—"}</TableCell>
                        <TableCell>{transaction.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
