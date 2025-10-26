// "use client";

import * as React from "react";
import {
  ColumnFiltersState,
  PaginationState,
  Row,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { DataTablePagination } from "@/components/datatable/data-table-pagination";
import { DataTableToolbar } from "./data-table-toolbar";
import { Skeleton } from "../ui/skeleton";

import { ScrollBar, ScrollArea } from "@/components/ui/scroll-area";
import {
  cn,
  formatDateTimeToISO,
  isHTMLString,
  tryParseJson,
} from "@/lib/utils";
import { ColumnDefExtended } from "./types";
import { getColumnsVisibilityState } from "./utils";
import TextClipboard from "@/components/ui/text-clipboard";
import { CircleCheck, CircleX } from "lucide-react";
import { ImagePreviewModal } from "./image-preview-modal";
import useOnValueChange from "@/hooks/useOnValueChange";

interface DataTableProps<TData, TValue> {
  columns: ColumnDefExtended<TData, TValue>[];
  data: TData[];

  tableName?: string;
  loading?: boolean;

  pagination?: PaginationState;

  initialState?: {
    columnFilters?: ColumnFiltersState;
  };

  renderToolbar?: (
    table: ReturnType<typeof useReactTable<TData>>
  ) => React.ReactNode;

  renderPagination?: (
    table: ReturnType<typeof useReactTable<TData>>
  ) => React.ReactNode;

  getRowProps?: (
    row: Row<TData>
  ) => React.ComponentPropsWithoutRef<typeof TableRow>;

  scrollAreaProps?: React.ComponentPropsWithoutRef<typeof ScrollArea>;

  rowCount?: number;

  onPaginationChange?: (paginationState: PaginationState) => void;

  manualPagination?: boolean;

  height?: string | number;

  meta?: Record<string, unknown>;
}

export function DataTable<TData, TValue>(
  props: DataTableProps<TData, TValue> & React.HTMLAttributes<HTMLDivElement>
) {
  const id = React.useId();

  const {
    columns,
    data,
    loading,
    scrollAreaProps,
    pagination: _pagination,
    onPaginationChange: onPaginationChangeProp,
    rowCount,
    tableName = `datatable - ${id}}`,
    initialState = {},
    manualPagination = false,
    meta,
    ...rest
  } = props;

  const [pagination, setPagination] = React.useState<PaginationState>({
    pageIndex: _pagination?.pageIndex || 0,
    pageSize: _pagination?.pageSize || 10,
  });

  useOnValueChange(() => {
    setPagination((old) => {
      return {
        pageIndex: _pagination?.pageIndex ?? old.pageIndex,
        pageSize: _pagination?.pageSize ?? old.pageSize,
      };
    });
  }, _pagination);

  const [rowSelection, setRowSelection] = React.useState({});
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>(getColumnsVisibilityState(columns));
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    initialState.columnFilters || []
  );
  const [sorting, setSorting] = React.useState<SortingState>([]);

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
      pagination,
    },
    rowCount,
    enableRowSelection: true,
    onPaginationChange: (paginationState) => {
      setPagination((prev) => {
        let newPaginationState: PaginationState;
        if (typeof paginationState === "function") {
          newPaginationState = paginationState(prev);
          onPaginationChangeProp?.(newPaginationState);
          return newPaginationState;
        }
        newPaginationState = paginationState;
        onPaginationChangeProp?.(newPaginationState);
        return newPaginationState;
      });
    },
    manualPagination,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    meta,
  });

  const {
    renderToolbar = (table) => <DataTableToolbar table={table} />,
    renderPagination = (table) => <DataTablePagination table={table} />,
  } = props;

  const renderBody = () => {
    if (loading) {
      const cellHeight = 75;

      const ghostLength = (window.innerHeight - 100) / cellHeight;

      const columns = table.getAllColumns();
      return Array.from({ length: ghostLength }).map((_, index) => (
        <TableRow key={index}>
          {columns.map((column) => (
            <TableCell key={column.id}>
              <Skeleton className="h-4 w-full"></Skeleton>
            </TableCell>
          ))}
        </TableRow>
      ));
    }

    return table.getRowModel().rows?.length ? (
      table.getRowModel().rows.map((row, index) => {
        const rowProps = props.getRowProps?.(row);

        return (
          <TableRow
            {...rowProps}
            className={cn(
              rowProps?.className,
              index % 2 === 0
                ? "bg-gray-50/50 dark:bg-gray-900/50 dark:hover:bg-gray-800"
                : "bg-background"
            )}
            key={row.id}
            data-state={row.getIsSelected() && "selected"}
            // className="h-32"
          >
            {row.getVisibleCells().map((cell) => (
              <TableCell key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TableCell>
            ))}
          </TableRow>
        );
      })
    ) : (
      <TableRow>
        <TableCell colSpan={columns.length} className="h-24 text-center">
          No results.
        </TableCell>
      </TableRow>
    );
  };

  return (
    <div {...rest} className={cn("flex gap-3 flex-col", rest.className)}>
      <div className="flex-1"> {renderToolbar(table)}</div>

      <div className="flex flex-[2_1_0%]">
        <ScrollArea
          style={{
            height: props.height || "100%",
          }}
          className={cn(
            "w-1 h-full flex-1 whitespace-nowrap rounded-md border scrollbar",
            scrollAreaProps?.className
          )}
        >
          <Table className="relative">
            <TableHeader className="sticky top-0">
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow className={`bg-background`} key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead key={header.id} colSpan={header.colSpan}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </TableHead>
                    );
                  })}
                </TableRow>
              ))}
            </TableHeader>

            <TableBody>
              {renderBody()}

              <ScrollBar orientation="vertical" className="h-full" />
            </TableBody>
          </Table>

          <ScrollBar orientation="horizontal" className="w-full" />
        </ScrollArea>
      </div>
      <div className="flex-1">{renderPagination(table)}</div>
    </div>
  );
}

const RenderCell = (args: { rowValue: string; headerKey: string }) => {
  const { rowValue, headerKey } = args;
  const isDate = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z?$/.test(
    rowValue
  );

  const [isPreviewOpen, setIsPreviewOpen] = React.useState(false);

  const isUrl = typeof rowValue === "string" && rowValue.startsWith("http");

  const imageTitles = [
    "image",
    "img",
    "thumbnail",
    "avatar",
    "logo",
    "picture",
  ];

  const isImage = imageTitles.some(
    (title) => title.toLowerCase() === headerKey
  );

  const isImages = imageTitles.some(
    (title) => title.toLowerCase() + "s" === headerKey
  );

  const isObj = typeof rowValue === "object";

  let valueToShow: React.ReactNode = null;

  if (isImage) {
    valueToShow = (
      <>
        <div
          className="w-[50px] h-[50px] relative cursor-pointer"
          onClick={() => setIsPreviewOpen(true)}
        >
          <img
            src={rowValue}
            alt={`${headerKey} image`}
            className="object-contain w-full h-full rounded-md"
          />
        </div>
        <ImagePreviewModal
          images={[rowValue]}
          name={headerKey}
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
        />
      </>
    );
  } else if (isImages) {
    const rowValueParsed =
      typeof rowValue === `string` ? tryParseJson(rowValue) : rowValue;
    const validImages =
      Array.isArray(rowValueParsed) &&
      rowValueParsed.length > 0 &&
      rowValueParsed?.every(
        (item: string) => typeof item === "string" && item.startsWith("http")
      );

    // console.log('rowValueParsed', { rowValueParsed, rowValue })

    valueToShow = validImages ? (
      <>
        <div
          className="w-[50px] h-[50px] relative cursor-pointer"
          onClick={() => setIsPreviewOpen(true)}
        >
          <img
            src={rowValueParsed.at(0)}
            alt={`${headerKey} image`}
            className="object-contain w-full h-full rounded-md"
          />
        </div>
        <ImagePreviewModal
          images={rowValueParsed}
          name={headerKey}
          isOpen={isPreviewOpen}
          onClose={() => setIsPreviewOpen(false)}
        />
      </>
    ) : (
      "-"
    );
  } else if (isUrl) {
    valueToShow = <TextClipboard text={rowValue} />;
  } else if (isDate) {
    valueToShow = formatDateTimeToISO(rowValue) || "-";
  } else if (typeof rowValue === "boolean") {
    valueToShow = rowValue ? (
      <CircleCheck className="h-4 w-4 text-green-500 inline ml-1" />
    ) : (
      <CircleX className="h-4 w-4 text-red-500 inline ml-1" />
    );
  } else if (typeof rowValue === "string") {
    const isHtml = isHTMLString(rowValue);
    valueToShow = isHtml ? (
      <div dangerouslySetInnerHTML={{ __html: rowValue }} />
    ) : (
      <span>{rowValue}</span>
    );
  } else {
    valueToShow = isObj ? <></> : rowValue || "-";
  }

  return (
    <div className="flex space-x-2">
      <span className="max-w-[500px] truncate font-medium">{valueToShow}</span>
    </div>
  );
};

export function AutoColumnDataTable<TData, TValue>(
  props: Omit<DataTableProps<TData, TValue>, "columns"> &
    React.HTMLAttributes<HTMLDivElement>
) {
  const columns = React.useMemo(() => {
    if (!props.data || props.data.length === 0) return [];

    let mostColumnCount = 0;
    const rowManyColumns = props.data.reduce((acc, curr: any) => {
      if (Object.keys(curr).length > mostColumnCount) {
        mostColumnCount = Object.keys(curr).length;
        return curr;
      }

      return acc;
    }, {});

    return Object.keys(rowManyColumns).map((key) => {
      const title = key
        .replace(/_/g, " ")
        .replace(
          /\w\S*/g,
          (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase()
        );
      return {
        accessorKey: key,
        header: `${title}`,
        // cell: ({ getValue }: any) => getValue(),
        cell: ({ row }: any) => {
          const rowValue = row.getValue(key);

          return <RenderCell rowValue={rowValue} headerKey={key} />;
        },
      };
    });
  }, [props.data]);

  return (
    <DataTable
      {...props}
      columns={columns}
      renderToolbar={(table) => {
        return (
          <DataTableToolbar
            table={table}
            renderFilterStatus={() => {
              return <div />;
            }}
          />
        );
      }}
    />
  );
}
