import type { ComponentProps } from '@solidjs/web'
import {
  Checkbox as SdkCheckbox,
  CheckboxIndicator,
} from '@ui-sdk/solid/checkbox'
import { omit } from 'solid-js'

import { cn } from '~/lib/utils'

type CheckboxProps = Omit<ComponentProps<typeof SdkCheckbox>, 'class'> & {
  class?: string
}

const Checkbox = (props: CheckboxProps) => {
  const rest = omit(props, 'class', 'children')
  return (
    <SdkCheckbox
      {...rest}
      class={cn(
        'group/checkbox peer border-primary focus-visible:ring-ring data-checked:bg-primary data-checked:text-primary-foreground data-indeterminate:bg-primary data-indeterminate:text-primary-foreground relative flex size-4 shrink-0 items-center justify-center rounded-sm border outline-none focus-visible:ring-2 data-checked:border-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-indeterminate:border-none',
        props.class,
      )}
    >
      <CheckboxIndicator>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          class="size-4 group-data-indeterminate/checkbox:hidden"
        >
          <path d="M5 12l5 5l10 -10" />
        </svg>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          class="hidden size-4 group-data-indeterminate/checkbox:block"
        >
          <path d="M5 12l14 0" />
        </svg>
      </CheckboxIndicator>
    </SdkCheckbox>
  )
}

export { Checkbox, type CheckboxProps }
