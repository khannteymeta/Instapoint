"use client";

import { useEffect, useState } from "react";

import { QueryKeys } from "@/data/query_keys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { DataTable } from "./data-table";
import { columns as getColumns } from "./columns";
import { DataTableRowActions } from "./data-table-row-actions";
import { toast } from "sonner";
import { useAppContext } from "@/contexts/AppContext";
import { UserRequestAPI, UserResponse } from "@/data/backoffice/user";
import { UserRequestAPI as BusinessUserAPI } from "@/data/business/user";
import UserForm from "./user-form";
import { Session } from "next-auth";

export default function View(props: { session: Session | null }) {
  const { setTitle, isBo } = useAppContext();

  const [row, setRow] = useState<UserResponse | null>(null);
  const [showForm, setShowForm] = useState(false);

  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: [QueryKeys.bo.users],
    queryFn: () => (isBo ? UserRequestAPI.getAll() : BusinessUserAPI.getAll()),
    enabled: !!props.session?.user?.session_token,
  });

  useEffect(() => {
    if (setTitle) {
      setTitle("Users");
    }
  }, []);

  const handleDelete = async (id: string | number) => {
    // confirm action
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      await UserRequestAPI.delete(`${id}`);
      toast.success("User deleted successfully");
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
            ...getColumns(queryClient, {
              isBo,
            }),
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

      <UserForm
        showForm={showForm}
        setShowForm={setShowForm}
        data={query.data}
        row={row}
      />
    </>
  );
}
