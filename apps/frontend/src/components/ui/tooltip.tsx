import type { ComponentProps } from '@solidjs/web'
import { omit } from 'solid-js'

import {
  Tooltip as SdkTooltip,
  TooltipTrigger as SdkTooltipTrigger,
  TooltipContent as SdkTooltipContent,
} from '@ui-sdk/solid/tooltip'

import { cn } from '~/lib/utils'

const TooltipTrigger = SdkTooltipTrigger

const Tooltip = SdkTooltip

type TooltipContentProps = Omit<
  ComponentProps<typeof SdkTooltipContent>,
  'class'
> & { class?: string }

const TooltipContent = (props: TooltipContentProps) => {
  const others = omit(props, 'class')
  return (
    <SdkTooltipContent
      class={cn(
        'bg-popover text-popover-foreground data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 z-50 origin-[var(--transform-origin)] overflow-hidden rounded-md border px-3 py-1.5 text-sm shadow-md',
        props.class,
      )}
      {...others}
    />
  )
}

export { Tooltip, TooltipTrigger, TooltipContent }
