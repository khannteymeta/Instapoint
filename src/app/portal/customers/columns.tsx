import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/datatable/data-table-column-header";
import { formatDateTimeToISO } from "@/lib/utils";
import { ColumnDefExtended } from "@/components/datatable/types";
import { Trans } from "@/components/translator";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const columns: ColumnDefExtended<any>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
        className="translate-y-[2px]"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
        className="translate-y-[2px]"
      />
    ),
    enableSorting: false,
    enableHiding: false,
    enableGlobalFilter: false,
  },
  {
    accessorKey: "name",
    meta: <Trans>Customer</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Customer"} />;
    },
    cell: ({ row }) => {
      const customer = row.original;
      const initials =
        customer.name
          ?.split(" ")
          .map((n: string) => n[0])
          .join("")
          .toUpperCase() || "N/A";

      return (
        <div className="flex items-center space-x-3">
          <Avatar className="h-8 w-8">
            <AvatarImage src={customer.avatar} />
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{customer.name || "Unknown"}</div>
            <div className="text-sm text-muted-foreground">
              {customer.email}
            </div>
          </div>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "phone_number",
    meta: <Trans>Phone</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Phone"} />;
    },
    cell: ({ row }) => {
      const phone = row.getValue("phone_number") as string;
      return <div className="font-mono">{phone || "-"}</div>;
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "merchant_tier.loyalty_points",
    meta: <Trans>Loyalty Points</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Loyalty Points"} />;
    },
    cell: ({ row }) => {
      const points = row.original.merchant_tier?.loyalty_points as number;
      return (
        <div className="font-medium">
          <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-sm">
            {points?.toLocaleString() || 0} pts
          </span>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: false,
  },
  {
    accessorKey: "merchant_tier.tier_level",
    meta: <Trans>Tier</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Tier"} />;
    },
    cell: ({ row }) => {
      const tier = row.original.merchant_tier?.tier_level as string;

      console.log("customer tier", tier);
      return (
        <Badge variant={tier ? "default" : "secondary"}>
          {tier || "No Tier"}
        </Badge>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "status",
    meta: <Trans>Status</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Status"} />;
    },
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const isActive = status?.toLowerCase() === "active";
      return (
        <Badge variant={isActive ? "default" : "secondary"}>
          {status || "Inactive"}
        </Badge>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "created_at",
    meta: <Trans>Joined Date</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Joined Date"} />;
    },
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] truncate font-medium">
            {formatDateTimeToISO(row.getValue("created_at"))}
          </span>
        </div>
      );
    },
    enableGlobalFilter: false,
  },
];
