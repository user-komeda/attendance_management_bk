import { render, screen } from '@solidjs/testing-library'
import { describe, it, expect } from 'vitest'

import NotFound from '~/routes/[...404]'

describe('notFound Route', () => {
  it('renders Not Found title', () => {
    render(() => <NotFound />)

    expect(screen.getByText('Not Found')).toBeInTheDocument()
  })

  it('renders links', () => {
    render(() => <NotFound />)

    expect(screen.getByText('Home')).toHaveAttribute(
      'href',
      '/apps/frontend/public',
    )
    expect(screen.getByText('About Page')).toHaveAttribute('href', '/about')
  })
})

// 分岐がないはずなのにbranchが50%になるため無視
/* v8 ignore start */
/* v8 ignore stop */
