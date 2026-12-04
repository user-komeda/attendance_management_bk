import type { FormAction } from '@solidjs/router'
import type { ActionResultOf } from '~/types/action'

import { Button } from '~/components/ui/button'
import { Flex } from '~/components/ui/flex'
import { BasicInfo } from '~/features/components/workspaces/contentApi/basicInfo'
import { SchemaConfig } from '~/features/components/workspaces/contentApi/schemaConfig'
import { TypeSelect } from '~/features/components/workspaces/contentApi/typeSelect'
import { useCreateContentApi } from '~/hooks/contentApi/useCreateContentApi'
import { CreateContentApiWithFieldsSchema } from '~/schema/contentApi/createContentApiWithFieldsSchhema'

export type ApiType = 'list' | 'object'
export type CreateContentApiResult = ActionResultOf<
  typeof CreateContentApiWithFieldsSchema
>

export const CreateForm = <V extends unknown[]>(props: {
  action: FormAction<[FormData], CreateContentApiResult, V>
  // eslint-disable-next-line max-lines-per-function
}) => {
  const { step, submission, result, handleNext, handleBack } =
    useCreateContentApi({
      action: props.action,
    })

  return (
    <form
      action={props.action}
      method="post"
      class="min-h-screen bg-white px-8 py-8"
    >
      <section class={{ hidden: step() !== 'basic' }}>
        <BasicInfo result={result} />

        <Flex justifyContent="end" class="mx-auto mt-8 max-w-[760px]">
          <Button
            type="button"
            onClick={(event) => {
              handleNext(
                'basic',
                'type',
                event as unknown as MouseEvent & {
                  currentTarget: HTMLButtonElement
                },
              )
            }}
            class="h-10"
          >
            次へ
          </Button>
        </Flex>
      </section>

      <section class={{ hidden: step() !== 'type' }}>
        <TypeSelect result={result} />

        <Flex class="mx-auto mt-8 max-w-[680px]">
          <Button
            type="button"
            onClick={() => handleBack('basic')}
            class="h-10"
          >
            戻る
          </Button>

          <Button
            type="button"
            onClick={(event) => {
              handleNext(
                'type',
                'schema',
                event as unknown as MouseEvent & {
                  currentTarget: HTMLButtonElement
                },
              )
            }}
            class="h-10"
          >
            次へ
          </Button>
        </Flex>
      </section>

      <section class={{ hidden: step() !== 'schema' }}>
        <SchemaConfig result={result} />

        <Flex class="mx-auto mt-8 max-w-[760px]">
          <Button type="button" onClick={() => handleBack('type')} class="h-10">
            戻る
          </Button>

          <Button type="submit" disabled={submission.pending} class="h-10">
            {submission.pending ? '作成中...' : '作成'}
          </Button>
        </Flex>
      </section>
    </form>
  )
}
