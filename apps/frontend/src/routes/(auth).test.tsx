import { RouteSectionProps } from '@solidjs/router'
import { render, screen } from '@solidjs/testing-library'
import { describe, it, expect, vi } from 'vitest'

import type { JSX } from '@solidjs/web'

import AuthLayout from '~/routes/(auth)'

const mockWorkspaceDetail = { value: undefined as unknown }
const mockWorkspaceList = { value: [] as unknown[] }

vi.mock('~/provider/workspacesProvider', () => ({
  WorkspaceProvider: (props: { children: JSX.Element }) => (
    <>{props.children}</>
  ),
  useWorkspace: () => ({
    workspaces: () => ({ data: mockWorkspaceList.value }),
  }),
}))

vi.mock('~/provider/workspacesDetailProvider', () => ({
  WorkspaceDetailProvider: (props: {
    children: JSX.Element
    slug?: string
  }) => <>{props.children}</>,
  useWorkspaceDetail: () => ({
    workspaceDetail: () => mockWorkspaceDetail.value,
  }),
}))

vi.mock('~/components/sideMenu/SideMenuWrap', () => ({
  SideMenuWrap: (props: { isTooltip: boolean; items: () => unknown[] }) => (
    <div data-testid={props.isTooltip ? 'icon-menu' : 'detail-menu'}>
      {props.items().length}
    </div>
  ),
}))

vi.mock('~/util/sideMenuItems', () => ({
  buildSideIconItems: (getWorkspaces: () => unknown) => {
    getWorkspaces()
    return [{ key: 'icon' }]
  },
  buildSideMenuItems: () => [{ key: 'menu' }],
}))

vi.mock('~/util/bffFetchWrapper', () => ({
  default: vi.fn().mockResolvedValue({
    ok: true,
    data: {
      data: [],
      meta: { page: 1, totalPages: 0, totalCount: 0, perPage: 10 },
    },
  }),
}))

vi.mock('~/components/RequireAuth', () => ({
  default: (props: { children?: JSX.Element }) => (
    <div data-testid="require-auth">{props.children}</div>
  ),
}))

const mockPathname = { value: '/' }
vi.mock('@solidjs/router', async (importOriginal) => {
  const actual = (await importOriginal()) as Record<string, unknown>
  return {
    ...actual,
    useLocation: () => ({
      get pathname() {
        return mockPathname.value
      },
    }),
    useParams: () => ({}),
  }
})

describe('AuthLayout', () => {
  it('renders children with UserIdProvider and RequireAuth', async () => {
    mockPathname.value = '/'
    mockWorkspaceDetail.value = undefined

    render(() => (
      <AuthLayout {...({} as RouteSectionProps)}>
        <div data-testid="child">Authenticated Content</div>
      </AuthLayout>
    ))

    expect(await screen.findByText('Authenticated Content')).toBeInTheDocument()
    expect(screen.getByTestId('require-auth')).toContainElement(
      screen.getByTestId('child'),
    )
    expect(screen.getByTestId('icon-menu')).toBeInTheDocument()
    expect(screen.queryByTestId('detail-menu')).not.toBeInTheDocument()
  })

  it('pathname が / 以外の場合はサイドメニューを表示すること', async () => {
    mockPathname.value = '/apis/blogs'
    mockWorkspaceDetail.value = { id: 'workspace-id' }

    render(() => (
      <AuthLayout {...({} as RouteSectionProps)}>
        <div data-testid="child">Blog Content</div>
      </AuthLayout>
    ))

    expect(await screen.findByText('Blog Content')).toBeInTheDocument()
    expect(screen.getByTestId('icon-menu')).toBeInTheDocument()
    expect(screen.getByTestId('detail-menu')).toBeInTheDocument()
    mockPathname.value = '/'
    mockWorkspaceDetail.value = undefined
  })
})
