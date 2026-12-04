import { render, screen } from '@solidjs/testing-library'
import { afterEach, describe, expect, it } from 'vitest'

import { Router } from '~/router'

describe('Router', () => {
  afterEach(() => window.history.replaceState(null, '', '/'))

  it('renders the filesystem signin route', async () => {
    window.history.replaceState(null, '', '/signin')
    render(() => <Router />)

    expect(
      await screen.findByRole('button', { name: /login/i }),
    ).toBeInTheDocument()
  })

  it('renders the filesystem fallback for an unknown route', async () => {
    window.history.replaceState(null, '', '/unknown-route')
    render(() => <Router />)

    expect(
      await screen.findByRole('heading', { name: 'Not Found' }),
    ).toBeInTheDocument()
  })
})
