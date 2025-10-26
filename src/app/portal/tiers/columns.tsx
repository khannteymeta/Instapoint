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
    meta: <Trans>Tier Name</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Tier Name"} />;
    },
    cell: ({ row }) => {
      const tier = row.original;
      return (
        <div className="w-auto">
          <div className="font-medium">{tier.name}</div>
          <div className="text-sm text-muted-foreground">
            {tier.description}
          </div>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
  },
  {
    accessorKey: "min_points",
    meta: <Trans>Min Points</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Min Points"} />;
    },
    cell: ({ row }) => {
      const minPoint = row.getValue("min_points") as number;
      return (
        <div className="font-mono font-medium">
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
            {minPoint?.toLocaleString() || 0}
          </span>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: false,
  },
  {
    accessorKey: "max_points",
    meta: <Trans>Max Points</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Max Points"} />;
    },
    cell: ({ row }) => {
      const maxPoint = row.getValue("max_points") as number;
      return (
        <div className="font-mono font-medium">
          <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">
            {maxPoint?.toLocaleString() || "∞"}
          </span>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: false,
  },
  {
    accessorKey: "rate",
    meta: <Trans>Earn Rate</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Earn Rate"} />;
    },
    cell: ({ row }) => {
      const rate = row.getValue("rate") as number;
      return (
        <div className="font-medium">
          <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm">
            {rate?.toLocaleString() || 1}x points
          </span>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: false,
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
    accessorKey: "upgrade_tier_id",
    meta: <Trans>Upgrade To</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Upgrade To"} />;
    },
    cell: ({ row }) => {
      const upgradeTier = row.getValue("upgrade_tier_id") as number;

      return (
        <div className="text-sm">
          {upgradeTier ? (
            <Badge variant="outline">{upgradeTier}</Badge>
          ) : (
            <span className="text-muted-foreground">No upgrade</span>
          )}
        </div>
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
