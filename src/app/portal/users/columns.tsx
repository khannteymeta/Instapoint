import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/datatable/data-table-column-header";
import { formatDateTimeToISO } from "@/lib/utils";
import { ColumnDefExtended } from "@/components/datatable/types";
import { Trans } from "@/components/translator";
import { UserAPI, UserResponse } from "@/data/user";
import { QueryKeys } from "@/data/query_keys";
import { Switch } from "@/components/ui/switch";
import { QueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

export const columns: (
  queryClient: QueryClient,
  args: { isBo: boolean }
) => ColumnDefExtended<UserResponse>[] = (queryClient, { isBo }) => [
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
    accessorKey: "role",
    meta: <Trans>Role</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Role"} />;
    },
    cell: ({ row }) => {
      return (
        <div className="w-auto">
          <span className="font-medium g-green-100 text-green-800 px-4 py-1 rounded-2xl">
            {row.getValue("role")}
          </span>
        </div>
      );
    },
    enableSorting: true,
    enableHiding: true,
    enableGlobalFilter: true,
    // visibleByDefault: false,
  },
  {
    accessorKey: "is_active",
    meta: <Trans>Active</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={`Active`} />;
    },
    cell: ({ row }) => (
      <div className="w-auto">
        <Switch
          checked={row.getValue("is_active")}
          onCheckedChange={async (checked: boolean) => {
            try {
              const id = row.original.id;
              await UserAPI.update(
                id,
                {
                  is_active: checked,
                },
                {
                  is_bo: isBo,
                }
              );

              await queryClient.setQueryData(
                [QueryKeys.users],
                (oldData: UserResponse[] | undefined) => {
                  if (!oldData) return oldData;

                  return oldData.map((item) => {
                    if (item.id === id) {
                      return {
                        ...item,
                        is_active: checked,
                      };
                    }
                    return item;
                  });
                }
              );

              toast.success("Status updated");
            } catch (_) {
              toast.error("Failed to update status");
            }
          }}
        />
      </div>
    ),
    sortingFn: (rowA, rowB) => {
      if (!rowA.original.is_active) return 1;
      if (!rowB.original.is_active) return -1;
      return 0;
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
