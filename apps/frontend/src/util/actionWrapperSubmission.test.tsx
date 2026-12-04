import { createRouter, formAction, memoryHistory } from '@solidjs/router'
import { fireEvent, render, screen, waitFor } from '@solidjs/testing-library'
import { describe, expect, it } from 'vitest'

import { useActionWrapperSubmission } from '~/util/actionWrapperSubmission'

describe('useActionWrapperSubmission', () => {
  it('tracks a real form submission until it settles and clears its result', async () => {
    let finish!: (value: { ok: boolean }) => void
    const handler: (data: FormData) => Promise<{ ok: boolean }> = async () =>
      new Promise<{ ok: boolean }>((resolve) => {
        finish = resolve
      })
    const action = formAction(handler, 'submission-test')
    const Page = () => {
      const submission = useActionWrapperSubmission(action)
      return (
        <>
          <form action={action} method="post">
            <button type="submit">Submit</button>
          </form>
          <span>{submission.pending ? 'pending' : 'idle'}</span>
          <span>{submission.result?.ok ? 'success' : 'no result'}</span>
          <button onClick={() => submission.clear()}>Clear</button>
        </>
      )
    }
    const Router = createRouter({
      routes: [{ path: '/', component: Page }],
      history: memoryHistory(),
    })
    render(() => <Router />)

    fireEvent.submit(
      screen.getByRole('button', { name: 'Submit' }).closest('form')!,
    )
    await waitFor(() => expect(screen.getByText('pending')).toBeInTheDocument())
    finish({ ok: true })
    await waitFor(() => expect(screen.getByText('success')).toBeInTheDocument())
    expect(screen.getByText('idle')).toBeInTheDocument()
    fireEvent.submit(
      screen.getByRole('button', { name: 'Submit' }).closest('form')!,
    )
    await waitFor(() => expect(screen.getByText('pending')).toBeInTheDocument())
    expect(screen.getByText('no result')).toBeInTheDocument()
    finish({ ok: true })
    await waitFor(() => expect(screen.getByText('success')).toBeInTheDocument())
    fireEvent.click(screen.getByText('Clear'))
    await waitFor(() =>
      expect(screen.getByText('no result')).toBeInTheDocument(),
    )
  })

  it('shows only the latest submission when requests finish out of order', async () => {
    const finish: ((value: { ok: boolean }) => void)[] = []
    const action = formAction(async (data: FormData) => {
      void data
      return new Promise<{ ok: boolean }>((resolve) => finish.push(resolve))
    }, 'submission-order-test')
    const Page = () => {
      const submission = useActionWrapperSubmission(action)
      return (
        <>
          <form action={action} method="post">
            <button type="submit">Send</button>
          </form>
          <span>
            {submission.result?.ok ? 'new' : submission.result ? 'old' : 'none'}
          </span>
          <span>{submission.pending ? 'pending' : 'idle'}</span>
        </>
      )
    }
    const Router = createRouter({
      routes: [{ path: '/', component: Page }],
      history: memoryHistory(),
    })
    render(() => <Router />)
    const form = screen.getByRole('button', { name: 'Send' }).closest('form')!
    fireEvent.submit(form)
    fireEvent.submit(form)
    await waitFor(() => expect(finish).toHaveLength(2))
    finish[1]({ ok: true })
    finish[0]({ ok: false })
    await waitFor(() => expect(screen.getByText('idle')).toBeInTheDocument())
    await waitFor(() => expect(screen.getByText('new')).toBeInTheDocument())
  })

  it('shows an error when a submission throws', async () => {
    const action = formAction(
      async (data: FormData): Promise<{ ok: boolean }> => {
        void data
        throw new Error('network')
      },
      'submission-error-test',
    )
    const Page = () => {
      const submission = useActionWrapperSubmission(action)
      return (
        <>
          <form action={action} method="post">
            <button type="submit">Send</button>
          </form>
          <span>
            {submission.result && 'message' in submission.result
              ? String(submission.result.message)
              : ''}
          </span>
        </>
      )
    }
    const Router = createRouter({
      routes: [{ path: '/', component: Page }],
      history: memoryHistory(),
    })
    render(() => <Router />)
    fireEvent.submit(
      screen.getByRole('button', { name: 'Send' }).closest('form')!,
    )
    await waitFor(() =>
      expect(
        screen.getByText('処理に失敗しました。もう一度お試しください。'),
      ).toBeInTheDocument(),
    )
  })
})
