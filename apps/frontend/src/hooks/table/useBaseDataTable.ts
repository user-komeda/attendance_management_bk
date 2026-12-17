import {
  RowData,
  Table,
  stockFeatures,
  TableFeatures,
  tableFeatures,
} from '@tanstack/table-core'

// Solid 2 対応版の公開後は依存関係を更新し、以下の import に切り替える。
// import { createTable } from '@tanstack/solid-table'
import { createSolidTable as createTable } from '~/hooks/table/createSolidTable'
import { UseDataTableProps } from '~/hooks/table/useDataTable'
import { useDataTablePagination } from '~/hooks/table/useDataTablePagination'

type PaginationData = ReturnType<typeof useDataTablePagination>

export const useBaseDataTable = <TData extends RowData>(
  params: UseDataTableProps<TData>,
  paginationData: PaginationData,
): { table: Table<TableFeatures, TData> } => {
  const table = createTable<TableFeatures, TData>({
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
    get state() {
      return {
        pagination: paginationData.pagination(),
      }
    },
  })

  return {
    table,
  }
}
