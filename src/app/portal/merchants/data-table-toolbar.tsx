import { Table } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTableViewOptions } from "@/components/datatable/data-table-view-options";

import { File, PlusCircle, X } from "lucide-react";
import { Trans, useTranslation } from "@/components/translator";

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  filters?: React.ReactNode;
  onExport?: () => void;
  onNew?: () => void;
  onNewText?: string;
}

export function DataTableToolbar<TData>({
  table,
  filters,
  onExport,
  onNew,
  onNewText = "New",
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;
  const { t } = useTranslation();

  return (
    <div className="flex items-center flex-wrap justify-between space-x-2">
      <div className="flex flex-1 flex-wrap items-center space-x-2">
        <Input
          placeholder={t(`Filter by id or name`)}
          value={table.getState().globalFilter ?? ""}
          onChange={(event) => table.setGlobalFilter(event.target.value)}
          className="h-8 w-[150px] lg:w-[250px]"
        />

        {filters}

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 lg:px-3"
          >
            <Trans>Reset</Trans>
            <X className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
      <DataTableViewOptions table={table} />
      {onExport && (
        <Button
          size="sm"
          variant="outline"
          className="h-8 gap-1"
          onClick={onExport}
        >
          <File className="h-3.5 w-3.5" />
          <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
            <Trans>Export</Trans>
          </span>
        </Button>
      )}
      <Button size="sm" className="h-8 gap-1" onClick={onNew}>
        <PlusCircle className="h-3.5 w-3.5" />
        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
          <Trans>{onNewText}</Trans>
        </span>
      </Button>
    </div>
  );
}
