"use client";

import { useEffect, useState } from "react";

import { QueryKeys } from "@/data/query_keys";
import { useQuery } from "@tanstack/react-query";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import { DataTableRowActions } from "./data-table-row-actions";
import { toast } from "sonner";
import { useAppContext } from "@/contexts/AppContext";
import { CustomerAPI, CustomerResponse } from "@/data/business/customer";
import CustomerForm from "./customer-form";

export default function View() {
  const { setTitle } = useAppContext();

  const [row, setRow] = useState<CustomerResponse | null>(null);
  const [showForm, setShowForm] = useState(false);

  const query = useQuery({
    queryKey: [QueryKeys.bs.customers],
    queryFn: () => CustomerAPI.getAll(),
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("Customers");
    }
  }, []);

  const handleDelete = async (id: string | number) => {
    // confirm action
    if (!window.confirm("Are you sure you want to delete this customer?")) {
      return;
    }

    try {
      await CustomerAPI.delete(`${id}`);
      toast.success("Customer deleted successfully");
      query.refetch();
    } catch (e) {
      const err = e as Error;
      toast.error(err.message);
    }
  };

  return (
    <>
      <div className="m-4">
        <DataTable
          data={query.data || []}
          loading={query.isFetching}
          columns={[
            ...columns,
            {
              id: "actions",
              cell: ({ row }) => (
                <DataTableRowActions
                  row={row}
                  onEdit={() => {
                    setRow(row.original);
                    setShowForm(true);
                  }}
                  onDelete={() => {
                    handleDelete(row.original.id);
                  }}
                />
              ),
              enableGlobalFilter: false,
            },
          ]}
          onNew={() => {
            setRow(null);
            setShowForm(true);
          }}
        />
      </div>

      <CustomerForm
        showForm={showForm}
        setShowForm={setShowForm}
        data={query.data}
        row={row}
      />
    </>
  );
}
