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
import { Progress } from "@/components/ui/progress";
import { DateFilter } from "./date-filter";
import { ExportButton } from "./export-button";
import MetricCard from "./metric-card";
import {
  Building,
  Users,
  DollarSign,
  Target,
  Globe,
  BarChart3,
  Activity,
} from "lucide-react";
import { subDays } from "date-fns";
import {
  Pie,
  PieChart,
  Cell,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  Area,
  AreaChart,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/report_dashboard/chart";

// Mock data for system-wide metrics
const mockSystemMetrics = {
  totalMerchants: 48,
  activeMerchants: 42,
  totalCustomers: 15420,
  activeCustomers: 12650,
  totalPointsIssued: 2850000,
  totalPointsRedeemed: 1920000,
  totalRevenue: 485600,
  systemUptime: 99.8,
  averageResponseTime: 245,
  totalTransactions: 89500,
};

const mockMerchantGrowth = [
  { date: "2024-10", merchants: 35, customers: 8500, revenue: 325000 },
  { date: "2024-11", merchants: 39, customers: 11200, revenue: 385000 },
  { date: "2024-12", merchants: 44, customers: 13800, revenue: 425000 },
  { date: "2025-01", merchants: 48, customers: 15420, revenue: 485600 },
];

// const mockRegionalData = [
//   { region: "North America", merchants: 18, customers: 6840, revenue: 185400 },
//   { region: "Europe", customers: 4620, merchants: 15, revenue: 145200 },
//   { region: "Asia Pacific", customers: 2890, merchants: 10, revenue: 98500 },
//   { region: "Latin America", customers: 1070, merchants: 5, revenue: 56500 },
// ];

const mockTopMerchants = [
  {
    name: "Coffee Corner",
    customers: 1250,
    transactions: 8950,
    revenue: 45600,
    growth: 15.2,
  },
  {
    name: "Fashion Hub",
    customers: 980,
    transactions: 6420,
    revenue: 38200,
    growth: 12.8,
  },
  {
    name: "Tech Store",
    customers: 890,
    transactions: 5680,
    revenue: 34500,
    growth: 18.5,
  },
  {
    name: "Food Palace",
    customers: 745,
    transactions: 4920,
    revenue: 28900,
    growth: 9.3,
  },
  {
    name: "Fitness Pro",
    customers: 620,
    transactions: 3850,
    revenue: 22100,
    growth: 22.1,
  },
];

const mockMerchantStatus = [
  { name: "Active", value: 42, color: "hsl(var(--chart-1))" },
  { name: "Inactive", value: 4, color: "hsl(var(--chart-2))" },
  { name: "Pending", value: 2, color: "hsl(var(--chart-3))" },
];

const mockSystemHealth = [
  { metric: "API Response Time", value: 245, target: 300, status: "good" },
  {
    metric: "Database Performance",
    value: 95,
    target: 90,
    status: "excellent",
  },
  { metric: "Error Rate", value: 0.2, target: 1.0, status: "excellent" },
  { metric: "Cache Hit Rate", value: 88, target: 85, status: "good" },
  { metric: "Queue Processing", value: 92, target: 90, status: "good" },
];

const mockRecentActivity = [
  {
    id: "ACT-001",
    type: "Merchant Registration",
    merchant: "New Cafe Downtown",
    details: "Account created and verified",
    timestamp: "2025-01-15 14:30",
  },
  {
    id: "ACT-002",
    type: "Large Transaction",
    merchant: "Fashion Hub",
    details: "Customer earned 2,500 points",
    timestamp: "2025-01-15 13:45",
  },
  {
    id: "ACT-003",
    type: "System Alert",
    merchant: "System",
    details: "High transaction volume detected",
    timestamp: "2025-01-15 12:20",
  },
  {
    id: "ACT-004",
    type: "Reward Campaign",
    merchant: "Coffee Corner",
    details: "Holiday promotion launched",
    timestamp: "2025-01-15 11:15",
  },
];

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
];

const chartConfig = {
  merchants: {
    label: "Merchants",
    color: "hsl(var(--chart-1))",
  },
  customers: {
    label: "Customers",
    color: "hsl(var(--chart-2))",
  },
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-3))",
  },
};

export default function SuperadminDashboard() {
  const { setTitle } = useAppContext();

  const [dateRange, setDateRange] = useState({
    from: subDays(new Date(), 30),
    to: new Date(),
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("System Analytics");
    }
  }, []);

  const filteredActivity = useMemo(() => {
    return mockRecentActivity.filter((activity) => {
      const activityDate = new Date(activity.timestamp);
      return activityDate >= dateRange.from && activityDate <= dateRange.to;
    });
  }, [dateRange]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">System Analytics</h1>
              <p className="text-muted-foreground">
                Monitor platform performance and merchant ecosystem health
              </p>
            </div>
            <div className="flex items-center gap-2">
              <DateFilter
                dateRange={dateRange}
                onDateRangeChange={setDateRange}
              />
              <ExportButton
                data={filteredActivity}
                filename="system-analytics"
                disabled={filteredActivity.length === 0}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="merchants">Merchants</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* System Overview Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="Total Merchants"
                description="Active business partners"
                total={mockSystemMetrics.totalMerchants}
                current={48}
                last={44}
                changePct={9.1}
                icon={Building}
              />
              <MetricCard
                title="Total Customers"
                description="Platform-wide users"
                total={mockSystemMetrics.totalCustomers}
                current={15420}
                last={13800}
                changePct={11.7}
                icon={Users}
              />
              <MetricCard
                title="Total Transactions"
                description="All-time platform activity"
                total={mockSystemMetrics.totalTransactions}
                current={89500}
                last={82300}
                changePct={8.7}
                icon={Activity}
              />
              <MetricCard
                title="Platform Revenue"
                description="Total ecosystem value"
                total={mockSystemMetrics.totalRevenue}
                current={485600}
                last={425000}
                changePct={14.3}
                icon={DollarSign}
              />
            </div>

            {/* Growth Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Platform Growth Trends</CardTitle>
                <CardDescription>
                  Monthly growth across key metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockMerchantGrowth}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="merchants"
                        stackId="1"
                        stroke="var(--color-merchants)"
                        fill="var(--color-merchants)"
                        name="Merchants"
                      />
                      <Area
                        type="monotone"
                        dataKey="customers"
                        stackId="2"
                        stroke="var(--color-customers)"
                        fill="var(--color-customers)"
                        name="Customers (x100)"
                        data={mockMerchantGrowth.map((d) => ({
                          ...d,
                          customers: d.customers / 100,
                        }))}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Regional Distribution & Merchant Status */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* <Card>
                <CardHeader>
                  <CardTitle>Regional Distribution</CardTitle>
                  <CardDescription>Customer base by geography</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockRegionalData.map((region) => (
                      <div key={region.region} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{region.region}</span>
                          <span className="text-sm text-muted-foreground">
                            {region.customers.toLocaleString()} customers
                          </span>
                        </div>
                        <Progress
                          value={
                            (region.customers /
                              mockSystemMetrics.totalCustomers) *
                            100
                          }
                          className="h-2"
                        />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{region.merchants} merchants</span>
                          <span>${region.revenue.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card> */}

              <Card>
                <CardHeader>
                  <CardTitle>Merchant Status</CardTitle>
                  <CardDescription>
                    Current merchant distribution
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={mockMerchantStatus}
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          fill="#8884d8"
                          dataKey="value"
                          label={({ name, value }) => `${name}: ${value}`}
                        >
                          {mockMerchantStatus.map((entry, index) => (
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
            </div>
          </TabsContent>

          <TabsContent value="merchants" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Performing Merchants</CardTitle>
                <CardDescription>
                  Highest performing partners on the platform
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Merchant</TableHead>
                      <TableHead>Customers</TableHead>
                      <TableHead>Transactions</TableHead>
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
                          {merchant.customers.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          {merchant.transactions.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          ${merchant.revenue.toLocaleString()}
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              merchant.growth > 15 ? "default" : "secondary"
                            }
                          >
                            +{merchant.growth}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            {/* System Health Metrics */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <MetricCard
                title="System Uptime"
                description="Platform availability"
                total={mockSystemMetrics.systemUptime}
                current={99.8}
                last={99.5}
                changePct={0.3}
                icon={Globe}
              />
              <MetricCard
                title="Response Time"
                description="Average API response (ms)"
                total={mockSystemMetrics.averageResponseTime}
                current={245}
                last={280}
                changePct={-12.5}
                icon={BarChart3}
              />
              <MetricCard
                title="Active Sessions"
                description="Current user sessions"
                total={mockSystemMetrics.activeCustomers}
                current={12650}
                last={11800}
                changePct={7.2}
                icon={Activity}
              />
              <MetricCard
                title="Daily Transactions"
                description="24h transaction volume"
                total={2850}
                current={2850}
                last={2640}
                changePct={8.0}
                icon={Target}
              />
            </div>

            {/* System Health Details */}
            <Card>
              <CardHeader>
                <CardTitle>System Health Monitor</CardTitle>
                <CardDescription>
                  Real-time system performance indicators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockSystemHealth.map((health) => (
                    <div key={health.metric} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{health.metric}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">
                            {health.metric.includes("Time")
                              ? `${health.value}ms`
                              : `${health.value}%`}
                          </span>
                          <Badge
                            variant={
                              health.status === "excellent"
                                ? "default"
                                : health.status === "good"
                                ? "secondary"
                                : "destructive"
                            }
                          >
                            {health.status}
                          </Badge>
                        </div>
                      </div>
                      <Progress
                        value={
                          health.metric.includes("Time")
                            ? Math.max(
                                0,
                                100 - (health.value / health.target) * 100
                              )
                            : (health.value / health.target) * 100
                        }
                        className="h-2"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent System Activity</CardTitle>
                <CardDescription>
                  Latest platform events and alerts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredActivity.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center justify-between border-b pb-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline">{activity.type}</Badge>
                          <span className="font-medium">
                            {activity.merchant}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {activity.details}
                        </p>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {activity.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
