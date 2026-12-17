import { Field, FieldError, FieldLabel } from '@ui-sdk/solid/field'
import { Input as SdkInput } from '@ui-sdk/solid/input'

import type { ComponentProps } from '@solidjs/web'

import { cn } from '~/lib/utils'

type InputProps = Omit<ComponentProps<typeof SdkInput>, 'class'> & {
  class?: string | undefined
}

const Input = (props: InputProps) => (
  <SdkInput
    {...props}
    class={cn(
      'border-input ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring aria-invalid:border-error-foreground aria-invalid:text-error-foreground flex h-10 w-full min-w-0 rounded-md border bg-transparent px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
      props.class,
    )}
  />
)

export { Field, FieldError, FieldLabel, Input }
