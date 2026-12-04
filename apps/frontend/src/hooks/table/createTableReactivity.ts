import { TableReactivityBindings } from '@tanstack/table-core/reactivity'
import {
  createEffect,
  createMemo,
  createRoot,
  createSignal,
  onCleanup,
  untrack,
} from 'solid-js'

const createReadonlyAtom: TableReactivityBindings['createReadonlyAtom'] = (
  fn,
  options,
) => {
  const value = createMemo(fn, { equals: options?.compare })
  return {
    get: value,
    subscribe: (observer) =>
      createRoot((dispose) => {
        createEffect(value, (next) => {
          if (typeof observer === 'function') observer(next)
          else observer.next?.(next)
        })
        return { unsubscribe: dispose }
      }),
  }
}

const createWritableAtom: TableReactivityBindings['createWritableAtom'] = (
  initialValue,
  options,
) => {
  const [value, setValue] = createSignal(initialValue as never, {
    equals: options?.compare,
    ownedWrite: true,
  })
  return {
    get: value,
    set: (next) => {
      setValue(() =>
        typeof next === 'function'
          ? (next as (prev: typeof initialValue) => typeof initialValue)(
              value(),
            )
          : next,
      )
    },
    subscribe: (observer) =>
      createRoot((dispose) => {
        createEffect(value, (next) => {
          if (typeof observer === 'function') observer(next)
          else observer.next?.(next)
        })
        return { unsubscribe: dispose }
      }),
  }
}

export const createReactivity = (): TableReactivityBindings => {
  const subscriptions = new Set<{ unsubscribe: () => void }>()
  onCleanup(() =>
    subscriptions.forEach((subscription) => subscription.unsubscribe()),
  )
  return {
    createOptionsStore: true,
    wrapExternalAtoms: false,
    addSubscription: (subscription) => subscriptions.add(subscription),
    schedule: (fn) => queueMicrotask(fn),
    batch: (fn) => fn(),
    untrack,
    createReadonlyAtom,
    createWritableAtom,
  }
}
