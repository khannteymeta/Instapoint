import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTableColumnHeader } from "@/components/datatable/data-table-column-header";
import { formatDateTimeToISO } from "@/lib/utils";
import { ColumnDefExtended } from "@/components/datatable/types";

declare module "@tanstack/react-table" {
  interface TableMeta<TData> {
    onView?: (row: TData) => void;
  }
}

import { Trans } from "@/components/translator";
import { TrendingUp, TrendingDown, Eye } from "lucide-react";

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
    accessorKey: "customer.name",
    meta: <Trans>Customer</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Customer"} />;
    },
    cell: ({ row }) => {
      const customer = row.original.customer;
      return (
        <div className="w-auto">
          <div className="font-medium">
            {customer?.name || "Unknown Customer"}
          </div>
          {customer?.loyalty_points !== undefined && (
            <div className="text-sm text-muted-foreground">
              {customer.loyalty_points} pts
            </div>
          )}
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "type",
    meta: <Trans>Type</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Type"} />;
    },
    cell: ({ row }) => {
      const type = row.getValue("type") as string;
      return type === "EARN" ? (
        <div className="flex items-center text-green-600">
          <TrendingUp className="h-4 w-4 mr-1" />
          EARN
        </div>
      ) : (
        <div className="flex items-center text-red-600">
          <TrendingDown className="h-4 w-4 mr-1" />
          REDEEM
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "points",
    meta: <Trans>Points</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Points"} />;
    },
    cell: ({ row }) => {
      const points = row.getValue("points") as number;
      return (
        <div className="font-mono font-medium">
          {points?.toLocaleString() || 0}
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
      const getStatusBadge = (status: string) => {
        switch (status) {
          case "COMPLETED":
            return (
              <Badge className="bg-green-100 text-green-800 hover:bg-green-100">
                Completed
              </Badge>
            );
          case "PENDING":
            return (
              <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">
                Pending
              </Badge>
            );
          case "FAILED":
            return <Badge variant="destructive">Failed</Badge>;
          case "CANCELLED":
            return <Badge variant="secondary">Cancelled</Badge>;
          default:
            return <Badge variant="secondary">{status}</Badge>;
        }
      };
      return getStatusBadge(status);
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "description",
    meta: <Trans>Details</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Details"} />;
    },
    cell: ({ row }) => {
      // const description = row.getValue("description") as string;
      const referenceId = row.original.reference_id;
      return (
        <div className="w-auto">
          {/* <div className="text-muted-foreground">
            {description || "No description"}
          </div> */}
          {referenceId && (
            <div className="text-xs text-muted-foreground">
              Ref: {referenceId}
            </div>
          )}
        </div>
      );
    },
    enableSorting: false,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "created_at",
    meta: <Trans>Date</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Date"} />;
    },
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] truncate font-medium text-muted-foreground">
            {formatDateTimeToISO(row.getValue("created_at"))}
          </span>
        </div>
      );
    },
    enableGlobalFilter: false,
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row, table }) => {
      const handleView = () => {
        // Call the onView function passed from the parent component
        const onView = table.options.meta?.onView;
        if (onView) {
          onView(row.original);
        }
      };

      return (
        <Button
          variant="ghost"
          size="sm"
          onClick={handleView}
          className="h-8 w-8 p-0"
        >
          <Eye className="h-4 w-4" />
          <span className="sr-only">View details</span>
        </Button>
      );
    },
    enableSorting: false,
    enableHiding: false,
    enableGlobalFilter: false,
  },
];
