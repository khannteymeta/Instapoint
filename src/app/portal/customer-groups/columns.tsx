"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/datatable/data-table-column-header";
import { formatDateTimeToISO } from "@/lib/utils";
import { ColumnDefExtended } from "@/components/datatable/types";
import { Trans } from "@/components/translator";
import { Badge } from "@/components/ui/badge";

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
    meta: <Trans>Customer Group</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Customer Group"} />;
    },
    cell: ({ row }) => {
      const group = row.original;
      return (
        <div className="w-auto">
          <div className="font-medium">{group.name}</div>
          <div className="text-sm text-muted-foreground">
            {group.description || "No description"}
          </div>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "parent",
    meta: <Trans>Parent Group</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Parent Group"} />;
    },
    cell: ({ row }) => {
      const parent = row.original.parent;
      return (
        <div className="font-medium">
          {parent ? (
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
              {parent.name || parent.id}
            </span>
          ) : (
            <span className="text-muted-foreground text-sm">Root Group</span>
          )}
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "is_active",
    meta: <Trans>Status</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Status"} />;
    },
    cell: ({ row }) => {
      const isActive = row.getValue("is_active") as boolean;
      return (
        <Badge variant={isActive ? "default" : "secondary"}>
          {isActive ? "Active" : "Inactive"}
        </Badge>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "created_at",
    meta: <Trans>Created At</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Created At"} />;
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
