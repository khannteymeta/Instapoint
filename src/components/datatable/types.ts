import { ColumnDef } from "@tanstack/react-table";
import { JSX } from "react/jsx-dev-runtime";

export interface FilterOption {
  value: string;
  label: string;
  icon?: JSX.Element;
}

export type ColumnDefExtended<TData, TValue = unknown> = ColumnDef<
  TData,
  TValue
> & {
  /**
   * Whether the column is visible or not in the table view (but still available in the column picker)
   * @default true
   */
  visibleByDefault?: boolean;
};
