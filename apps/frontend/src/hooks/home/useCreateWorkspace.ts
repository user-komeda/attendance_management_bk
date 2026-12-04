import { createEffect, createSignal } from 'solid-js'

import { useWorkspace } from '~/provider/workspacesProvider'
import { CreateWorkspaceSchema } from '~/schema/workspace/createWorkspaceSchema'
import actionWrapper from '~/util/actionWrapper'
import { useActionWrapperSubmission } from '~/util/actionWrapperSubmission'

const action = actionWrapper<typeof CreateWorkspaceSchema>({
  path: '/api/workspaces',
  method: 'POST',
  schema: CreateWorkspaceSchema,
  name: 'createWorkspace',
})

export const useCreateWorkspace = () => {
  const { refetchWorkspaces } = useWorkspace()

  const submission = useActionWrapperSubmission(action)
  const [isOpen, setIsOpen] = createSignal(false)

  createEffect(
    () => submission.result,
    (result) => {
      if (result?.ok !== true) {
        return
      }

      setIsOpen(false)
      void refetchWorkspaces()
    },
  )

  const handleOpen = () => {
    setIsOpen(true)
  }

  const handleClose = () => {
    if (submission.pending) {
      return
    }

    setIsOpen(false)
  }

  return {
    action,
    submission,
    isOpen,
    setIsOpen,
    handleOpen,
    handleClose,
  }
}
