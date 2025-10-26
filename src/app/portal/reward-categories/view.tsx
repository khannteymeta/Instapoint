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
  BSCategoryAPI,
  CategoryResponse,
} from "@/data/business/reward_category";
import RewardCategoryForm from "./reward-category-form";
import { Session } from "next-auth";
import { BOCategoryAPI } from "@/data/backoffice/reward_category";

export default function View(props: { session: Session | null }) {
  const { setTitle } = useAppContext();

  // write function to reuse it
  const isBo = props.session?.user?.role === "superadmin";

  const [row, setRow] = useState<CategoryResponse | null>(null);
  const [showForm, setShowForm] = useState(false);

  const query = useQuery({
    queryKey: [QueryKeys.bs.rewardCategories],
    queryFn: () => (isBo ? BOCategoryAPI.getAll() : BSCategoryAPI.getAll()),
    enabled: !!props.session?.user?.session_token,
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("Reward Categories");
    }
  }, []);

  const handleDelete = async (id: string | number) => {
    // confirm action
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await (isBo ? BOCategoryAPI : BSCategoryAPI).cancel(`${id}`);
      toast.success("Category deleted successfully");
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

      <RewardCategoryForm
        showForm={showForm}
        setShowForm={setShowForm}
        data={query.data}
        row={row}
      />
    </>
  );
}
