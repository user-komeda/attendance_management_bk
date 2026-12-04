import { createEffect, createSignal, onCleanup } from 'solid-js'

import type { Setter } from 'solid-js'

const createLoader =
  <S, T>(options: {
    fetcher: (source: S) => Promise<T>
    setValue: Setter<T | undefined>
    setError: Setter<unknown>
    setLoading: Setter<boolean>
    state: { version: number; disposed: boolean }
  }) =>
  async (input: S): Promise<T> => {
    const { fetcher, setValue, setError, setLoading, state } = options
    const request = ++state.version
    setLoading(true)
    setError(undefined)
    try {
      const result = await fetcher(input)
      if (!state.disposed && request === state.version) setValue(() => result)
      return result
    } catch (reason) {
      if (!state.disposed && request === state.version) setError(() => reason)
      throw reason
    } finally {
      if (!state.disposed && request === state.version) setLoading(false)
    }
  }

const createValueReader =
  <T>(value: () => T, error: () => unknown) =>
  () => {
    const reason = error()
    if (reason !== undefined) throw reason
    return value()
  }

const registerCleanup = (state: { version: number; disposed: boolean }) => {
  onCleanup(() => {
    state.disposed = true
    state.version++
  })
}

export const useAsyncData = <S, T>(
  source: () => S | undefined,
  fetcher: (source: S) => Promise<T>,
) => {
  const [value, setValue] = createSignal<T | undefined>(undefined, {
    ownedWrite: true,
  })
  const [error, setError] = createSignal<unknown>(undefined, {
    ownedWrite: true,
  })
  const [loading, setLoading] = createSignal(source() !== undefined, {
    ownedWrite: true,
  })
  const state = { version: 0, disposed: false }

  registerCleanup(state)

  const load = createLoader({ fetcher, setValue, setError, setLoading, state })

  createEffect(source, (input) => {
    if (input === undefined) {
      state.version++
      setValue(undefined)
      setError(undefined)
      setLoading(false)
      return
    }
    void load(input).catch(() => undefined)
  })

  return {
    value: createValueReader(value, error),
    loading,
    refetch: (input?: S) => {
      const current = input === undefined ? source() : input
      return current === undefined ? Promise.resolve(undefined) : load(current)
    },
  }
}
