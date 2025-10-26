"use client";

import { Row } from "@tanstack/react-table";
import { Eye } from "lucide-react";
import { Trans } from "@/components/translator";

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
  onView?: () => void;
}

export function DataTableRowActions<TData>({
  onView,
}: DataTableRowActionsProps<TData>) {
  if (!onView) {
    return null;
  }

  return (
    <button
      onClick={onView}
      className="flex items-center gap-2 px-3 py-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
    >
      <Eye className="h-4 w-4" />
      <Trans>View</Trans>
    </button>
  );
}
