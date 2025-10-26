import { VisibilityState } from "@tanstack/react-table";
import { ColumnDefExtended } from "./types";

// export function getColumnsVisibilityState<TData, TValue>(
//   columns: ColumnDefExtended<TData, TValue>[]
// ): VisibilityState {
//   return columns.reduce<VisibilityState>((acc, column) => {
//     if (column.enableHiding === false) return acc;
//     const id = column.id ?? column?.accessorKey;
//     if (id && column.visibleByDefault === false) {
//       acc[id] = false;
//     }
//     return acc;
//   }, {});
// }


export function getColumnsVisibilityState<TData, TValue>(
  columns: ColumnDefExtended<TData, TValue>[]
): VisibilityState {
  return columns.reduce<VisibilityState>((acc, column) => {
    if (column.enableHiding === false) return acc;
    const id = column.id;
    if (id && column.visibleByDefault === false) {
      acc[id] = false;
    }
    return acc;
  }, {});
}