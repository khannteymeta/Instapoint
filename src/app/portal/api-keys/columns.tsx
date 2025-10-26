import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/datatable/data-table-column-header";
import { formatDateTimeToISO } from "@/lib/utils";
import { ColumnDefExtended } from "@/components/datatable/types";
import { Trans } from "@/components/translator";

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
    meta: <Trans>Name</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Name"} />;
    },
    cell: ({ row }) => {
      return <div className="w-auto">{row.getValue("name")}</div>;
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
    // visibleByDefault: false,
  },
  {
    accessorKey: "scopes",
    meta: <Trans>Scopes</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Scopes"} />;
    },
    cell: ({ row }) => {
      return <div className="w-auto">{row.getValue("scopes")}</div>;
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
    // visibleByDefault: false,
  },
  {
    accessorKey: "merchant.name",
    meta: <Trans>Merchant</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Merchant"} />;
    },
    cell: ({ row }) => {
      const record = row.original;
      return <div className="w-auto">{record.merchant.name || "-"}</div>;
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
    // visibleByDefault: false,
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
  {
    accessorKey: "updated_at",
    meta: <Trans>Updated At</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Updated At"} />;
    },
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] truncate font-medium">
            {formatDateTimeToISO(row.getValue("updated_at")) || "-"}
          </span>
        </div>
      );
    },
    enableGlobalFilter: false,
  },
];
