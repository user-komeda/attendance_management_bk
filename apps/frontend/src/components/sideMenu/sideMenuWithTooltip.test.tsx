import { User } from '@lucide/solid'
import { render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { SideMenuWithTooltip } from '~/components/sideMenu/sideMenuWithTooltip'

vi.mock('~/components/ui/button', () => ({
  buttonVariants: () => 'button-class',
}))

describe('SideMenuWithTooltip', () => {
  it('必須propsがある場合はツールチップ付きメニューを表示すること', () => {
    const { container } = render(() => (
      <SideMenuWithTooltip
        text="ユーザー"
        icon={User}
        href="/users"
        color="text-blue-500"
      />
    ))

    expect(screen.getAllByText('ユーザー')).toHaveLength(2)
    const link = container.querySelector('a')
    expect(link).not.toBeNull()
    expect(link).toHaveAttribute('href', '/users')
  })

  it('必須propsが不足している場合は何も表示しないこと', () => {
    const { container } = render(() => (
      <SideMenuWithTooltip text="ユーザー" icon={undefined} href="/users" />
    ))

    expect(container.firstChild).toBeNull()
  })
})
