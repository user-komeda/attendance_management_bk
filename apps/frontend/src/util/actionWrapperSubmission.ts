import { useSubmissions, type FormAction } from '@solidjs/router'
import { createSignal } from 'solid-js'

const submissionError = {
  ok: false as const,
  fieldErrors: [] as never[],
  message: '処理に失敗しました。もう一度お試しください。',
}

export const useActionWrapperSubmission = <T, V extends unknown[]>(
  action: FormAction<[FormData], T, V>,
) => {
  const submissions = useSubmissions(action)
  const [pending, setPending] = createSignal(false)
  const [latestInput, setLatestInput] = createSignal<unknown>()
  let inFlight = 0

  action.onSubmit((...input) => {
    inFlight += 1
    const previous = [...submissions]
    const formData = input.at(-1)
    queueMicrotask(() => {
      previous.forEach((submission) => submission.clear())
      setLatestInput(() => formData)
      setPending(inFlight > 0)
    })
  })
  action.onSettled(() => {
    inFlight -= 1
    setPending(inFlight > 0)
  })

  return {
    get pending() {
      return pending()
    },
    get result() {
      const current = submissions.findLast(
        (submission) => submission.input.at(-1) === latestInput(),
      )
      return current?.error !== undefined ? submissionError : current?.result
    },
    clear() {
      setLatestInput(undefined)
      ;[...submissions].forEach((submission) => submission.clear())
    },
  }
}
