"use client";

import { useEffect, useState } from "react";
import { QueryKeys } from "@/data/query_keys";
import { useQuery } from "@tanstack/react-query";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import { DataTableRowActions } from "./data-table-row-actions";
import { toast } from "sonner";
import { useAppContext } from "@/contexts/AppContext";
import {
  BSCustomerGroupAPI,
  CustomerGroupResponse,
} from "@/data/business/customer_group";
import CustomerGroupForm from "./customer-group-form";
import { Session } from "next-auth";

export default function View(props: { session: Session | null }) {
  const { setTitle } = useAppContext();

  const [row, setRow] = useState<CustomerGroupResponse | null>(null);
  const [showForm, setShowForm] = useState(false);

  const query = useQuery({
    queryKey: [QueryKeys.bs.customerGroups],
    queryFn: () => BSCustomerGroupAPI.getAll({ includes: "parent" }),
    enabled: !!props.session?.user?.session_token,
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("Customer Groups");
    }
  }, []);

  const handleDelete = async (id: string | number) => {
    // confirm action
    if (
      !window.confirm("Are you sure you want to delete this customer group?")
    ) {
      return;
    }

    try {
      await BSCustomerGroupAPI.cancel(`${id}`);
      toast.success("Customer group deleted successfully");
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

      <CustomerGroupForm
        showForm={showForm}
        setShowForm={setShowForm}
        data={query.data}
        row={row}
      />
    </>
  );
}
