import { Accessor, createContext, useContext } from 'solid-js'

import type { JSX } from '@solidjs/web'
import type { WorkSpaceWithMemberShips } from '~/schema/api/workSpaces'

import { useAsyncData } from '~/hooks/useAsyncData'
import bffFetchWrapper from '~/util/bffFetchWrapper'

export const fetchWorkspaceDetailRequest = async (
  slug: string,
): Promise<WorkSpaceWithMemberShips> => {
  const result = await bffFetchWrapper<WorkSpaceWithMemberShips>({
    path: `/api/workspaces/${slug}`,
    method: 'GET',
  })

  if (!result.ok || result.data === undefined) {
    throw new Error('Failed to load workspace detail')
  }
  return result.data
}

export interface WorkspaceDetailContextValue {
  workspaceDetail: Accessor<WorkSpaceWithMemberShips | undefined>
  isLoadingWorkspaceDetail: Accessor<boolean>
  refetchWorkspaceDetail: () => Promise<
    WorkSpaceWithMemberShips | null | undefined
  >
}

export const WorkspaceDetailContext =
  createContext<WorkspaceDetailContextValue | null>(null)

interface WorkspaceDetailProviderProps {
  slug?: string
  children: JSX.Element
}

export const WorkspaceDetailProvider = (
  props: WorkspaceDetailProviderProps,
) => {
  const {
    value: workspaceDetail,
    loading: isLoadingWorkspaceDetail,
    refetch,
  } = useAsyncData(
    () => props.slug,
    (slug) => fetchWorkspaceDetailRequest(slug),
  )

  const refetchWorkspaceDetail = async (): Promise<
    WorkSpaceWithMemberShips | null | undefined
  > => {
    return refetch()
  }

  return (
    <WorkspaceDetailContext
      value={{
        workspaceDetail,
        isLoadingWorkspaceDetail,
        refetchWorkspaceDetail,
      }}
    >
      {props.children}
    </WorkspaceDetailContext>
  )
}

export const useWorkspaceDetail = () => {
  const context = useContext(WorkspaceDetailContext)

  if (!context) {
    throw new Error(
      'useWorkspaceDetail must be used within WorkspaceDetailProvider',
    )
  }

  return context
}
