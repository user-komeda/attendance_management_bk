import { createEffect } from 'solid-js'

import type { FormAction } from '@solidjs/router'
import type { ActionResultOf } from '~/types/action'

import { CreateContentApiResult } from '~/hooks/contentApi/types/types'
import { useCreateContentApiStep } from '~/hooks/contentApi/useCreateContentApiStep'
import { CreateContentApiWithFieldsSchema } from '~/schema/contentApi/createContentApiWithFieldsSchhema'
import { useActionWrapperSubmission } from '~/util/actionWrapperSubmission'

export const useCreateContentApi = <V extends unknown[]>(props: {
  action: FormAction<
    [FormData],
    ActionResultOf<typeof CreateContentApiWithFieldsSchema>,
    V
  >
}) => {
  const submission = useActionWrapperSubmission(props.action)
  const { step, stepResult, handleNext, handleBack, moveToErrorStep } =
    useCreateContentApiStep()

  createEffect(
    () => submission.result,
    (result) => moveToErrorStep(result),
  )

  const result = (): CreateContentApiResult | undefined =>
    stepResult() ?? submission.result

  return {
    step,
    submission,
    result,
    handleNext,
    handleBack,
  }
}
