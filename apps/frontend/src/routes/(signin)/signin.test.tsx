import { createRouter, memoryHistory } from '@solidjs/router'
import { render } from '@solidjs/testing-library'
import { describe, it, expect } from 'vitest'

import Signin from '~/routes/(signin)/signin'

const Router = createRouter({
  routes: [{ path: '/', component: Signin }],
  history: memoryHistory(),
})

describe('(signin) Route', () => {
  it('renders Signin Page', () => {
    const { getByRole } = render(() => <Router />)

    expect(getByRole('button', { name: /login/i })).toBeInTheDocument()
  })
})
