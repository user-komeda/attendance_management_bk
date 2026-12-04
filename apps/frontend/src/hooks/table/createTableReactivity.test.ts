import { createRoot } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import { createReactivity } from '~/hooks/table/createTableReactivity'

describe('createReactivity', () => {
  it('updates writable and derived atoms and notifies both observer forms', async () => {
    let dispose!: () => void
    const functionObserver = vi.fn()
    const objectObserver = vi.fn()
    const derivedFunctionObserver = vi.fn()
    const derivedObjectObserver = vi.fn()
    const { writable, derived, subscriptions } = createRoot((rootDispose) => {
      dispose = rootDispose
      const reactivity = createReactivity()
      const writable = reactivity.createWritableAtom(1)
      const derived = reactivity.createReadonlyAtom(() => writable.get() * 2)
      const subscriptions = [
        writable.subscribe(functionObserver),
        writable.subscribe({ next: objectObserver }),
        writable.subscribe({}),
        derived.subscribe(derivedFunctionObserver),
        derived.subscribe({ next: derivedObjectObserver }),
        derived.subscribe({}),
      ]
      return { writable, derived, subscriptions }
    })

    await Promise.resolve()
    expect(writable.get()).toBe(1)
    expect(derived.get()).toBe(2)
    writable.set(3)
    await Promise.resolve()
    writable.set((previous) => previous + 1)
    await Promise.resolve()
    expect(writable.get()).toBe(4)
    expect(derived.get()).toBe(8)
    expect(functionObserver).toHaveBeenLastCalledWith(4)
    expect(objectObserver).toHaveBeenLastCalledWith(4)
    expect(derivedFunctionObserver).toHaveBeenLastCalledWith(8)
    expect(derivedObjectObserver).toHaveBeenLastCalledWith(8)

    subscriptions.forEach((subscription) => subscription.unsubscribe())
    functionObserver.mockClear()
    derivedObjectObserver.mockClear()
    writable.set(5)
    await Promise.resolve()
    expect(functionObserver).not.toHaveBeenCalled()
    expect(derivedObjectObserver).not.toHaveBeenCalled()
    dispose()
  })

  it('uses custom equality for writable and readonly atoms', () => {
    createRoot((dispose) => {
      const reactivity = createReactivity()
      const compare = vi.fn((a: number, b: number) => a === b)
      const writable = reactivity.createWritableAtom<number>(1, {
        debugName: 'writable',
        compare,
      })
      const derived = reactivity.createReadonlyAtom(() => writable.get() % 2, {
        debugName: 'derived',
        compare,
      })
      expect(derived.get()).toBe(1)
      writable.set(3)
      expect(derived.get()).toBe(1)
      expect(compare).toHaveBeenCalled()
      dispose()
    })
  })

  it('cleans up registered subscriptions and exposes scheduling primitives', async () => {
    const unsubscribe = vi.fn()
    let dispose!: () => void
    const reactivity = createRoot((rootDispose) => {
      dispose = rootDispose
      return createReactivity()
    })
    expect(reactivity.createOptionsStore).toBe(true)
    expect(reactivity.wrapExternalAtoms).toBe(false)
    reactivity.addSubscription({ unsubscribe })
    const callback = vi.fn()
    reactivity.batch(callback)
    expect(callback).toHaveBeenCalledTimes(1)
    expect(reactivity.untrack(() => 42)).toBe(42)
    reactivity.schedule(callback)
    expect(callback).toHaveBeenCalledTimes(1)
    await Promise.resolve()
    expect(callback).toHaveBeenCalledTimes(2)
    dispose()
    expect(unsubscribe).toHaveBeenCalledTimes(1)
  })
})
