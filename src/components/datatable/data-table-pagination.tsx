import {
    ChevronLeft,
    ChevronsLeft,
    ChevronsRight,
    ChevronRight,
} from 'lucide-react'
import { Table } from '@tanstack/react-table'

import { Button } from '@/components/ui/button'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import React from 'react'
import { Trans } from '../translator'

interface DataTablePaginationProps<TData> {
    table: Table<TData>
    renderSelected?: (() => React.ReactNode) | false
}

export function DataTablePagination<TData>({
    table,
    renderSelected,
}: DataTablePaginationProps<TData>) {
    if (renderSelected !== false) {
        renderSelected ||= () => (
            <div className="flex-1 text-sm text-muted-foreground">
                <Trans>
                    {table.getFilteredSelectedRowModel().rows.length} of{' '}
                    {table.options.rowCount ??
                        table.getFilteredRowModel().rows.length}{' '}
                    row(s) selected.
                </Trans>
            </div>
        )
    } else {
        renderSelected = () => <div></div>
    }

    return (
        <div className="flex flex-col gap-1 md:items-center md:justify-between md:px-2 md:flex-row">
            {renderSelected()}
            <div
                className={cn(
                    'flex justify-between items-center space-x-6 lg:space-x-8',
                )}
            >
                <div className="flex items-center space-x-2">
                    <Select
                        value={`${table.getState().pagination.pageSize}`}
                        onValueChange={(value) => {
                            table.setPageSize(Number(value))
                        }}
                    >
                        <SelectTrigger className="h-8">
                            <span className="text-sm font-medium">
                                <SelectValue
                                    placeholder={
                                        table.getState().pagination.pageSize
                                    }
                                />
                            </span>
                            <Trans>
                                <p className="text-sm font-medium ml-1">
                                    / page
                                </p>
                            </Trans>
                        </SelectTrigger>
                        <SelectContent side="top">
                            {[10, 20, 30, 40, 50].map((pageSize) => (
                                <SelectItem
                                    key={pageSize}
                                    value={`${pageSize}`}
                                >
                                    {pageSize}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
                <div className="flex whitespace-nowrap items-center justify-center text-sm font-medium">
                    <Trans>
                        <div className="hidden sm:block mr-1">Page</div>{' '}
                        {table.getState().pagination.pageIndex + 1} of{' '}
                        {table.getPageCount()}
                    </Trans>
                </div>
                <div className="flex items-center space-x-2">
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        onClick={() => table.setPageIndex(0)}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <span className="sr-only">
                            <Trans>Go to first page</Trans>
                        </span>
                        <ChevronsLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        <span className="sr-only">
                            <Trans>Go to previous page</Trans>
                        </span>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="h-8 w-8 p-0"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        <span className="sr-only">
                            <Trans>Go to next page</Trans>
                        </span>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="outline"
                        className="hidden h-8 w-8 p-0 lg:flex"
                        onClick={() =>
                            table.setPageIndex(table.getPageCount() - 1)
                        }
                        disabled={!table.getCanNextPage()}
                    >
                        <span className="sr-only">
                            <Trans>Go to last page</Trans>
                        </span>
                        <ChevronsRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    )
}
