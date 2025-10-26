import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { formatDateTimeToISO } from "@/lib/utils";
import { Coins, ArrowUpRight, ArrowDownRight } from "lucide-react";

export type BusinessRecentCustomer = {
  id: string;
  name: string;
  email: string;
  created_at: Date;
  loyalty_points?: number;
};

export type BusinessRecentTransaction = {
  id: string;
  customer_name: string;
  type: "earn" | "redeem";
  points: number;
  created_at: Date;
};

export type BusinessRecentListProps = {
  items?: BusinessRecentCustomer[] | BusinessRecentTransaction[];
  type: "customers" | "transactions";
  emptyLabel?: string;
};

export default function BusinessRecentList({
  items = [],
  type,
  emptyLabel = "No items",
}: BusinessRecentListProps) {
  if (!items.length) {
    return <div className="text-sm text-muted-foreground">{emptyLabel}</div>;
  }

  if (type === "customers") {
    const customers = items as BusinessRecentCustomer[];
    return (
      <ul className="divide-y">
        {customers.map((customer) => {
          const initials = customer.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
            <li key={customer.id} className="flex items-center gap-3 py-3">
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={`/placeholder.svg?height=64&width=64&query=avatar%20${encodeURIComponent(
                    customer.name
                  )}`}
                  alt={`Avatar for ${customer.name}`}
                />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">
                  {customer.name}
                </div>
                <div className="truncate text-xs text-muted-foreground">
                  {customer.email}
                </div>
              </div>
              <div className="text-right">
                {customer.loyalty_points !== undefined && (
                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                    <Coins className="h-3 w-3" />
                    {customer.loyalty_points.toLocaleString()}
                  </div>
                )}
                <div className="text-xs text-muted-foreground">
                  {formatDateTimeToISO(customer.created_at)}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  if (type === "transactions") {
    const transactions = items as BusinessRecentTransaction[];
    return (
      <ul className="divide-y">
        {transactions.map((transaction) => {
          const isEarn = transaction.type === "earn";
          const initials = transaction.customer_name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          return (
            <li key={transaction.id} className="flex items-center gap-3 py-3">
              <Avatar className="h-9 w-9">
                <AvatarImage
                  src={`/placeholder.svg?height=64&width=64&query=avatar%20${encodeURIComponent(
                    transaction.customer_name
                  )}`}
                  alt={`Avatar for ${transaction.customer_name}`}
                />
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-medium">
                  {transaction.customer_name}
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Badge
                    variant={isEarn ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {isEarn ? "Earned" : "Redeemed"}
                  </Badge>
                  <span className="text-muted-foreground">
                    {formatDateTimeToISO(transaction.created_at)}
                  </span>
                </div>
              </div>
              <div
                className={`text-right font-medium text-sm flex items-center gap-1 ${
                  isEarn ? "text-green-600" : "text-red-600"
                }`}
              >
                {isEarn ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                <Coins className="h-3 w-3" />
                {transaction.points.toLocaleString()}
              </div>
            </li>
          );
        })}
      </ul>
    );
  }

  return null;
}
