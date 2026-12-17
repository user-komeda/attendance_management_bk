import { Bell, Plus, User } from '@lucide/solid'
import { render, screen, waitFor } from '@solidjs/testing-library'
import { createSignal } from 'solid-js'
import { describe, it, expect, vi } from 'vitest'

import { SideMenuWrap, Item } from '~/components/sideMenu/SideMenuWrap'

vi.mock('@solidjs/router', async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>
  return {
    ...actual,
    A: (props: {
      href: string
      children?:
        | import('@solidjs/web').JSX.Element
        | (() => import('@solidjs/web').JSX.Element)
      class?: string
      activeClass?: string
    }) => (
      <a href={props.href}>
        {typeof props.children === 'function'
          ? props.children()
          : props.children}
      </a>
    ),
    useLocation: () => ({ pathname: '/' }),
  }
})

const baseItems: Item[] = [
  { text: 'Item1', icon: User, href: '/item1' },
  { text: 'Item2', icon: Bell, href: '/item2' },
]

const itemsWithSeparate: Item[] = [
  { text: 'Top1', icon: User, href: '/top1' },
  { text: 'Bottom1', icon: Bell, href: '/bottom1', separate: true },
  { text: 'Bottom2', icon: Plus, href: '/bottom2' },
]

describe('SideMenuWrap', () => {
  it('items と表示方法の変更を反映すること', async () => {
    const [items, setItems] = createSignal(baseItems)
    const [isTooltip, setIsTooltip] = createSignal(false)
    render(() => <SideMenuWrap items={() => items()} isTooltip={isTooltip()} />)

    expect(screen.getByText('Item1')).toBeInTheDocument()
    setItems(itemsWithSeparate)
    setIsTooltip(true)

    await waitFor(() => {
      expect(screen.queryByText('Item1')).not.toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Top1' })).toContainHTML(
        '<span class="sr-only">Top1</span>',
      )
      expect(screen.getAllByRole('navigation')).toHaveLength(2)
    })
  })
  it('isTooltip=falseの場合SideMenuを表示すること', () => {
    render(() => <SideMenuWrap items={() => baseItems} isTooltip={false} />)
    expect(screen.getByText('Item1')).toBeInTheDocument()
    expect(screen.getByText('Item2')).toBeInTheDocument()
  })

  it('isTooltip=trueの場合SideMenuWithTooltipを表示すること', () => {
    render(() => <SideMenuWrap items={() => baseItems} isTooltip={true} />)
    expect(screen.getByRole('link', { name: 'Item1' })).toHaveAttribute(
      'href',
      '/item1',
    )
    expect(screen.getByRole('link', { name: 'Item2' })).toHaveAttribute(
      'href',
      '/item2',
    )
  })

  it('separateがある場合はbottomItemsを下部に表示すること', () => {
    render(() => (
      <SideMenuWrap items={() => itemsWithSeparate} isTooltip={false} />
    ))
    expect(screen.getByText('Top1')).toBeInTheDocument()
    expect(screen.getByText('Bottom1')).toBeInTheDocument()
    expect(screen.getByText('Bottom2')).toBeInTheDocument()
  })

  it('separateがない場合はbottomNavを表示しないこと', () => {
    render(() => <SideMenuWrap items={() => baseItems} isTooltip={false} />)
    const navs = screen.getAllByRole('navigation')
    expect(navs.length).toBe(1)
  })
})
