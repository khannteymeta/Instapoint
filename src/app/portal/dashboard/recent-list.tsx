import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDateTimeToISO } from "@/lib/utils";

export type RecentItem = {
  id: string;
  name: string;
  email?: string;
  created_at: Date;
};

export type RecentListProps = {
  items?: RecentItem[];
  emptyLabel?: string;
};

export default function RecentList({
  items = [],
  emptyLabel = "No items",
}: RecentListProps) {
  if (!items.length) {
    return <div className="text-sm text-muted-foreground">{emptyLabel}</div>;
  }

  return (
    <ul className="divide-y">
      {items.map((item) => {
        const initials = item.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();

        return (
          <li key={item.id} className="flex items-center gap-3 py-3">
            <Avatar className="h-9 w-9">
              <AvatarImage
                src={`/placeholder.svg?height=64&width=64&query=avatar%20${encodeURIComponent(
                  item.name
                )}`}
                alt={`Avatar for ${item.name}`}
              />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">{item.name}</div>
              <div className="truncate text-xs text-muted-foreground">
                {item.email}
              </div>
            </div>
            <div className="ml-auto text-xs text-muted-foreground">
              {formatDateTimeToISO(item.created_at)}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
