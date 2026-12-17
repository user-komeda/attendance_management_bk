import { useNavigate } from '@solidjs/router'
import { createEffect } from 'solid-js'

import { useAsyncData } from '~/hooks/useAsyncData'
import bffFetchWrapper from '~/util/bffFetchWrapper'

interface AuthState {
  authenticated: boolean
}

const fetchAuthState = async () => {
  const result = await bffFetchWrapper<AuthState>({
    path: '/api/auth/me',
    method: 'GET',
  }).catch(() => ({ ok: false as const, data: undefined }))

  if (!result.ok) {
    return {
      authenticated: false,
    }
  }

  return (
    result.data ?? {
      authenticated: false,
    }
  )
}

const useRequireAuth = () => {
  const navigate = useNavigate()
  const { value: auth, loading: isLoading } = useAsyncData(
    () => true,
    fetchAuthState,
  )

  createEffect(
    () => ({
      loading: isLoading(),
      authenticated: auth()?.authenticated ?? false,
    }),
    ({ loading, authenticated }) => {
      if (!loading && !authenticated) navigate('/signin', { replace: true })
    },
  )

  return {
    isLoading,
    isAuthenticated: () => auth()?.authenticated ?? false,
  }
}

export default useRequireAuth
