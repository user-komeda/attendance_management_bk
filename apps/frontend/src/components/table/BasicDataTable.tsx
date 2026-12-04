import { useNavigate } from '@solidjs/router'
import {
  ColumnDef,
  HeaderGroup,
  RowData,
  TableFeatures,
} from '@tanstack/table-core'
import { createMemo, For, Show } from 'solid-js'

import { FailbackTable } from '~/components/table/failbackTable'
import { PaginationArea } from '~/components/table/paginationArea'
import { DataTableProps } from '~/components/table/type/type'
import { navigateRow } from '~/components/table/util/navigateRow'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '~/components/ui/table'
import { useDataTable } from '~/hooks/table/useDataTable'

const flexRender = <T,>(template: T | ((props: never) => T), props: unknown) =>
  typeof template === 'function'
    ? createMemo(() => (template as (props: never) => T)(props as never))
    : template

const TableHeadersContent = <TData extends RowData>(props: {
  headers: HeaderGroup<TableFeatures, TData>[]
}) => {
  return (
    <For each={props.headers}>
      {(headerGroup) => (
        <TableRow>
          <For each={headerGroup.headers}>
            {(header) => (
              <TableHead colspan={header.colSpan}>
                <Show when={!header.isPlaceholder}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext(),
                  )}
                </Show>
              </TableHead>
            )}
          </For>
        </TableRow>
      )}
    </For>
  )
}

const TableBodyContent = <TData extends RowData>(props: {
  table: ReturnType<typeof useDataTable<TData>>['table']
  columns: ColumnDef<TableFeatures, TData, unknown>[]
  getRowHref?: (row: TData) => string
}) => {
  const navigate = useNavigate()

  return (
    <Show
      when={props.table.getRowModel().rows.length}
      fallback={<FailbackTable length={props.columns.length} />}
    >
      <For each={props.table.getRowModel().rows}>
        {(row) => {
          const href = () => props.getRowHref?.(row.original)

          return (
            <TableRow
              data-state={row.getIsSelected() ? 'selected' : undefined}
              class={props.getRowHref ? 'cursor-pointer' : undefined}
              onClick={() => {
                navigateRow(navigate, href)
              }}
            >
              <For each={row.getVisibleCells()}>
                {(cell) => (
                  <TableCell>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                )}
              </For>
            </TableRow>
          )
        }}
      </For>
    </Show>
  )
}

export function BasicDataTable<TData extends RowData>(
  props: DataTableProps<TData>,
) {
  return (
    <div class="space-y-4">
      <div class="rounded-md border">
        <Table>
          <TableHeader>
            <TableHeadersContent<TData>
              headers={props.table.getHeaderGroups()}
            />
          </TableHeader>

          <TableBody>
            <TableBodyContent {...props} />
          </TableBody>
        </Table>
      </div>
      <PaginationArea {...props.paginationData} />
    </div>
  )
}
