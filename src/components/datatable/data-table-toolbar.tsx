import { Table } from '@tanstack/react-table'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DataTableViewOptions } from '@/components/datatable/data-table-view-options'

import { DataTableFacetedFilter } from '@/components/datatable/data-table-faceted-filter'
import { File, PlusCircle, X } from 'lucide-react'

interface DataTableToolbarProps<TData> {
    table: Table<TData>
    onNew?: () => void
    onExport?: () => void

    renderFilterStatus?: (table: Table<TData>) => React.ReactNode
}

export function DataTableToolbar<TData>({
    table,
    onNew,
    onExport,
    renderFilterStatus = (table) => {
        const statuses = [
            { value: 'active', label: 'Active' },
            { value: 'terminated', label: 'Terminated' },
        ]

        return (
            table.getColumn('status') && (
                <DataTableFacetedFilter
                    column={table.getColumn('status')}
                    title="Status"
                    options={statuses}
                />
            )
        )
    },
}: DataTableToolbarProps<TData>) {
    const isFiltered = table.getState().columnFilters.length > 0

    return (
        <div className="flex items-center justify-between space-x-2">
            <div className="flex flex-1 items-center space-x-2">
                <Input
                    placeholder="Filter by name..."
                    value={
                        (table.getColumn('name')?.getFilterValue() as string) ??
                        ''
                    }
                    onChange={(event) =>
                        table
                            .getColumn('name')
                            ?.setFilterValue(event.target.value)
                    }
                    className="h-8 w-[150px] lg:w-[250px] dark:border-slate-700"
                />
                {renderFilterStatus(table)}
                {isFiltered && (
                    <Button
                        variant="ghost"
                        onClick={() => table.resetColumnFilters()}
                        className="h-8 px-2 lg:px-3"
                    >
                        Reset
                        <X className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
            <DataTableViewOptions table={table} />
            {onExport && (
                <Button size="sm" variant="outline" className="h-8 gap-1">
                    <File className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Export
                    </span>
                </Button>
            )}
            {onNew && (
                <Button size="sm" className="h-8 gap-1">
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        New Record
                    </span>
                </Button>
            )}
        </div>
    )
}
