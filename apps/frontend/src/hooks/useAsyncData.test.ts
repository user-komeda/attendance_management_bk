import { renderHook, waitFor } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { useAsyncData } from '~/hooks/useAsyncData'

describe('useAsyncData', () => {
  it('loadingと再取得の競合を扱うこと', async () => {
    let resolveInitial!: (value: string) => void
    let resolveRefresh!: (value: string) => void
    const fetcher = vi
      .fn()
      .mockReturnValueOnce(
        new Promise<string>((resolve) => {
          resolveInitial = resolve
        }),
      )
      .mockReturnValueOnce(
        new Promise<string>((resolve) => {
          resolveRefresh = resolve
        }),
      )
    const { result } = renderHook(() => useAsyncData(() => true, fetcher))

    expect(result.loading()).toBe(true)
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(1))
    const refresh = result.refetch()
    resolveRefresh('new')
    await refresh
    await waitFor(() => expect(result.value()).toBe('new'))
    resolveInitial('old')
    await waitFor(() => expect(result.loading()).toBe(false))
    expect(result.value()).toBe('new')
  })

  it('再取得のエラーを返し読み出し時にも伝えること', async () => {
    const failure = new Error('failed')
    const fetcher = vi
      .fn()
      .mockResolvedValueOnce('ok')
      .mockRejectedValueOnce(failure)
    const { result } = renderHook(() => useAsyncData(() => true, fetcher))
    await waitFor(() => expect(result.value()).toBe('ok'))
    await expect(result.refetch()).rejects.toThrow('failed')
    await waitFor(() => expect(() => result.value()).toThrow('failed'))
    expect(result.loading()).toBe(false)
  })

  it('入力が未定義なら状態をリセットし明示的な入力で再取得できること', async () => {
    const [source, setSource] = createSignal<string | undefined>('first')
    const fetcher = vi.fn(async (input: string) => input)
    const { result } = renderHook(() => useAsyncData(source, fetcher))
    await waitFor(() => expect(result.value()).toBe('first'))
    setSource(undefined)
    await waitFor(() => expect(result.value()).toBeUndefined())
    expect(result.loading()).toBe(false)
    expect(await result.refetch()).toBeUndefined()
    expect(fetcher).toHaveBeenCalledTimes(1)
    expect(await result.refetch('explicit')).toBe('explicit')
    expect(result.value()).toBe('explicit')
  })

  it('古いリクエストの失敗が新しい結果を上書きしないこと', async () => {
    let rejectInitial!: (reason: Error) => void
    const fetcher = vi
      .fn()
      .mockReturnValueOnce(
        new Promise<string>((_, reject) => {
          rejectInitial = reject
        }),
      )
      .mockResolvedValueOnce('new')
    const { result } = renderHook(() => useAsyncData(() => true, fetcher))
    await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(1))
    await result.refetch()
    rejectInitial(new Error('old failure'))
    await waitFor(() => expect(result.value()).toBe('new'))
    expect(result.loading()).toBe(false)
  })

  it('破棄後にリクエストが完了してもエラーを伝播すること', async () => {
    let reject!: (reason: Error) => void
    const fetcher = vi.fn().mockReturnValue(
      new Promise<string>((_, rejectPromise) => {
        reject = rejectPromise
      }),
    )
    const { result, cleanup } = renderHook(() =>
      useAsyncData(() => undefined, fetcher),
    )
    const request = result.refetch(true)
    cleanup()
    reject(new Error('disposed'))
    await expect(request).rejects.toThrow('disposed')
  })
})
