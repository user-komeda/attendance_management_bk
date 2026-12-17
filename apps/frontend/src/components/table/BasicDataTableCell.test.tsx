import { fireEvent, render, screen, waitFor } from '@solidjs/testing-library'
import { ColumnDef, TableFeatures } from '@tanstack/table-core'
import { createSignal } from 'solid-js'
import { it, expect, vi } from 'vitest'

import { BasicDataTable } from '~/components/table/BasicDataTable'
import { useDataTable } from '~/hooks/table/useDataTable'

vi.mock('@solidjs/router', async (importOriginal) => ({
  ...((await importOriginal()) as Record<string, unknown>),
  useNavigate: () => vi.fn(),
}))

it('セルテンプレート内で直接読んだリアクティブな値を更新すること', async () => {
  const Wrapper = () => {
    const [suffix, setSuffix] = createSignal('before')
    const reactiveColumns: ColumnDef<
      TableFeatures,
      { id: string; name: string },
      unknown
    >[] = [
      {
        accessorKey: 'name',
        cell: (context) => `${context.getValue()} ${suffix()}`,
      },
    ]
    const { table, ...paginationData } = useDataTable({
      columns: reactiveColumns,
      data: [{ id: '1', name: 'Item' }],
      paginationMeta: { page: 1, perPage: 10, totalPages: 1, totalCount: 1 },
      onPageChange: vi.fn(),
      onPageSizeChange: vi.fn(),
    })
    return (
      <>
        <button onClick={() => setSuffix('after')}>Change cell</button>
        <BasicDataTable
          table={table}
          columns={reactiveColumns}
          paginationData={paginationData}
        />
      </>
    )
  }
  render(() => <Wrapper />)
  expect(screen.getByText('Item before')).toBeInTheDocument()
  fireEvent.click(screen.getByText('Change cell'))
  await waitFor(() =>
    expect(screen.getByText('Item after')).toBeInTheDocument(),
  )
  expect(screen.queryByText('Item before')).not.toBeInTheDocument()
})
