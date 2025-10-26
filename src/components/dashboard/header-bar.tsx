"use client";

import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { User } from "@/data/userAuth";
import { useSession, signOut } from "next-auth/react";

export interface AdminheaderProps {
  user: User;
}

export function AdminHeader(props?: AdminheaderProps) {
  const { data: session, status } = useSession();

  const user = session?.user || props?.user;

  const handleProfile = async () => {
    console.log("Navigate to profile");
  };

  const handleSettings = () => {
    console.log("Navigate to settings");
  };

  const getUserInitials = (name?: string) => {
    if (!name) return "U";
    return name.charAt(0).toUpperCase();
  };

  if (status === "loading") {
    return (
      <header className="flex h-16 items-center gap-4 border-b bg-background px-6 w-full">
        <div className="flex justify-between items-center gap-4">
          <div className="h-8 w-8 rounded-full bg-gray-200 animate-pulse" />
        </div>
      </header>
    );
  }

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-background px-6 w-full">
      <div className="flex justify-between items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage
                  src={user?.image || "/placeholder-user.jpg"}
                  alt={user?.name || "User"}
                />
                <AvatarFallback>
                  {getUserInitials(user?.name || "-")}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                  {user?.name || "User"}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                  {user?.email || "none"}
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleProfile}>Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={handleSettings}>
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={async () => await signOut()}>
              Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
