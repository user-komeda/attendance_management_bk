import type { ComponentProps, JSX } from '@solidjs/web'
import { omit } from 'solid-js'

import {
  Select,
  SelectContent as SdkSelectContent,
  SelectItem as SdkSelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectTrigger as SdkSelectTrigger,
  SelectValue,
} from '@ui-sdk/solid/select'

import { cn } from '~/lib/utils'

const SelectTrigger = (props: ComponentProps<typeof SdkSelectTrigger>) => {
  const others = omit(props, 'class')
  return (
    <SdkSelectTrigger
      class={cn(
        'border-input ring-offset-background placeholder:text-muted-foreground focus:ring-ring flex h-10 w-full items-center justify-between rounded-md border bg-transparent px-3 py-2 text-sm focus:ring-2 focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
        props.class,
      )}
      {...others}
    />
  )
}

const SelectContent = (props: ComponentProps<typeof SdkSelectContent>) => {
  const others = omit(props, 'class')
  return (
    <SdkSelectContent
      class={cn(
        'bg-popover text-popover-foreground animate-in fade-in-80 relative z-50 min-w-32 overflow-hidden rounded-md border shadow-md',
        props.class,
      )}
      {...others}
    />
  )
}

const SelectItem = (
  props: Omit<ComponentProps<typeof SdkSelectItem>, 'children'> & {
    children?: JSX.Element
  },
) => {
  const others = omit(props, 'class', 'children')
  return (
    <SdkSelectItem
      class={cn(
        'focus:bg-accent focus:text-accent-foreground relative mt-0 flex w-full cursor-default items-center rounded-sm py-1.5 pr-8 pl-2 text-sm outline-none select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        props.class,
      )}
      {...others}
    >
      <SelectItemIndicator class="absolute right-2 flex size-3.5 items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-4"
        >
          <path stroke="none" d="M0 0h24v24H0z" fill="none" />
          <path d="M5 12l5 5l10 -10" />
        </svg>
      </SelectItemIndicator>
      <SelectItemText>{props.children}</SelectItemText>
    </SdkSelectItem>
  )
}

export { Select, SelectValue, SelectTrigger, SelectContent, SelectItem }
