import { renderHook, waitFor } from '@solidjs/testing-library'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { useFieldArray } from '~/hooks/useFieldArray'

describe('useFieldArray', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('初期状態で1件のフィールドを持つこと', () => {
    vi.stubGlobal('crypto', {
      randomUUID: vi.fn().mockReturnValue('field-1'),
    })

    const { result } = renderHook(() => useFieldArray())
    expect(result.fields()).toEqual([{ key: 'field-1' }])
  })

  it('appendでフィールドを追加できること', async () => {
    vi.stubGlobal('crypto', {
      randomUUID: vi
        .fn()
        .mockReturnValueOnce('field-1')
        .mockReturnValueOnce('field-2'),
    })

    const { result } = renderHook(() => useFieldArray())
    result.append()
    await waitFor(() =>
      expect(result.fields()).toEqual([{ key: 'field-1' }, { key: 'field-2' }]),
    )
  })

  it('removeは1件しかない場合は削除しないこと', async () => {
    vi.stubGlobal('crypto', {
      randomUUID: vi.fn().mockReturnValue('field-1'),
    })

    const { result } = renderHook(() => useFieldArray())
    result.remove('field-1')
    await waitFor(() => expect(result.fields()).toEqual([{ key: 'field-1' }]))
  })

  it('removeは2件以上の場合に対象キーを削除すること', async () => {
    vi.stubGlobal('crypto', {
      randomUUID: vi
        .fn()
        .mockReturnValueOnce('field-1')
        .mockReturnValueOnce('field-2')
        .mockReturnValueOnce('field-3'),
    })

    const { result } = renderHook(() => useFieldArray())
    result.append()
    result.append()
    await waitFor(() => expect(result.fields()).toHaveLength(3))
    result.remove('field-2')
    await waitFor(() =>
      expect(result.fields()).toEqual([{ key: 'field-1' }, { key: 'field-3' }]),
    )
  })
})
