import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/datatable/data-table-column-header";
import { formatDateTimeToISO } from "@/lib/utils";
import { ColumnDefExtended } from "@/components/datatable/types";
import { Trans } from "@/components/translator";
import { Badge } from "@/components/ui/badge";
import { ReactNode } from "react";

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
    accessorKey: "customer_id",
    meta: <Trans>Customer</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Customer"} />;
    },
    cell: ({ row }) => {
      const customer = row.getValue("customer_id") as ReactNode;

      return <div className="w-auto">{customer || "Unknown Customer"}</div>;
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "reward_id",
    meta: <Trans>Reward</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Reward"} />;
    },
    cell: ({ row }) => {
      const reward = row.getValue("reward_id") as ReactNode;
      return (
        <div className="w-auto">
          <div className="font-medium">{reward || "Unknown Reward"}</div>
          <div className="text-sm text-muted-foreground"></div>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "code",
    meta: <Trans>Code</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Code"} />;
    },
    cell: ({ row }) => {
      const code = row.getValue("code") as string;
      return (
        <div
          className="font-mono font-medium text-blue-600 cursor-pointer select-all"
          title="Click to copy"
          onClick={() => {
            if (code) {
              navigator.clipboard.writeText(code);
            }
          }}
        >
          {code || "Unknown Code"}
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: false,
  },
  {
    accessorKey: "points_used",
    meta: <Trans>Points Used</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Points Used"} />;
    },
    cell: ({ row }) => {
      const points = row.getValue("points_used") as number;
      return (
        <div className="font-mono font-medium text-red-600">
          -{points?.toLocaleString() || 0}
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: false,
  },
  {
    accessorKey: "status",
    meta: <Trans>Status</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Status"} />;
    },
    cell: ({ row }) => {
      const status = row.getValue("status") as string;
      const getStatusVariant = (status: string) => {
        switch (status?.toLowerCase()) {
          case "completed":
          case "success":
            return "default";
          case "pending":
            return "secondary";
          case "failed":
          case "cancelled":
            return "destructive";
          default:
            return "outline";
        }
      };
      return (
        <Badge variant={getStatusVariant(status)}>{status || "Unknown"}</Badge>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "created_at",
    meta: <Trans>Redeemed At</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Redeemed At"} />;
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
