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
  Users,
  Building2,
  Gift,
  TrendingUp,
  TrendingDown,
  Activity,
  DollarSign,
  ArrowLeft,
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

interface SuperadminDashboardProps {
  onBack: () => void;
}

// Mock data - in real app this would come from APIs
const mockSystemMetrics = {
  totalUsers: 15420,
  totalMerchants: 342,
  totalTransactions: 89650,
  totalPointsIssued: 2450000,
  totalPointsRedeemed: 1890000,
  activeRewards: 156,
  pendingRedemptions: 23,
  systemRevenue: 125000,
};

const mockTrendData = [
  {
    date: "2025-01-01",
    users: 12000,
    merchants: 280,
    transactions: 65000,
    points: 1800000,
  },
  {
    date: "2025-01-08",
    users: 13200,
    merchants: 295,
    transactions: 72000,
    points: 2000000,
  },
  {
    date: "2025-01-15",
    users: 14100,
    merchants: 315,
    transactions: 78000,
    points: 2200000,
  },
  {
    date: "2025-01-22",
    users: 14800,
    merchants: 328,
    transactions: 84000,
    points: 2350000,
  },
  {
    date: "2025-01-29",
    users: 15420,
    merchants: 342,
    transactions: 89650,
    points: 2450000,
  },
];

const mockMerchantData = [
  { name: "Retail", value: 45, count: 154 },
  { name: "Food & Beverage", value: 30, count: 103 },
  { name: "Services", value: 15, count: 51 },
  { name: "Entertainment", value: 10, count: 34 },
];

const mockRecentTransactions = [
  {
    id: "TXN-001",
    merchant: "Coffee Shop A",
    customer: "John Doe",
    type: "Earn",
    points: 150,
    amount: "$15.00",
    status: "Completed",
    date: "2025-01-15",
  },
  {
    id: "TXN-002",
    merchant: "Restaurant B",
    customer: "Jane Smith",
    type: "Redeem",
    points: -500,
    amount: "$25.00",
    status: "Completed",
    date: "2025-01-15",
  },
  {
    id: "TXN-003",
    merchant: "Retail Store C",
    customer: "Bob Wilson",
    type: "Earn",
    points: 300,
    amount: "$30.00",
    status: "Pending",
    date: "2025-01-15",
  },
  {
    id: "TXN-004",
    merchant: "Spa D",
    customer: "Alice Brown",
    type: "Redeem",
    points: -1000,
    amount: "$50.00",
    status: "Completed",
    date: "2025-01-14",
  },
  {
    id: "TXN-005",
    merchant: "Bookstore E",
    customer: "Charlie Davis",
    type: "Earn",
    points: 75,
    amount: "$7.50",
    status: "Completed",
    date: "2025-01-14",
  },
];

const mockTopMerchants = [
  {
    name: "Coffee Shop A",
    transactions: 1250,
    points: 125000,
    revenue: "$12,500",
    growth: 15.2,
  },
  {
    name: "Restaurant B",
    transactions: 980,
    points: 98000,
    revenue: "$19,600",
    growth: 8.7,
  },
  {
    name: "Retail Store C",
    transactions: 875,
    points: 87500,
    revenue: "$26,250",
    growth: -2.1,
  },
  {
    name: "Spa D",
    transactions: 650,
    points: 65000,
    revenue: "$32,500",
    growth: 22.4,
  },
  {
    name: "Bookstore E",
    transactions: 420,
    points: 42000,
    revenue: "$8,400",
    growth: 5.8,
  },
];

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
];

export function SuperadminDashboard({ onBack }: SuperadminDashboardProps) {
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
                <h1 className="text-2xl font-bold">Superadmin Dashboard</h1>
                <p className="text-muted-foreground">
                  System-wide loyalty program analytics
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
                filename="superadmin-report"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Users"
            value={mockSystemMetrics.totalUsers.toLocaleString()}
            description="Active customers"
            icon={Users}
            trend={{ value: 12.5, isPositive: true }}
          />
          <MetricCard
            title="Total Merchants"
            value={mockSystemMetrics.totalMerchants.toLocaleString()}
            description="Active businesses"
            icon={Building2}
            trend={{ value: 8.2, isPositive: true }}
          />
          <MetricCard
            title="Total Transactions"
            value={mockSystemMetrics.totalTransactions.toLocaleString()}
            description="All time"
            icon={Activity}
            trend={{ value: 15.7, isPositive: true }}
          />
          <MetricCard
            title="System Revenue"
            value={`$${mockSystemMetrics.systemRevenue.toLocaleString()}`}
            description="This period"
            icon={DollarSign}
            trend={{ value: 9.3, isPositive: true }}
          />
        </div>

        {/* Points Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <MetricCard
            title="Points Issued"
            value={mockSystemMetrics.totalPointsIssued.toLocaleString()}
            description="Total points earned by customers"
            icon={TrendingUp}
            className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800"
          />
          <MetricCard
            title="Points Redeemed"
            value={mockSystemMetrics.totalPointsRedeemed.toLocaleString()}
            description="Total points used"
            icon={TrendingDown}
            className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800"
          />
          <MetricCard
            title="Points Outstanding"
            value={(
              mockSystemMetrics.totalPointsIssued -
              mockSystemMetrics.totalPointsRedeemed
            ).toLocaleString()}
            description="Available for redemption"
            icon={Gift}
            className="bg-purple-50 dark:bg-purple-950/20 border-purple-200 dark:border-purple-800"
          />
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="merchants">Merchants</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Growth Trends */}
              <Card>
                <CardHeader>
                  <CardTitle>Growth Trends</CardTitle>
                  <CardDescription>System growth over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      users: { label: "Users", color: "hsl(var(--chart-1))" },
                      merchants: {
                        label: "Merchants",
                        color: "hsl(var(--chart-2))",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockTrendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="users"
                          stroke="hsl(var(--chart-1))"
                          strokeWidth={2}
                        />
                        <Line
                          type="monotone"
                          dataKey="merchants"
                          stroke="hsl(var(--chart-2))"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              {/* Merchant Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Merchant Categories</CardTitle>
                  <CardDescription>
                    Distribution by business type
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      retail: { label: "Retail", color: "hsl(var(--chart-1))" },
                      food: {
                        label: "Food & Beverage",
                        color: "hsl(var(--chart-2))",
                      },
                      services: {
                        label: "Services",
                        color: "hsl(var(--chart-3))",
                      },
                      entertainment: {
                        label: "Entertainment",
                        color: "hsl(var(--chart-4))",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={mockMerchantData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, value }) => `${name}: ${value}%`}
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {mockMerchantData.map((entry, index) => (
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

          <TabsContent value="merchants" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Merchants</CardTitle>
                <CardDescription>
                  Merchants ranked by transaction volume
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Merchant</TableHead>
                      <TableHead>Transactions</TableHead>
                      <TableHead>Points Issued</TableHead>
                      <TableHead>Revenue</TableHead>
                      <TableHead>Growth</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockTopMerchants.map((merchant) => (
                      <TableRow key={merchant.name}>
                        <TableCell className="font-medium">
                          {merchant.name}
                        </TableCell>
                        <TableCell>
                          {merchant.transactions.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          {merchant.points.toLocaleString()}
                        </TableCell>
                        <TableCell>{merchant.revenue}</TableCell>
                        <TableCell>
                          <div
                            className={`flex items-center gap-1 ${
                              merchant.growth >= 0
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {merchant.growth >= 0 ? (
                              <TrendingUp className="h-4 w-4" />
                            ) : (
                              <TrendingDown className="h-4 w-4" />
                            )}
                            {Math.abs(merchant.growth)}%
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
                <CardDescription>Latest system-wide activity</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Transaction ID</TableHead>
                      <TableHead>Merchant</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Points</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTransactions.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-mono text-sm">
                          {transaction.id}
                        </TableCell>
                        <TableCell>{transaction.merchant}</TableCell>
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
                          <Badge
                            variant={
                              transaction.status === "Completed"
                                ? "default"
                                : "outline"
                            }
                          >
                            {transaction.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{transaction.date}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Transaction Volume</CardTitle>
                  <CardDescription>Daily transaction trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      transactions: {
                        label: "Transactions",
                        color: "hsl(var(--chart-1))",
                      },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={mockTrendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Bar
                          dataKey="transactions"
                          fill="hsl(var(--chart-1))"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Points Activity</CardTitle>
                  <CardDescription>Points issued over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ChartContainer
                    config={{
                      points: { label: "Points", color: "hsl(var(--chart-2))" },
                    }}
                    className="h-[300px]"
                  >
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={mockTrendData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Line
                          type="monotone"
                          dataKey="points"
                          stroke="hsl(var(--chart-2))"
                          strokeWidth={2}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </ChartContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
