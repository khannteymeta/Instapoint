"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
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
import { MetricCard } from "./metric-card";
import {
  ArrowLeft,
  Users,
  Gift,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Star,
  ShoppingBag,
  Repeat,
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
} from "@/components/ui/chart";

interface BusinessDashboardProps {
  onBack: () => void;
}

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

export function BusinessDashboard({ onBack }: BusinessDashboardProps) {
  const [dateRange, setDateRange] = useState({
    from: subDays(new Date(), 30),
    to: new Date(),
  });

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
            <div className="flex items-center gap-4">
              <Button onClick={onBack} variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold">Business Dashboard</h1>
                <p className="text-muted-foreground">
                  Your loyalty program performance
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <DateFilter
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
              />
              <ExportButton
                data={filteredTransactions}
                filename="business-report"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Key Business Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Customers"
            value={mockBusinessMetrics.totalCustomers.toLocaleString()}
            description={`${mockBusinessMetrics.activeCustomers} active`}
            icon={Users}
            trend={{ value: 8.5, isPositive: true }}
          />
          <MetricCard
            title="Loyalty Revenue"
            value={`$${mockBusinessMetrics.loyaltyRevenue.toLocaleString()}`}
            description="From loyalty program"
            icon={DollarSign}
            trend={{ value: 12.3, isPositive: true }}
          />
          <MetricCard
            title="Avg Order Value"
            value={`$${mockBusinessMetrics.averageOrderValue}`}
            description="Per transaction"
            icon={ShoppingBag}
            trend={{ value: 5.7, isPositive: true }}
          />
          <MetricCard
            title="Customer Retention"
            value={`${mockBusinessMetrics.customerRetention}%`}
            description="Returning customers"
            icon={Repeat}
            trend={{ value: 3.2, isPositive: true }}
          />
        </div>

        {/* Points & Rewards Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            title="Points Issued"
            value={mockBusinessMetrics.totalPointsIssued.toLocaleString()}
            description="To your customers"
            icon={TrendingUp}
            className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
          />
          <MetricCard
            title="Points Redeemed"
            value={mockBusinessMetrics.totalPointsRedeemed.toLocaleString()}
            description="By your customers"
            icon={TrendingDown}
            className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
          />
          <MetricCard
            title="Active Rewards"
            value={`${mockBusinessMetrics.activeRewards}/${mockBusinessMetrics.totalRewards}`}
            description="Available offers"
            icon={Gift}
            className="bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800"
          />
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="customers">Customers</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Customer Growth */}
              <Card>
                <CardHeader>
                  <CardTitle>Customer Growth</CardTitle>
                  <CardDescription>
                    Your customer base over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      customers: {
                        label: "Customers",
                        color: "hsl(var(--chart-1))",
                      },
                      revenue: {
                        label: "Revenue",
                        color: "hsl(var(--chart-2))",
                      },
                    }}
                    className="h-[300px]"
                  >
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
                          stroke="hsl(var(--chart-1))"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="revenue"
                          stroke="hsl(var(--chart-2))"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Customer Segments */}
              <Card>
                <CardHeader>
                  <CardTitle>Customer Segments</CardTitle>
                  <CardDescription>
                    Distribution by customer type
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      vip: { label: "VIP", color: "hsl(var(--chart-1))" },
                      regular: {
                        label: "Regular",
                        color: "hsl(var(--chart-2))",
                      },
                      new: { label: "New", color: "hsl(var(--chart-3))" },
                      inactive: {
                        label: "Inactive",
                        color: "hsl(var(--chart-4))",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={mockCustomerSegments}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {mockCustomerSegments.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                        </Pie>
                        <ChartTooltip content={<ChartTooltipContent />} />
                      </PieChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="customers" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Customers</CardTitle>
                <CardDescription>
                  Your most valuable loyalty program members
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Visits</TableHead>
                      <TableHead>Points Earned</TableHead>
                      <TableHead>Total Spent</TableHead>
                      <TableHead>Tier</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockTopCustomers.map((customer) => (
                      <TableRow key={customer.name}>
                        <TableCell className="font-medium">
                          {customer.name}
                        </TableCell>
                        <TableCell>{customer.visits}</TableCell>
                        <TableCell>
                          {customer.points.toLocaleString()}
                        </TableCell>
                        <TableCell>{customer.spent}</TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              customer.tier === "VIP" ? "default" : "secondary"
                            }
                          >
                            <Star className="h-3 w-3 mr-1" />
                            {customer.tier}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rewards" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Reward Performance</CardTitle>
                <CardDescription>
                  How your rewards are performing
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Reward</TableHead>
                      <TableHead>Redeemed</TableHead>
                      <TableHead>Issued</TableHead>
                      <TableHead>Redemption Rate</TableHead>
                      <TableHead>Performance</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockRewardPerformance.map((reward) => (
                      <TableRow key={reward.name}>
                        <TableCell className="font-medium">
                          {reward.name}
                        </TableCell>
                        <TableCell>{reward.redeemed}</TableCell>
                        <TableCell>{reward.issued}</TableCell>
                        <TableCell>{reward.rate}%</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <div className="w-full bg-secondary rounded-full h-2">
                              <div
                                className="bg-primary h-2 rounded-full"
                                style={{ width: `${reward.rate}%` }}
                              />
                            </div>
                            <span className="text-sm text-muted-foreground min-w-[40px]">
                              {reward.rate}%
                            </span>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Transactions</CardTitle>
                <CardDescription>
                  Latest loyalty program activity
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction ID</TableHead>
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
                        <TableCell className="font-mono text-sm">
                          {transaction.id}
                        </TableCell>
                        <TableCell>{transaction.customer}</TableCell>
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
                        <TableCell>
                          {transaction.reward ? (
                            <Badge variant="outline">
                              {transaction.reward}
                            </Badge>
                          ) : (
                            <span className="text-muted-foreground">-</span>
                          )}
                        </TableCell>
                        <TableCell>{transaction.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Points Activity</CardTitle>
                <CardDescription>
                  Points earned and redeemed over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    points: { label: "Points", color: "hsl(var(--chart-1))" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={mockCustomerTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="points" fill="hsl(var(--chart-1))" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
