import type { ComponentProps } from '@solidjs/web'
import { omit } from 'solid-js'

import {
  Radio as SdkRadio,
  RadioGroup as SdkRadioGroup,
  RadioIndicator,
} from '@ui-sdk/solid/radio'

import { cn } from '~/lib/utils'

const RadioGroup = (props: ComponentProps<typeof SdkRadioGroup>) => {
  const others = omit(props, 'class')
  return <SdkRadioGroup class={cn('grid gap-2', props.class)} {...others} />
}

const RadioGroupItem = (props: ComponentProps<typeof SdkRadio>) => {
  const others = omit(props, 'class', 'children')
  return (
    <SdkRadio
      class={cn(
        'border-primary text-primary focus-visible:ring-ring aspect-square size-4 rounded-full border focus-visible:ring-2',
        props.class,
      )}
      {...others}
    >
      <RadioIndicator class="flex h-full items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-2.5 fill-current text-current"
        >
          <path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0" />
        </svg>
      </RadioIndicator>
    </SdkRadio>
  )
}

export { RadioGroup, RadioGroupItem }
