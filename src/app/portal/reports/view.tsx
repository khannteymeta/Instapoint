// "use client";

// import { Suspense, useEffect } from "react";
// import { Users, Store } from "lucide-react";
// import {
//   Card,
//   CardAction,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import RegistrationsChart from "./registrations-chart";
// import MetricCard from "./metric-card";
// import RecentList from "./recent-list";
// import { useQuery } from "@tanstack/react-query";
// import { QueryKeys } from "@/data/query_keys";
// import { DashboardAPI } from "@/data/backoffice/dashboard";
// import { useAppContext } from "@/contexts/AppContext";
// import { formatDateTimeToISO } from "@/lib/utils";

// import { Skeleton } from "@/components/ui/skeleton";
// import React from "react";
// import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import { useIsMobile } from "@/hooks/use-mobile";

// function SkeletonDashboard() {
//   return (
//     <main className="flex-1">
//       <div className="mx-auto w-full max-w-7xl p-4 md:px-8">
//         <section className="grid gap-4 md:gap-6 md:grid-cols-2">
//           <Skeleton className="h-24 w-full" />
//           <Skeleton className="h-24 w-full" />
//         </section>

//         <section className="mt-6 md:mt-8">
//           <Card>
//             <CardHeader>
//               <CardTitle>Registrations (Last 7 days)</CardTitle>
//               <CardDescription>Daily new accounts by type</CardDescription>
//             </CardHeader>
//             <CardContent className="pt-2">
//               <Skeleton className="h-64 w-full" />
//             </CardContent>
//           </Card>
//         </section>

//         <section className="mt-6 md:mt-8 grid gap-4 md:gap-6 md:grid-cols-2">
//           <Card>
//             <CardHeader>
//               <CardTitle>Recently Registered Merchants</CardTitle>
//               <CardDescription>Loading...</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Skeleton className="h-48 w-full" />
//             </CardContent>
//           </Card>

//           <Card>
//             <CardHeader>
//               <CardTitle>Recently Registered Users</CardTitle>
//               <CardDescription>Loading...</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Skeleton className="h-48 w-full" />
//             </CardContent>
//           </Card>
//         </section>
//       </div>
//     </main>
//   );
// }

// export default function View() {
//   const { setTitle } = useAppContext();
//   const isMobile = useIsMobile();
//   const [timeRange, setTimeRange] = React.useState("90d");

//   const query = useQuery({
//     queryKey: [QueryKeys.bo.dashboard_analytics],
//     queryFn: () => DashboardAPI.getAnalytics(),
//   });

//   useEffect(() => {
//     setTitle && setTitle("Analytics Dashboard");
//   }, []);

//   useEffect(() => {
//     if (isMobile) {
//       setTimeRange("7d");
//     }
//   }, [isMobile]);

//   const data = query.data;
//   if (query.isLoading) {
//     return <SkeletonDashboard />;
//   }

//   return (
//     <main className="flex-1">
//       <div className="mx-auto w-full max-w-7xl p-4 md:px-8">
//         <section className="grid gap-4 md:gap-6 md:grid-cols-2">
//           <MetricCard
//             title="Total Merchants"
//             description="Month-over-month"
//             total={data?.merchants.total ?? 0}
//             current={data?.merchants.this_month ?? 0}
//             last={data?.merchants.last_month ?? 0}
//             changePct={
//               data?.merchants.this_month && data?.merchants.last_month
//                 ? ((data.merchants.this_month - data.merchants.last_month) /
//                     data.merchants.last_month) *
//                   100
//                 : 0
//             }
//             icon={Store}
//           />
//           <MetricCard
//             title="Total Users"
//             description="Month-over-month"
//             total={data?.users?.total ?? 0}
//             current={data?.users?.this_month ?? 0}
//             last={data?.users?.last_month ?? 0}
//             changePct={
//               data?.users?.this_month && data?.users?.last_month
//                 ? ((data.users.this_month - data.users.last_month) /
//                     data.users.last_month) *
//                   100
//                 : 0
//             }
//             icon={Users}
//           />
//         </section>

//         <section className="mt-6 md:mt-8">
//           <Card>
//             <CardHeader>
//               <CardTitle>Registrations (Last 7 days)</CardTitle>
//               <CardDescription>Daily new accounts by type</CardDescription>
//               <CardAction>
//                 <ToggleGroup
//                   type="single"
//                   value={timeRange}
//                   onValueChange={setTimeRange}
//                   variant="outline"
//                   className="hidden *:data-[slot=toggle-group-item]:!px-4 @[767px]/card:flex"
//                 >
//                   <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
//                   <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
//                   <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
//                 </ToggleGroup>
//                 <Select value={timeRange} onValueChange={setTimeRange}>
//                   <SelectTrigger
//                     className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
//                     size="sm"
//                     aria-label="Select a value"
//                   >
//                     <SelectValue placeholder="Last 3 months" />
//                   </SelectTrigger>
//                   <SelectContent className="rounded-xl">
//                     <SelectItem value="90d" className="rounded-lg">
//                       Last 3 months
//                     </SelectItem>
//                     <SelectItem value="30d" className="rounded-lg">
//                       Last 30 days
//                     </SelectItem>
//                     <SelectItem value="7d" className="rounded-lg">
//                       Last 7 days
//                     </SelectItem>
//                   </SelectContent>
//                 </Select>
//               </CardAction>
//             </CardHeader>
//             <CardContent className="pt-2">
//               <Suspense fallback={<div className="h-64 rounded-md bg-muted" />}>
//                 <RegistrationsChart
//                   data={data?.timeseries?.map((point) => ({
//                     date: formatDateTimeToISO(point.date, false),
//                     merchants: point.merchants,
//                     users: point.users,
//                   }))}
//                   className="aspect-[16/4] w-full"
//                 />
//               </Suspense>
//             </CardContent>
//           </Card>
//         </section>

//         <section className="mt-6 md:mt-8 grid gap-4 md:gap-6 md:grid-cols-2">
//           <Card>
//             <CardHeader>
//               <CardTitle>Recently Registered Merchants</CardTitle>
//               {(data?.recent.merchants.length ?? 0) > 0 && (
//                 <CardDescription>
//                   Newest {data?.recent.merchants.length ?? 0} merchants
//                 </CardDescription>
//               )}
//             </CardHeader>
//             <CardContent>
//               <RecentList
//                 items={data?.recent.merchants ?? []}
//                 emptyLabel="No recent merchants"
//               />
//             </CardContent>
//           </Card>
//           <Card>
//             <CardHeader>
//               <CardTitle>Recently Registered Users</CardTitle>
//               {(data?.recent.users.length ?? 0) > 0 && (
//                 <CardDescription>
//                   Newest {data?.recent.users.length ?? 0} users
//                 </CardDescription>
//               )}
//             </CardHeader>
//             <CardContent>
//               <RecentList
//                 items={data?.recent.users}
//                 emptyLabel="No recent users"
//               />
//             </CardContent>
//           </Card>
//         </section>
//       </div>
//     </main>
//   );
// }
