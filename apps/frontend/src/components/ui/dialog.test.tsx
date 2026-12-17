import { fireEvent, render, screen, waitFor } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, expect, it } from 'vitest'

import { CommonDialog } from '~/components/CommonDialog'

describe('Dialog SDK integration', () => {
  it('表示したダイアログを閉じるボタンで閉じる', async () => {
    const [open, setOpen] = createSignal(true)
    const style = document.createElement('style')
    // jsdom has neither the Popover API nor the Web Animations API.
    style.textContent = '[popover][data-open] { display: block !important; }'
    document.head.append(style)
    const originalGetAnimations = Element.prototype.getAnimations
    if (!originalGetAnimations) {
      Element.prototype.getAnimations = () => []
    }
    try {
      render(() => (
        <CommonDialog
          open={open}
          onOpenChange={setOpen}
          title="タイトル"
          description="説明"
        >
          コンテンツ
        </CommonDialog>
      ))

      await waitFor(() => {
        expect(screen.getByRole('dialog')).toHaveAccessibleName('タイトル')
        expect(screen.getByRole('dialog')).toHaveAccessibleDescription('説明')
      })
      fireEvent.click(screen.getByRole('button', { name: 'Close' }))
      await waitFor(() => expect(open()).toBe(false))
    } finally {
      style.remove()
      if (!originalGetAnimations) {
        delete (Element.prototype as Partial<Element>).getAnimations
      }
    }
  })
})
