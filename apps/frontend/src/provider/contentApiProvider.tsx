import { Accessor, createContext, useContext } from 'solid-js'

import type { JSX } from '@solidjs/web'

import { useAsyncData } from '~/hooks/useAsyncData'
import bffFetchWrapper from '~/util/bffFetchWrapper'

export interface ContentApi {
  id: string
  name: string
  endpoint: string
  workSpaceId?: string
}

export interface ListContentApisResponse {
  data: ContentApi[]
}

export const fetchContentApisRequest = async () => {
  const result = await bffFetchWrapper<ListContentApisResponse>({
    path: '/api/content-apis',
    method: 'GET',
  })

  if (!result.ok) {
    throw new Error('Failed to load content apis')
  }

  return result.data ?? { data: [] }
}

export interface ContentApiContextValue {
  contentApis: Accessor<ListContentApisResponse | undefined>
  isLoadingContentApis: Accessor<boolean>
  refetchContentApis: () => Promise<ListContentApisResponse | null | undefined>
}

export const ContentApiContext = createContext<ContentApiContextValue | null>(
  null,
)

interface ContentApiProviderProps {
  children: JSX.Element
}

export const ContentApiProvider = (props: ContentApiProviderProps) => {
  const {
    value: contentApis,
    loading: isLoadingContentApis,
    refetch,
  } = useAsyncData(() => true, fetchContentApisRequest)

  const refetchContentApis = async (): Promise<
    ListContentApisResponse | null | undefined
  > => {
    return refetch()
  }

  return (
    <ContentApiContext
      value={{
        contentApis,
        isLoadingContentApis,
        refetchContentApis,
      }}
    >
      {props.children}
    </ContentApiContext>
  )
}

export const useContentApi = () => {
  const context = useContext(ContentApiContext)

  if (!context) {
    throw new Error('useContentApi must be used within ContentApiProvider')
  }

  return context
}
