import type { ComponentProps } from '@solidjs/web'
import { omit } from 'solid-js'

import { Switch as SdkSwitch, SwitchThumb } from '@ui-sdk/solid/switch'

import { cn } from '~/lib/utils'

const Switch = (props: ComponentProps<typeof SdkSwitch>) => {
  const others = omit(props, 'class', 'children')
  return (
    <SdkSwitch
      class={cn(
        'bg-input data-[checked]:bg-primary focus-visible:ring-ring inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent focus-visible:ring-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
        props.class,
      )}
      {...others}
    >
      <SwitchThumb class="bg-background pointer-events-none block size-5 rounded-full shadow-lg transition-transform data-[checked]:translate-x-5" />
    </SdkSwitch>
  )
}

export { Switch }
