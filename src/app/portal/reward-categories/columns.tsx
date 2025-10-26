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
    meta: <Trans>Category</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Category"} />;
    },
    cell: ({ row }) => {
      const category = row.original;
      return (
        <div className="w-auto">
          <div className="font-medium">{category.name}</div>
          <div className="text-sm text-muted-foreground">
            {category.description || "No description"}
          </div>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  // {
  //   accessorKey: "rewards_count",
  //   meta: <Trans>Total Rewards</Trans>,
  //   header: ({ column }) => {
  //     return <DataTableColumnHeader column={column} title={"Total Rewards"} />;
  //   },
  //   cell: ({ row }) => {
  //     const count = (row.getValue("rewards_count") as number) || 0;
  //     return (
  //       <div className="font-medium">
  //         <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
  //           {count} rewards
  //         </span>
  //       </div>
  //     );
  //   },
  //   enableSorting: true,
  //   enableHiding: true,
  //   enableGlobalFilter: false,
  // },
  // {
  //   accessorKey: "active_rewards_count",
  //   meta: <Trans>Active Rewards</Trans>,
  //   header: ({ column }) => {
  //     return <DataTableColumnHeader column={column} title={"Active Rewards"} />;
  //   },
  //   cell: ({ row }) => {
  //     const activeCount = (row.getValue("active_rewards_count") as number) || 0;
  //     const totalCount = (row.getValue("rewards_count") as number) || 0;
  //     const percentage = totalCount > 0 ? (activeCount / totalCount) * 100 : 0;

  //     return (
  //       <div className="space-y-1">
  //         <div className="font-medium">
  //           <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
  //             {activeCount} active
  //           </span>
  //         </div>
  //         <div className="text-xs text-muted-foreground">
  //           {percentage.toFixed(0)}% of total
  //         </div>
  //       </div>
  //     );
  //   },
  //   enableSorting: true,
  //   enableHiding: true,
  //   enableGlobalFilter: false,
  // },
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
