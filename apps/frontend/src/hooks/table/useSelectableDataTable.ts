import {
  RowData,
  RowSelectionState,
  Table,
  stockFeatures,
  TableFeatures,
  tableFeatures,
  Updater,
} from '@tanstack/table-core'
import { createSignal } from 'solid-js'

import { createSolidTable } from '~/hooks/table/createSolidTable'
import { UseDataTableProps } from '~/hooks/table/useDataTable'
import { useDataTablePagination } from '~/hooks/table/useDataTablePagination'

type PaginationData = ReturnType<typeof useDataTablePagination>

export const useSelectableDataTable = <TData extends RowData>(
  params: UseDataTableProps<TData>,
  paginationData: PaginationData,
): {
  table: Table<TableFeatures, TData>
  rowSelection: () => RowSelectionState
  // eslint-disable-next-line max-lines-per-function
} => {
  const [rowSelection, setRowSelection] = createSignal<RowSelectionState>(
    {},
    { ownedWrite: true },
  )

  const table = createSolidTable<TableFeatures, TData>({
    features: tableFeatures(stockFeatures),
    get data() {
      return params.data
    },
    get columns() {
      return params.columns
    },
    get rowCount() {
      return params.paginationMeta.totalCount ?? 0
    },
    get pageCount() {
      return paginationData.pageCount()
    },
    manualPagination: true,
    enableRowSelection: true,
    onRowSelectionChange: (updater: Updater<RowSelectionState>) => {
      setRowSelection((current) =>
        typeof updater === 'function' ? updater(current) : updater,
      )
    },
    get state() {
      return {
        pagination: paginationData.pagination(),
        rowSelection: rowSelection(),
      }
    },
  })

  return {
    table,
    rowSelection,
  }
}
