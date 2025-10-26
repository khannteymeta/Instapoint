// "use client";
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Users, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";

// export function DashboardAdmin() {
//   const stats = [
//     {
//       title: "Total Businesses owners",
//       value: "50",
//       change: "+12.5%",
//       trend: "up",
//       icon: Users,
//       description: "Active loyalty members",
//     },
//     {
//       title: "Redemption Rate",
//       value: "75%",
//       change: "-2.1%",
//       trend: "down",
//       icon: TrendingUp,
//       description: "Points redeemed vs issued",
//     },
//   ];

//   const topUsers = [
//     { name: "Mike Chen", email: "mike@email.com", points: 12890, tier: "Gold" },
//     {
//       name: "Emma Davis",
//       email: "emma@email.com",
//       points: 11250,
//       tier: "Gold",
//     },
//   ];

//   const recentActivity = [
//     {
//       user: "Sarah Johnson",
//       action: "Redeemed",
//       points: 500,
//       item: "Gift Card",
//       time: "2 min ago",
//     },
//     {
//       user: "Mike Chen",
//       action: "Earned",
//       points: 150,
//       item: "Purchase",
//       time: "5 min ago",
//     },
//   ];

//   // const { data: merchants } = useQuery({
//   //   queryKey: ["merchants"],
//   //   queryFn: MerchantAPI.getMerchants,
//   // });

//   // console.log("Merchants:", merchants);

//   return (
//     <div className="space-y-6 bg-none px-6 pt-4">
//       <div>
//         <h1 className="text-3xl font-bold">Welcome to BackOffice Dashboard</h1>
//         <p className="text-muted-foreground">Hii</p>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 flex-wrap">
//         {stats.map((stat) => (
//           <Card key={stat.title}>
//             <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
//               <CardTitle className="text-sm font-medium">
//                 {stat.title}
//               </CardTitle>
//               <stat.icon className="h-4 w-4 text-muted-foreground" />
//             </CardHeader>
//             <CardContent>
//               <div className="text-2xl font-bold">{stat.value}</div>
//               <div className="flex items-center text-xs text-muted-foreground">
//                 {stat.trend === "up" ? (
//                   <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
//                 ) : (
//                   <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
//                 )}
//                 <span
//                   className={
//                     stat.trend === "up" ? "text-green-500" : "text-red-500"
//                   }
//                 >
//                   {stat.change}
//                 </span>
//                 <span className="ml-1">{stat.description}</span>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       <div className="grid gap-6 md:grid-cols-2">
//         {/* Top Users */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Top Users by Points</CardTitle>
//             <CardDescription>
//               Users with the highest point balances
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               {topUsers.map((user, index) => (
//                 <div
//                   key={user.email}
//                   className="flex items-center justify-between"
//                 >
//                   <div className="flex items-center space-x-3">
//                     <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium">
//                       {index + 1}
//                     </div>
//                     <div>
//                       <p className="text-sm font-medium">{user.name}</p>
//                       <p className="text-xs text-muted-foreground">
//                         {user.email}
//                       </p>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-sm font-medium">
//                       {user.points.toLocaleString()} pts
//                     </p>
//                     <Badge
//                       variant={
//                         user.tier === "Platinum"
//                           ? "default"
//                           : user.tier === "Gold"
//                           ? "secondary"
//                           : "outline"
//                       }
//                     >
//                       {user.tier}
//                     </Badge>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>

//         {/* Recent Activity */}
//         <Card>
//           <CardHeader>
//             <CardTitle>Recent Activity</CardTitle>
//             <CardDescription>
//               Latest point transactions and activities
//             </CardDescription>
//           </CardHeader>
//           <CardContent>
//             <div className="space-y-4">
//               {recentActivity.map((activity, index) => (
//                 <div key={index} className="flex items-center justify-between">
//                   <div>
//                     <p className="text-sm font-medium">{activity.user}</p>
//                     <p className="text-xs text-muted-foreground">
//                       {activity.action} {activity.points} points •{" "}
//                       {activity.item}
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p
//                       className={`text-sm font-medium ${
//                         activity.action === "Earned"
//                           ? "text-green-600"
//                           : "text-blue-600"
//                       }`}
//                     >
//                       {activity.action === "Earned" ? "+" : "-"}
//                       {activity.points}
//                     </p>
//                     <p className="text-xs text-muted-foreground">
//                       {activity.time}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </CardContent>
//         </Card>
//       </div>
//     </div>
//   );
// }
