import { createRoot } from 'solid-js'
import { describe, expect, it, vi } from 'vitest'

import Document from '~/Document'

vi.mock('@solidjs/web', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@solidjs/web')>()
  return {
    ...actual,
    template: (html: string, ...args: unknown[]) =>
      html.startsWith('<html')
        ? () =>
            new DOMParser().parseFromString(html, 'text/html').documentElement
        : (actual.template as (...args: unknown[]) => unknown)(html, ...args),
  }
})

describe('Document', () => {
  it('renders the document metadata and children', () => {
    createRoot((dispose) => {
      const documentElement = Document({
        children: <p>Page content</p>,
      }) as HTMLElement
      expect(documentElement.tagName).toBe('HTML')
      expect(documentElement.getAttribute('lang')).toBe('en')
      expect(
        documentElement.querySelector('meta[charset="utf-8"]'),
      ).not.toBeNull()
      expect(
        documentElement
          .querySelector('meta[name="viewport"]')
          ?.getAttribute('content'),
      ).toBe('width=device-width, initial-scale=1')
      expect(
        documentElement.querySelector('link[rel="icon"]')?.getAttribute('href'),
      ).toBe('/favicon.ico')
      expect(documentElement.querySelector('body')?.textContent).toBe(
        'Page content',
      )
      dispose()
    })
  })
})
