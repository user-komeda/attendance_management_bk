import { Show } from 'solid-js'

import {
  Field,
  FieldError,
  Input,
  FieldLabel,
} from '~/components/ui/text-field'
import { ActionResult } from '~/types/action'
import { findError } from '~/util/error'

export const FormInputText = <Key extends string>(props: {
  name: string
  label: string
  result: ActionResult<Key> | undefined
  placeHolder?: string
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
}) => {
  const errorMessage = () => findError(props.result, props.name)

  return (
    <>
      <Field
        invalid={errorMessage() ? true : undefined}
        class="flex flex-col gap-1"
      >
        <FieldLabel for={props.name} class="text-sm font-medium">
          {props.label}
        </FieldLabel>
        <Input
          id={props.name}
          type={props.type ?? 'text'}
          name={props.name}
          placeholder={props.placeHolder}
        />

        <Show when={errorMessage()}>
          {(message) => (
            <FieldError match class="text-destructive text-xs">
              {message()}
            </FieldError>
          )}
        </Show>
      </Field>
    </>
  )
  // 分岐がないはずなのにbranchが50%になるため無視
  /* v8 ignore start */
}
/* v8 ignore stop */
