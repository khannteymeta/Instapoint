"use client";

import { useEffect, useRef, useState } from "react";

import { QueryKeys } from "@/data/query_keys";
import { useQuery } from "@tanstack/react-query";
import { DataTable } from "./data-table";
import { columns } from "./columns";
import { DataTableRowActions } from "./data-table-row-actions";
import { toast } from "sonner";
import { useAppContext } from "@/contexts/AppContext";
import ApiKeyForm from "./apikey-form";
import { ApiKeyAPI, ApiKeyResponse } from "@/data/backoffice/apikey";
import { DataTableMerchantFacetedFilter } from "@/components/datatable/data-table-merchant-filter";
import { MerchantAPI } from "@/data/backoffice/merchant";

export default function View() {
  const { setTitle } = useAppContext();

  const [row, setRow] = useState<ApiKeyResponse | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedMerchant, setSelectedMerchant] = useState<string | null>(null);

  const query = useQuery({
    queryKey: [QueryKeys.bo.apikeys, selectedMerchant],
    queryFn: () =>
      ApiKeyAPI.getAll({
        merchant_id: selectedMerchant || undefined,
      }),
  });

  const merchantFetchCount = useRef(0);
  const merchantQuery = useQuery({
    queryKey: [QueryKeys.bo.merchants],
    queryFn: async () => {
      const result = await MerchantAPI.getAll({
        // active: true,
        option_mode: true,
      });
      merchantFetchCount.current++;
      if (!selectedMerchant && result.length > 0) {
        setSelectedMerchant(result[0].id);
      }

      return result;
    },
    refetchOnWindowFocus: false,
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("API Keys");
    }
  }, []);

  const handleDelete = async (id: string | number) => {
    // confirm action
    if (!window.confirm("Are you sure you want to delete this API Key?")) {
      return;
    }

    try {
      await ApiKeyAPI.delete(`${id}`);
      toast.success("API Key deleted successfully");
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
          filters={
            <DataTableMerchantFacetedFilter
              title="Merchant"
              options={
                merchantQuery.data?.map((item) => {
                  return {
                    label: item.name,
                    value: item.id,
                  };
                }) || []
              }
              values={
                selectedMerchant && merchantFetchCount.current === 1
                  ? [selectedMerchant]
                  : undefined
              }
              onChange={(value) => {
                setSelectedMerchant(value?.[0] || null);
              }}
            />
          }
        />
      </div>

      <ApiKeyForm
        showForm={showForm}
        setShowForm={setShowForm}
        data={query.data}
        row={row}
      />
    </>
  );
}
