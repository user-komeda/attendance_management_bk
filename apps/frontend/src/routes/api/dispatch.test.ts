import { createAPIHandler } from 'filesystem-routing/api'
import { describe, expect, it, vi } from 'vitest'

import getCurrentUserId from '~/lib/getCurrentUserId'
import * as workspaces from '~/routes/api/(workspaces)/workspaces'
import * as me from '~/routes/api/auth/me'
import * as signin from '~/routes/api/signin'
import * as signup from '~/routes/api/signup'
import * as workspace from '~/routes/api/workspaces/[slug]'
import * as contentApi from '~/routes/api/workspaces/[slug]/contentApi'
import fetchWrapper from '~/util/fetchWrapper'

vi.mock('~/lib/createSeession', () => ({ default: vi.fn() }))
vi.mock('~/lib/getCurrentUserId', () => ({ default: vi.fn() }))
vi.mock('~/util/fetchWrapper', () => ({ default: vi.fn() }))

const handler = createAPIHandler([
  { path: '/api/signin', $POST: { require: () => signin } },
  { path: '/api/signup', $POST: { require: () => signup } },
  { path: '/api/auth/me', $GET: { require: () => me } },
  {
    path: '/api/(workspaces)/workspaces',
    $GET: { require: () => workspaces },
    $POST: { require: () => workspaces },
  },
  { path: '/api/workspaces/:slug', $GET: { require: () => workspace } },
  {
    path: '/api/workspaces/:slug/contentApi',
    $POST: { require: () => contentApi },
  },
])

describe('API dispatch', () => {
  it.each([
    ['/api/signin', 'POST', 400],
    ['/api/signup', 'POST', 400],
    ['/api/auth/me', 'GET', 401],
    ['/api/workspaces', 'GET', 401],
    ['/api/workspaces', 'POST', 401],
    ['/api/workspaces/example', 'GET', 401],
    ['/api/workspaces/example/contentApi', 'POST', 401],
  ])('dispatches %s %s', async (path, method, status) => {
    vi.mocked(getCurrentUserId).mockResolvedValue(null)
    const request = new Request(`http://localhost${path}`, {
      method,
      ...(method === 'POST' ? { body: '{}' } : {}),
    })
    const next = vi.fn(() => new Response(null, { status: 404 }))
    const response = await handler({ request }, next)
    expect(response.status).toBe(status)
    expect(next).not.toHaveBeenCalled()
  })

  it('passes the slug and query through to the handlers', async () => {
    vi.mocked(getCurrentUserId).mockResolvedValue('user-1')
    vi.mocked(fetchWrapper).mockResolvedValue({
      ok: true,
      status: 200,
      data: {},
    })
    const next = vi.fn(() => new Response(null, { status: 404 }))
    await handler(
      { request: new Request('http://localhost/api/workspaces/example') },
      next,
    )
    expect(fetchWrapper).toHaveBeenLastCalledWith({
      path: 'work_spaces/example',
      method: 'GET',
      userId: 'user-1',
    })
    await handler(
      { request: new Request('http://localhost/api/workspaces?page=2') },
      next,
    )
    expect(fetchWrapper).toHaveBeenLastCalledWith({
      path: 'work_spaces?page=2',
      method: 'GET',
      userId: 'user-1',
    })
  })

  it('passes unmatched paths and methods to the next middleware', async () => {
    const next = vi.fn(() => new Response('next', { status: 404 }))
    for (const [path, method] of [
      ['/api/unknown', 'GET'],
      ['/api/signin', 'GET'],
    ]) {
      const response = await handler(
        { request: new Request(`http://localhost${path}`, { method }) },
        next,
      )
      expect(await response.text()).toBe('next')
    }
    expect(next).toHaveBeenCalledTimes(2)
  })
})
