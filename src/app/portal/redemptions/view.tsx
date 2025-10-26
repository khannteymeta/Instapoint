"use client";

import { useEffect, useState } from "react";

import { QueryKeys } from "@/data/query_keys";
import { useQuery } from "@tanstack/react-query";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import { DataTableRowActions } from "./data-table-row-actions";
import { toast } from "sonner";
import { useAppContext } from "@/contexts/AppContext";
import { TierAPI } from "@/data/business/tier";
import RedemptionForm from "./redemption-form";
import { RedemptionAPI, RedemptionResponse } from "@/data/business/redemption";

export default function View() {
  const { setTitle } = useAppContext();

  const [row, setRow] = useState<RedemptionResponse | null>(null);
  const [showForm, setShowForm] = useState(false);

  const query = useQuery({
    queryKey: [QueryKeys.bs.redemptions],
    queryFn: () => RedemptionAPI.getAll(),
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("Redemptions");
    }
  }, []);

  const handleDelete = async (id: string | number) => {
    // confirm action
    if (!window.confirm("Are you sure you want to delete this tier?")) {
      return;
    }

    try {
      await TierAPI.delete(`${id}`);
      toast.success("Tier deleted successfully");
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

      <RedemptionForm
        showForm={showForm}
        setShowForm={setShowForm}
        data={query.data}
        row={row}
      />
    </>
  );
}
