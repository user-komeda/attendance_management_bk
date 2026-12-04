import { Bell } from '@lucide/solid'
import { render, screen } from '@solidjs/testing-library'
import { describe, it, expect } from 'vitest'

import { SideMenu } from '~/components/sideMenu/sideMenu'

describe('SideMenu', () => {
  it('textとhrefを表示すること', () => {
    render(() => <SideMenu text="通知" icon={Bell} href="/notifications" />)
    expect(screen.getByText('通知')).toBeInTheDocument()
    expect(screen.getByRole('link')).toHaveAttribute('href', '/notifications')
    expect(screen.getByRole('link')).toHaveClass('data-[active]:bg-violet-100')
  })

  it('titleがある場合はtitleを表示すること', () => {
    render(() => (
      <SideMenu
        text="通知"
        icon={Bell}
        href="/notifications"
        title="メニュー"
      />
    ))
    expect(screen.getByText('メニュー')).toBeInTheDocument()
  })

  it('titleがない場合はtitleを表示しないこと', () => {
    render(() => <SideMenu text="通知" icon={Bell} href="/notifications" />)
    expect(screen.queryByText('メニュー')).not.toBeInTheDocument()
  })

  it('titleOnly=trueかつtitleありの場合はタイトルのみ表示すること', () => {
    render(() => (
      <SideMenu titleOnly={true} title="セクションタイトル" text="通知" />
    ))

    expect(screen.getByText('セクションタイトル')).toBeInTheDocument()
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
  })

  it('titleOnly=trueかつtitleなしの場合はリンクもタイトルも表示しないこと', () => {
    const { container } = render(() => <SideMenu titleOnly={true} />)

    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(container.textContent).toBe('')
  })

  it('必須props不足時は何も表示しないこと', () => {
    const { container } = render(() => (
      <SideMenu text="通知" icon={Bell} href={undefined} />
    ))

    expect(container.firstChild).toBeNull()
  })
})
