import {
  constructTable,
  RowData,
  TableFeatures,
  TableOptions,
} from '@tanstack/table-core'
import { untrack } from 'solid-js'

import { createReactivity } from '~/hooks/table/createTableReactivity'

export const createSolidTable = <
  TFeatures extends TableFeatures,
  TData extends RowData,
>(
  options: TableOptions<TFeatures, TData>,
) => {
  const table = untrack(() =>
    constructTable({
      ...options,
      mergeOptions: (defaults, updates) =>
        Object.defineProperties(
          {},
          {
            ...Object.getOwnPropertyDescriptors(defaults),
            ...Object.getOwnPropertyDescriptors(updates),
          },
        ),
      features: {
        ...options.features,
        coreReactivityFeature: createReactivity(),
      },
    }),
  )
  const resolvedOptions = untrack(() => ({ ...table.options }))
  for (const key of [
    'data',
    'columns',
    'rowCount',
    'pageCount',
    'state',
  ] as const) {
    Object.defineProperty(resolvedOptions, key, {
      configurable: true,
      enumerable: true,
      get: () => (options as unknown as Record<string, unknown>)[key],
    })
  }
  untrack(() => table.setOptions(() => resolvedOptions))
  return table
}
