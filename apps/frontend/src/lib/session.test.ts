import { getRequestEvent } from '@solidjs/web'
import { H3Event, useSession as useH3Session } from 'h3'
import { describe, expect, it, vi } from 'vitest'

import { useSession } from '~/lib/session'

vi.mock('@solidjs/web', () => ({ getRequestEvent: vi.fn() }))

const password = 'a'.repeat(32)

describe('session compatibility', () => {
  it('requires a request event with a response', async () => {
    vi.mocked(getRequestEvent).mockReturnValue(undefined)
    await expect(useSession({ password })).rejects.toThrow(
      'Session requires a request event',
    )
    vi.mocked(getRequestEvent).mockReturnValue({
      request: new Request('https://example.com'),
    } as ReturnType<typeof getRequestEvent>)
    await expect(useSession({ password })).rejects.toThrow(
      'Session requires a request event',
    )
  })

  it('preserves unrelated cookies when replacing session cookies', async () => {
    const response = { headers: new Headers() }
    response.headers.append('set-cookie', 'other=value; Path=/')
    vi.mocked(getRequestEvent).mockReturnValue({
      request: new Request('https://example.com'),
      locals: {},
      response,
    } as ReturnType<typeof getRequestEvent>)
    const session = await useSession<{ sessionId: string }>({ password })
    await session.update({ sessionId: 'first' })
    await session.update({ sessionId: 'second' })
    const cookies = response.headers.getSetCookie()
    expect(cookies).toHaveLength(2)
    expect(cookies).toContain('other=value; Path=/')
    const sessionCookie = cookies.find(
      (cookie) => cookie !== 'other=value; Path=/',
    )!
    const event = new H3Event(
      new Request('https://example.com', {
        headers: { cookie: sessionCookie.split(';')[0] },
      }),
    )
    expect((await useH3Session(event, { password })).data.sessionId).toBe(
      'second',
    )
  })
  it('writes only the updated session cookie for a new session', async () => {
    const response = { headers: new Headers() }
    vi.mocked(getRequestEvent).mockReturnValue({
      request: new Request('https://example.com'),
      locals: {},
      response,
    } as ReturnType<typeof getRequestEvent>)

    const session = await useSession<{ sessionId: string }>({ password })
    await session.update({ sessionId: 'new-id' })

    const cookies = response.headers.getSetCookie()
    expect(cookies).toHaveLength(1)
    const event = new H3Event(
      new Request('https://example.com', {
        headers: { cookie: cookies[0].split(';')[0] },
      }),
    )
    expect((await useH3Session(event, { password })).data.sessionId).toBe(
      'new-id',
    )
  })

  it('reads a SolidStart cookie and writes a cookie readable by h3', async () => {
    const oldEvent = new H3Event(new Request('https://example.com'))
    const oldSession = await useH3Session(oldEvent, { password })
    await oldSession.update({ sessionId: 'old-id' })
    const oldCookie = oldEvent.res.headers.getSetCookie()[0].split(';')[0]
    const response = { headers: new Headers() }
    vi.mocked(getRequestEvent).mockReturnValue({
      request: new Request('https://example.com', {
        headers: { cookie: oldCookie },
      }),
      locals: {},
      response,
    } as ReturnType<typeof getRequestEvent>)

    const session = await useSession<{ sessionId: string }>({ password })
    expect(session.data.sessionId).toBe('old-id')
    await session.update({ sessionId: 'new-id' })

    const cookie = response.headers.getSetCookie().at(-1)!.split(';')[0]
    const newEvent = new H3Event(
      new Request('https://example.com', { headers: { cookie } }),
    )
    expect((await useH3Session(newEvent, { password })).data.sessionId).toBe(
      'new-id',
    )
  })
})
