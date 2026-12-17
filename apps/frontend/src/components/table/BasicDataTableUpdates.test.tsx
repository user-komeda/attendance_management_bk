import { fireEvent, render, screen, waitFor } from '@solidjs/testing-library'
import { ColumnDef, TableFeatures } from '@tanstack/table-core'
import { createSignal } from 'solid-js'
import { describe, it, expect, vi } from 'vitest'

import { BasicDataTable } from '~/components/table/BasicDataTable'
import { useDataTable } from '~/hooks/table/useDataTable'
import { PaginationMeta } from '~/schema/api/paginationMetas'

vi.mock('@solidjs/router', async (importOriginal) => ({
  ...((await importOriginal()) as Record<string, unknown>),
  useNavigate: () => vi.fn(),
}))

interface TestData {
  id: string
  name: string
}

const columns: ColumnDef<TableFeatures, TestData, unknown>[] = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Name' },
]
const paginationMeta: Omit<PaginationMeta, 'searchQuery'> = {
  page: 1,
  perPage: 10,
  totalPages: 1,
  totalCount: 1,
}

describe('BasicDataTable updates', () => {
  it('データと行選択の変更を表示に反映すること', async () => {
    const Wrapper = () => {
      const [data, setData] = createSignal<TestData[]>([])
      const { table, ...paginationData } = useDataTable<TestData>({
        columns,
        get data() {
          return data()
        },
        paginationMeta,
        onPageChange: vi.fn(),
        onPageSizeChange: vi.fn(),
        selectable: true,
      })
      return (
        <>
          <button onClick={() => setData([{ id: '2', name: 'Updated' }])}>
            Load
          </button>
          <button onClick={() => table.setRowSelection({ '0': true })}>
            Select
          </button>
          <button onClick={() => table.setOptions((current) => current)}>
            Update options
          </button>
          <button onClick={() => setData([{ id: '3', name: 'Replaced' }])}>
            Replace
          </button>
          <BasicDataTable
            table={table}
            columns={columns}
            paginationData={paginationData}
          />
        </>
      )
    }
    render(() => <Wrapper />)
    fireEvent.click(screen.getByText('Load'))
    await waitFor(() => expect(screen.getByText('Updated')).toBeInTheDocument())
    fireEvent.click(screen.getByText('Select'))
    await waitFor(() =>
      expect(screen.getByText('Updated').closest('tr')).toHaveAttribute(
        'data-state',
        'selected',
      ),
    )
    fireEvent.click(screen.getByText('Update options'))
    fireEvent.click(screen.getByText('Replace'))
    await waitFor(() =>
      expect(screen.getByText('Replaced')).toBeInTheDocument(),
    )
    expect(screen.queryByText('Updated')).not.toBeInTheDocument()
  })

  it('ページ移動と応答更新後もページ情報と選択表示が更新されること', async () => {
    const onPageChange = vi.fn()
    const Wrapper = () => {
      const [meta, setMeta] = createSignal({
        ...paginationMeta,
        totalPages: 2,
        totalCount: 2,
      })
      const [data, setData] = createSignal<TestData[]>([
        { id: '1', name: 'First' },
      ])
      const { table, ...paginationData } = useDataTable<TestData>({
        columns,
        get data() {
          return data()
        },
        get paginationMeta() {
          return meta()
        },
        onPageChange,
        onPageSizeChange: vi.fn(),
        selectable: true,
      })
      return (
        <>
          <button onClick={() => table.setRowSelection({ '0': true })}>
            Select row
          </button>
          <button onClick={() => table.setRowSelection({})}>
            Clear selection
          </button>
          <button
            onClick={() => {
              setData([{ id: '2', name: 'Second' }])
              setMeta({
                ...paginationMeta,
                page: 2,
                totalPages: 2,
                totalCount: 2,
              })
            }}
          >
            Receive page
          </button>
          <button
            onClick={() =>
              setMeta({
                ...paginationMeta,
                page: 3,
                totalPages: 3,
                totalCount: 3,
              })
            }
          >
            Change metadata
          </button>
          <BasicDataTable
            table={table}
            columns={columns}
            paginationData={paginationData}
          />
        </>
      )
    }
    render(() => <Wrapper />)
    expect(screen.getByText('1 / 2 ページ')).toBeInTheDocument()
    expect(screen.getByText('Previous')).toBeDisabled()
    fireEvent.click(screen.getByText('Select row'))
    await waitFor(() =>
      expect(screen.getByText('First').closest('tr')).toHaveAttribute(
        'data-state',
        'selected',
      ),
    )
    fireEvent.click(screen.getByText('Clear selection'))
    await waitFor(() =>
      expect(screen.getByText('First').closest('tr')).not.toHaveAttribute(
        'data-state',
      ),
    )
    fireEvent.click(screen.getByText('Next'))
    expect(onPageChange).toHaveBeenCalledWith(2, 10)
    await waitFor(() =>
      expect(screen.getByText('2 / 2 ページ')).toBeInTheDocument(),
    )
    expect(screen.getByText('Next')).toBeDisabled()
    fireEvent.click(screen.getByText('Receive page'))
    await waitFor(() => expect(screen.getByText('Second')).toBeInTheDocument())
    expect(screen.queryByText('First')).not.toBeInTheDocument()
    expect(screen.getByText('Previous')).not.toBeDisabled()
    fireEvent.click(screen.getByText('Previous'))
    expect(onPageChange).toHaveBeenLastCalledWith(1, 10)
    await waitFor(() =>
      expect(screen.getByText('1 / 2 ページ')).toBeInTheDocument(),
    )
    fireEvent.click(screen.getByText('Change metadata'))
    await waitFor(() =>
      expect(screen.getByText('3 / 3 ページ')).toBeInTheDocument(),
    )
    expect(screen.getByText('Next')).toBeDisabled()
  })
})
