import { Checkbox } from "@/components/ui/checkbox";
import { DataTableColumnHeader } from "@/components/datatable/data-table-column-header";
import { formatDateTimeToISO } from "@/lib/utils";
import { ColumnDefExtended } from "@/components/datatable/types";
import { Trans } from "@/components/translator";
import { ImagePreviewModal } from "@/components/datatable/image-preview-modal";
import { EyeOffIcon } from "lucide-react";
import { useState } from "react";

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
    accessorKey: "logo",
    meta: <Trans>Logo</Trans>,
    header: () => <Trans>Logo</Trans>,
    cell: ({ row }) => {
      const [isPreviewOpen, setIsPreviewOpen] = useState(false);
      const item = row.original;

      // check if item logo not available
      if (!item.logo) {
        return (
          <div className="w-[50px] h-[50px] relative">
            <div className="w-full h-full bg-gray-200 rounded-md flex items-center justify-center">
              <span className="text-sm text-gray-500 text-center">
                <EyeOffIcon className="h-5 w-5" />
              </span>
            </div>
          </div>
        );
      }

      const images = [item.logo];

      return (
        <>
          <div
            className="w-[50px] h-[50px] relative cursor-pointer"
            onClick={() => setIsPreviewOpen(true)}
          >
            <img
              src={item.logo}
              alt={`${item.logo} image`}
              className="object-contain w-full h-full rounded-md"
            />
          </div>
          <ImagePreviewModal
            images={images}
            name={item.name}
            isOpen={isPreviewOpen}
            onClose={() => setIsPreviewOpen(false)}
          />
        </>
      );
    },
    enableSorting: true,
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
    accessorKey: "description",
    meta: <Trans>Description</Trans>,
    header: ({ column }) => {
      return <DataTableColumnHeader column={column} title={"Description"} />;
    },
    cell: ({ row }) => {
      return <div className="w-auto">{row.getValue("description")}</div>;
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
