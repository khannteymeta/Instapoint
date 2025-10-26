import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/datatable/data-table-column-header";
import { formatDateTimeToISO } from "@/lib/utils";
import { ColumnDefExtended } from "@/components/datatable/types";
import { Trans } from "@/components/translator";
import { Badge } from "@/components/ui/badge";

// Create a function that returns columns with category data
export const createColumnsWithCategories = (categories: any[] = []) => {
  const columnsWithCategories: ColumnDefExtended<any>[] = [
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
      meta: <Trans>Reward</Trans>,
      header: ({ column }) => {
        return <DataTableColumnHeader column={column} title={"Reward"} />;
      },
      cell: ({ row }) => {
        const reward = row.original;
        return (
          <div className="w-auto">
            <div className="font-medium">{reward.name}</div>
            <div className="text-sm text-muted-foreground line-clamp-2">
              {reward.description || "No description"}
            </div>
          </div>
        );
      },
      enableSorting: true,
      enableHiding: true,
      enableGlobalFilter: true,
    },
    {
      accessorKey: "points_required",
      meta: <Trans>Points Required</Trans>,
      header: ({ column }) => {
        return (
          <DataTableColumnHeader column={column} title={"Points Required"} />
        );
      },
      cell: ({ row }) => {
        const points = row.getValue("points_required") as number;
        return (
          <div className="w-auto">
            <span className="font-medium bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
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
      accessorKey: "stock_quantity",
      meta: <Trans>Stock</Trans>,
      header: ({ column }) => {
        return <DataTableColumnHeader column={column} title={"Stock"} />;
      },
      cell: ({ row }) => {
        const stock = row.getValue("stock_quantity") as number;
        const isLowStock = stock < 10;
        const isOutOfStock = stock === 0;

        return (
          <div className="w-auto">
            <div className="font-medium">
              <span
                className={`px-2 py-1 rounded-full text-sm ${
                  isOutOfStock
                    ? "bg-red-100 text-red-800"
                    : isLowStock
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-blue-100 text-blue-800"
                }`}
              >
                {stock?.toLocaleString() || 0}
              </span>
            </div>
            {isLowStock && !isOutOfStock && (
              <div className="text-xs text-yellow-600 mt-1">Low stock</div>
            )}
            {isOutOfStock && (
              <div className="text-xs text-red-600 mt-1">Out of stock</div>
            )}
          </div>
        );
      },
      enableSorting: true,
      enableHiding: true,
      enableGlobalFilter: false,
    },
    {
      accessorKey: "category_id",
      meta: <Trans>Category</Trans>,
      header: ({ column }) => {
        return <DataTableColumnHeader column={column} title={"Category"} />;
      },
      cell: ({ row }) => {
        const category_id = row.getValue("category_id") as React.ReactNode;
        const category = categories.find((cat) => cat.id === category_id);

        console.log("Rendering category cell", { category_id, category });

        return (
          <div className="font-medium">
            <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-sm">
              {category_id || "Uncategorized"}
            </span>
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
        const stock = row.getValue("stock_quantity") as number;

        let status = "Inactive";
        let variant: "default" | "secondary" | "destructive" = "secondary";

        if (isActive) {
          if (stock > 0) {
            status = "Active";
            variant = "default";
          } else {
            status = "Out of Stock";
            variant = "destructive";
          }
        }

        return <Badge variant={variant}>{status}</Badge>;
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

  return columnsWithCategories;
};

// Keep the original columns export for backward compatibility
export const columns = createColumnsWithCategories();
