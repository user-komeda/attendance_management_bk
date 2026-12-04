import { getEnv } from '~/env'
import { useSession } from '~/lib/session'
import { redisGet } from '~/util/redisClient'

interface SessionData {
  [key: string]: unknown
  sessionId?: string
}

const getCurrentUserId = async () => {
  const session = await useSession<SessionData>({
    password: getEnv().SESSION_PASSWORD,
  })

  const sessionId = session.data.sessionId

  if (!sessionId) {
    return null
  }

  const userId = await redisGet(`session:${sessionId}`)

  if (!userId) {
    return null
  }

  return userId
}

export default getCurrentUserId
