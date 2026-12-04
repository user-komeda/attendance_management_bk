import {
  Accessor,
  createContext,
  createSignal,
  Setter,
  useContext,
} from 'solid-js'

import type { JSX } from '@solidjs/web'

interface UserIdContextValue {
  userId: Accessor<string>
  setUserId: Setter<string>
  clearUserId: () => void
}

const UserIdContext = createContext<UserIdContextValue | null>(null)

export function UserIdProvider(props: {
  initialUserId?: string
  children: JSX.Element
}) {
  const [userId, setUserId] = createSignal(props.initialUserId ?? '')

  const clearUserId = () => {
    setUserId('')
  }

  return (
    <UserIdContext value={{ userId, setUserId, clearUserId }}>
      {props.children}
    </UserIdContext>
  )
}

export function useUserId() {
  const context = useContext(UserIdContext)

  if (!context) {
    throw new Error('useUserId must be used within UserIdProvider')
  }

  return context
}
