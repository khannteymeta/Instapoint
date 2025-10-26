import { ColumnDef } from '@tanstack/react-table';

import { DataTableToolbar } from './data-table-toolbar';
import { DataTable as BasedDataTable } from '@/components/datatable/index';

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[];
    data: TData[];
    onNew?: () => void;
    loading?: boolean;
    filters?: React.ReactNode;
}

export function DataTable<TData, TValue>({
    columns,
    data,
    onNew,
    loading,
    filters,
}: DataTableProps<TData, TValue>) {
    return (
        <BasedDataTable
            data={data}
            columns={columns}
            loading={loading}
            renderToolbar={(table) => {
                return (
                    <DataTableToolbar
                        table={table}
                        onNew={onNew}
                        filters={filters}
                    />
                );
            }}
        />
    );
}
