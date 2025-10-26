"use client";

import { useState } from "react";
import { Search, Plus, Minus, Edit, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";

export function CustomerManagement() {
  const [searchTerm, setSearchTerm] = useState("");

  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [pointsToAdd, setPointsToAdd] = useState("");
  const [reason, setReason] = useState("");

  const users = [
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah@email.com",
      points: 15420,
      tier: "Platinum",
      joinDate: "2023-01-15",
      lastActivity: "2024-01-20",
      status: "Active",
    },
    {
      id: 2,
      name: "Mike Chen",
      email: "mike@email.com",
      points: 12890,
      tier: "Gold",
      joinDate: "2023-03-22",
      lastActivity: "2024-01-19",
      status: "Active",
    },
    {
      id: 3,
      name: "Emma Davis",
      email: "emma@email.com",
      points: 11250,
      tier: "Gold",
      joinDate: "2023-02-10",
      lastActivity: "2024-01-18",
      status: "Active",
    },
    {
      id: 4,
      name: "James Wilson",
      email: "james@email.com",
      points: 9870,
      tier: "Silver",
      joinDate: "2023-04-05",
      lastActivity: "2024-01-15",
      status: "Inactive",
    },
    {
      id: 5,
      name: "Lisa Brown",
      email: "lisa@email.com",
      points: 8640,
      tier: "Silver",
      joinDate: "2023-05-18",
      lastActivity: "2024-01-20",
      status: "Active",
    },
  ];

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Platinum":
        return "default";
      case "Gold":
        return "secondary";
      case "Silver":
        return "outline";
      default:
        return "outline";
    }
  };

  const handlePointsAdjustment = (type: "add" | "subtract") => {
    if (!selectedUser || !pointsToAdd) return;

    // Here you would typically make an API call to adjust points
    console.log(`${type} ${pointsToAdd} points for user ${selectedUser.name}`);
    console.log(`Reason: ${reason}`);

    // Reset form
    setPointsToAdd("");
    setReason("");
    setSelectedUser(null);
  };

  return (
    <div className="space-y-6 bg-none px-6 pt-4">
      <div>
        <h1 className="text-3xl font-bold">Business</h1>
        <p className="text-muted-foreground">
          Manage loyalty program members and their point balances
        </p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Search Users</CardTitle>
          <CardDescription>Find users by name or email address</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by tier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tiers</SelectItem>
                <SelectItem value="platinum">Platinum</SelectItem>
                <SelectItem value="gold">Gold</SelectItem>
                <SelectItem value="silver">Silver</SelectItem>
                <SelectItem value="bronze">Bronze</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>Users ({filteredUsers.length})</CardTitle>
          <CardDescription>
            Manage individual user accounts and point balances
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Points</TableHead>
                <TableHead>Tier</TableHead>
                <TableHead>Join Date</TableHead>
                <TableHead>Last Activity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={`/placeholder-user.jpg`} />
                        <AvatarFallback>
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {user.points.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getTierColor(user.tier)}>{user.tier}</Badge>
                  </TableCell>
                  <TableCell>{user.joinDate}</TableCell>
                  <TableCell>{user.lastActivity}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        user.status === "Active" ? "default" : "secondary"
                      }
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit User
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                          <Plus className="mr-2 h-4 w-4" />
                          Add Points
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setSelectedUser(user)}>
                          <Minus className="mr-2 h-4 w-4" />
                          Deduct Points
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Points Adjustment Dialog */}
      <Dialog open={!!selectedUser} onOpenChange={() => setSelectedUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Adjust Points</DialogTitle>
            <DialogDescription>
              Add or deduct points for {selectedUser?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="points">Points Amount</Label>
              <Input
                id="points"
                type="number"
                placeholder="Enter points amount"
                value={pointsToAdd}
                onChange={(e) => setPointsToAdd(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="reason">Reason (Optional)</Label>
              <Textarea
                id="reason"
                placeholder="Enter reason for adjustment..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedUser(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => handlePointsAdjustment("subtract")}
              disabled={!pointsToAdd}
            >
              <Minus className="mr-2 h-4 w-4" />
              Deduct Points
            </Button>
            <Button
              onClick={() => handlePointsAdjustment("add")}
              disabled={!pointsToAdd}
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Points
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
