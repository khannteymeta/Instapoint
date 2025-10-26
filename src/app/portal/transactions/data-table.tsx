import { ColumnDef } from "@tanstack/react-table";

import { DataTableToolbar } from "./data-table-toolbar";
import { DataTable as BasedDataTable } from "@/components/datatable/index";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  onNew?: () => void;
  onNewEarn?: () => void;
  onNewRedeem?: () => void;
  loading?: boolean;
  meta?: Record<string, string>;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  onNew,
  onNewEarn,
  onNewRedeem,
  loading,
  meta,
}: DataTableProps<TData, TValue>) {
  return (
    <BasedDataTable
      data={data}
      columns={columns}
      loading={loading}
      meta={meta}
      renderToolbar={(table) => {
        return (
          <DataTableToolbar
            table={table}
            onNew={onNew}
            onNewEarn={onNewEarn}
            onNewRedeem={onNewRedeem}
          />
        );
      }}
    />
  );
}
