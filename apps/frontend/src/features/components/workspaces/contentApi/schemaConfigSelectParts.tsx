import { For, Show } from 'solid-js'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select'
import { fieldTypeOptions } from '~/features/components/workspaces/contentApi/schemaConfigParts'
import { CreateContentApiResult } from '~/hooks/contentApi/types/types'
import { findError } from '~/util/error'

export const FieldTypeSelect = (props: {
  id: string
  name: string
  result: CreateContentApiResult | undefined
}) => {
  return (
    <div class="space-y-2">
      <label for={props.id} class="text-base font-bold text-slate-950">
        種類
      </label>

      <Select name={props.name} items={fieldTypeOptions} placeholder="未選択">
        <SelectTrigger
          id={props.id}
          class="h-10 border-rose-500 bg-rose-50 text-sm focus:ring-rose-500"
        >
          <SelectValue />
        </SelectTrigger>

        <SelectContent>
          <For each={fieldTypeOptions}>
            {(item) => <SelectItem value={item.value}>{item.label}</SelectItem>}
          </For>
        </SelectContent>
      </Select>

      <Show when={findError(props.result, props.name)}>
        {(message) => <p class="text-xs text-rose-500">{message()}</p>}
      </Show>
    </div>
  )
}
