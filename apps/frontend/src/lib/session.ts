import { getRequestEvent } from '@solidjs/web'
import { H3Event, useSession as useH3Session } from 'h3'

export async function useSession<T extends Record<string, unknown>>(options: {
  password: string
}) {
  const event = getRequestEvent() as
    | (NonNullable<ReturnType<typeof getRequestEvent>> & {
        response: { headers: Headers }
      })
    | undefined
  if (!event?.response) throw new Error('Session requires a request event')

  const h3Event = new H3Event(event.request)
  const session = await useH3Session<T>(h3Event, options)
  let flushedCookies: string[] = []
  const flushCookies = () => {
    const cookies = h3Event.res.headers.getSetCookie()
    if (cookies.length === 0) return
    const existing = event.response.headers.getSetCookie()
    event.response.headers.delete('set-cookie')
    for (const cookie of existing) {
      if (!flushedCookies.includes(cookie)) {
        event.response.headers.append('set-cookie', cookie)
      }
    }
    for (const cookie of cookies) {
      event.response.headers.append('set-cookie', cookie)
    }
    flushedCookies = cookies
    h3Event.res.headers.delete('set-cookie')
  }
  flushCookies()
  return {
    get data() {
      return session.data
    },
    async update(data: Partial<T>) {
      await session.update(data)
      flushCookies()
    },
  }
}
