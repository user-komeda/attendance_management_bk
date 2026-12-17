import { Accessor, createContext, useContext } from 'solid-js'

import type { JSX } from '@solidjs/web'

import { useAsyncData } from '~/hooks/useAsyncData'
import { PaginationMeta } from '~/schema/api/paginationMetas'
import { ListWorkSpacesResponse } from '~/schema/api/workSpaces'
import bffFetchWrapper from '~/util/bffFetchWrapper'

export type FetchWorkspacesParams = Partial<
  Omit<PaginationMeta, 'totalPages' | 'totalCount'>
>

export const fetchWorkspacesRequest = async (
  params?: FetchWorkspacesParams,
) => {
  const searchParams = new URLSearchParams()

  if (params?.searchQuery) {
    searchParams.set('search_query', params.searchQuery)
  }

  if (params?.page) {
    searchParams.set('page', params.page.toString())
  }

  const perPage = params?.perPage ?? 10
  searchParams.set('per_page', perPage.toString())

  const path = `/api/workspaces?${searchParams.toString()}`
  const result = await bffFetchWrapper<ListWorkSpacesResponse>({
    path,
    method: 'GET',
  })

  if (!result.ok) {
    throw new Error('Failed to load workspaces')
  }

  return (
    result.data ?? {
      data: [],
      meta: { page: 1, totalPages: 0, totalCount: 0, perPage },
    }
  )
}

export interface WorkspaceContextValue {
  workspaces: Accessor<ListWorkSpacesResponse | undefined>
  isLoadingWorkspaces: Accessor<boolean>
  refetchWorkspaces: (
    params?: FetchWorkspacesParams,
  ) => Promise<ListWorkSpacesResponse | null | undefined>
}

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(
  null,
)

interface WorkspaceProviderProps {
  children: JSX.Element
}

export const WorkspaceProvider = (props: WorkspaceProviderProps) => {
  const {
    value: workspaces,
    loading: isLoadingWorkspaces,
    refetch,
  } = useAsyncData(() => ({}) as FetchWorkspacesParams, fetchWorkspacesRequest)

  const refetchWorkspaces = async (
    params?: FetchWorkspacesParams,
  ): Promise<ListWorkSpacesResponse | null | undefined> => {
    return refetch(params)
  }

  return (
    <WorkspaceContext
      value={{
        workspaces,
        isLoadingWorkspaces,
        refetchWorkspaces,
      }}
    >
      {props.children}
    </WorkspaceContext>
  )
}

export const useWorkspace = () => {
  const context = useContext(WorkspaceContext)

  if (!context) {
    throw new Error('useWorkspace must be used within WorkspaceProvider')
  }

  return context
}
