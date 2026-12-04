import { renderHook, waitFor } from '@solidjs/testing-library'
import { describe, it, expect } from 'vitest'

import { useCreateContentApiStep } from '~/hooks/contentApi/useCreateContentApiStep'

describe('useCreateContentApiStep', () => {
  it('初期stepはbasicであること', () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    expect(result.step()).toBe('basic')
  })

  it('初期stepResultはundefinedであること', () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    expect(result.stepResult()).toBeUndefined()
  })

  it('handleBackでstepが変わること', async () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    result.handleBack('type')
    await waitFor(() => expect(result.step()).toBe('type'))
  })

  it('handleBackでstepResultがundefinedになること', async () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    const form = document.createElement('form')
    const button = document.createElement('button')
    form.appendChild(button)
    result.handleNext('basic', 'type', {
      currentTarget: button,
    } as MouseEvent & { currentTarget: HTMLButtonElement })
    await waitFor(() => expect(result.stepResult()?.ok).toBe(false))
    result.handleBack('basic')
    await waitFor(() => expect(result.stepResult()).toBeUndefined())
  })

  it('moveToErrorStep: resultがundefinedの場合は何もしないこと', () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    result.moveToErrorStep(undefined)
    expect(result.step()).toBe('basic')
  })

  it('moveToErrorStep: result.okがtrueの場合は何もしないこと', () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    result.moveToErrorStep({ ok: true })
    expect(result.step()).toBe('basic')
  })

  it('moveToErrorStep: nameエラーの場合はbasicステップに移動すること', async () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    result.handleBack('schema')
    await waitFor(() => expect(result.step()).toBe('schema'))
    result.moveToErrorStep({
      ok: false,
      fieldErrors: [{ key: 'name', message: 'error' }],
      message: '',
    })
    await waitFor(() => expect(result.step()).toBe('basic'))
  })

  it('moveToErrorStep: apiTypeエラーの場合はtypeステップに移動すること', async () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    result.moveToErrorStep({
      ok: false,
      fieldErrors: [{ key: 'apiType', message: 'error' }],
      message: '',
    })
    await waitFor(() => expect(result.step()).toBe('type'))
  })

  it('moveToErrorStep: 不明なキーの場合はschemaステップに移動すること', async () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    result.moveToErrorStep({
      ok: false,
      fieldErrors: [{ key: 'unknown' as never, message: 'error' }],
      message: '',
    })
    await waitFor(() => expect(result.step()).toBe('schema'))
  })

  it('handleNext: formがnullの場合は何もしないこと', () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    const button = document.createElement('button')
    const event = {
      currentTarget: button,
    } as MouseEvent & { currentTarget: HTMLButtonElement }
    result.handleNext('basic', 'type', event)
    expect(result.step()).toBe('basic')
  })

  it('handleNext: バリデーション成功時にstepが進むこと', async () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    const form = document.createElement('form')
    const nameInput = document.createElement('input')
    nameInput.name = 'name'
    nameInput.value = 'test-name'
    const endpointInput = document.createElement('input')
    endpointInput.name = 'endpoint'
    endpointInput.value = 'test-endpoint'
    form.appendChild(nameInput)
    form.appendChild(endpointInput)

    const button = document.createElement('button')
    form.appendChild(button)

    const event = {
      currentTarget: button,
    } as MouseEvent & { currentTarget: HTMLButtonElement }
    result.handleNext('basic', 'type', event)
    await waitFor(() => expect(result.step()).toBe('type'))
  })

  it('handleNext: バリデーション失敗時にstepResultにエラーが設定されること', async () => {
    const { result } = renderHook(() => useCreateContentApiStep())
    const form = document.createElement('form')
    const button = document.createElement('button')
    form.appendChild(button)

    const event = {
      currentTarget: button,
    } as MouseEvent & { currentTarget: HTMLButtonElement }
    result.handleNext('basic', 'type', event)
    await waitFor(() => expect(result.stepResult()?.ok).toBe(false))
    expect(result.step()).toBe('basic')
  })
})
