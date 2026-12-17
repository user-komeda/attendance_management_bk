import { RouteSectionProps, useLocation, useParams } from '@solidjs/router'
import { Show, createEffect, createMemo, createSignal } from 'solid-js'

import type { JSX } from '@solidjs/web'

import RequireAuth from '~/components/RequireAuth'
import { SideMenuWrap } from '~/components/sideMenu/SideMenuWrap'
import { Flex } from '~/components/ui/flex'
import { UserIdProvider } from '~/provider/userIdProvider'
import {
  useWorkspaceDetail,
  WorkspaceDetailProvider,
} from '~/provider/workspacesDetailProvider'
import { useWorkspace, WorkspaceProvider } from '~/provider/workspacesProvider'
import { buildSideIconItems, buildSideMenuItems } from '~/util/sideMenuItems'

interface AuthLayoutContentProps {
  children: JSX.Element
}

const AuthLayoutContent = (props: AuthLayoutContentProps) => {
  const location = useLocation()
  const { workspaces } = useWorkspace()
  const { workspaceDetail } = useWorkspaceDetail()

  const sideIconItems = createMemo(() =>
    buildSideIconItems(() => workspaces()?.data),
  )

  const sideMenuItems = createMemo(() => {
    const detail = workspaceDetail()

    return detail ? buildSideMenuItems(detail) : []
  })

  return (
    <Flex flexDirection="row" class="h-[calc(100dvh-48px)] w-full items-start">
      <aside class="h-full min-w-[10%]">
        <Flex
          flexDirection="row"
          justifyContent="start"
          alignItems="stretch"
          class="h-full"
        >
          <SideMenuWrap items={sideIconItems} isTooltip={true} />

          <Show when={location.pathname !== '/' && sideMenuItems().length > 0}>
            <SideMenuWrap items={sideMenuItems} isTooltip={false} />
          </Show>
        </Flex>
      </aside>

      <div class="mx-8 w-[90%] overflow-hidden">
        <main>{props.children}</main>
      </div>
    </Flex>
  )
}

export default function AuthLayout(props: RouteSectionProps) {
  const params = useParams()
  const [mounted, setMounted] = createSignal(false)
  createEffect(
    () => true,
    () => {
      setMounted(true)
    },
  )

  return (
    <UserIdProvider>
      <Show when={mounted()}>
        <RequireAuth>
          <WorkspaceProvider>
            <WorkspaceDetailProvider slug={params.slug}>
              <AuthLayoutContent>{props.children}</AuthLayoutContent>
            </WorkspaceDetailProvider>
          </WorkspaceProvider>
        </RequireAuth>
      </Show>
    </UserIdProvider>
  )
}
