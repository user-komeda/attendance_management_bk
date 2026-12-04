import { renderHook, waitFor } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, it, expect, vi } from 'vitest'

import { useCreateWorkspace } from '~/hooks/home/useCreateWorkspace'
import {
  useWorkspace,
  WorkspaceContextValue,
} from '~/provider/workspacesProvider'
import { useActionWrapperSubmission as useSubmission } from '~/util/actionWrapperSubmission'

vi.mock('~/provider/workspacesProvider', () => ({
  useWorkspace: vi.fn(),
}))

vi.mock('~/util/actionWrapperSubmission', () => ({
  useActionWrapperSubmission: vi.fn(),
}))

describe('useCreateWorkspace', () => {
  it('成功時にモーダルを閉じてワークスペ�Eスを�E取得すること', async () => {
    const refetchWorkspaces = vi.fn()
    vi.mocked(useWorkspace).mockReturnValue({
      refetchWorkspaces,
    } as unknown as WorkspaceContextValue)

    // Create a reactive state for submission result
    const [result, setResult] = createSignal<{ ok: boolean } | null>(null)
    vi.mocked(useSubmission).mockReturnValue({
      get result() {
        return result()
      },
      pending: false,
      clear: vi.fn(),
    })

    const { result: hook } = renderHook(() => useCreateWorkspace())

    hook.handleOpen()
    await waitFor(() => expect(hook.isOpen()).toBe(true))

    setResult({ ok: true })

    await waitFor(() => {
      expect(hook.isOpen()).toBe(false)
      expect(refetchWorkspaces).toHaveBeenCalled()
    })
  })

  it('pending中はhandleCloseを呼んでもモーダルが閉じなぁE��と', async () => {
    vi.mocked(useSubmission).mockReturnValue({
      result: null,
      pending: true,
      clear: vi.fn(),
    })

    const { result: hook } = renderHook(() => useCreateWorkspace())
    hook.handleOpen()
    await waitFor(() => expect(hook.isOpen()).toBe(true))
    hook.handleClose()
    expect(hook.isOpen()).toBe(true)
  })

  it('pending中でなければhandleCloseでモーダルが閉じること', () => {
    vi.mocked(useSubmission).mockReturnValue({
      result: null,
      pending: false,
      clear: vi.fn(),
    })

    const { result: hook } = renderHook(() => useCreateWorkspace())
    hook.handleOpen()
    hook.handleClose()
    expect(hook.isOpen()).toBe(false)
  })
})
