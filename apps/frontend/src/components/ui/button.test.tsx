import { fireEvent, render, screen } from '@solidjs/testing-library'
import { describe, expect, it, vi } from 'vitest'

import { Button } from '~/components/ui/button'

describe('Button', () => {
  it('retains variants and forwards button properties', () => {
    const onClick = vi.fn()
    render(() => (
      <Button variant="outline" size="sm" class="custom" onClick={onClick}>
        Save
      </Button>
    ))

    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toHaveClass('border', 'h-9', 'custom')
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('does not activate when disabled', () => {
    const onClick = vi.fn()
    render(() => (
      <Button disabled onClick={onClick}>
        Save
      </Button>
    ))
    const button = screen.getByRole('button', { name: 'Save' })
    expect(button).toBeDisabled()
    fireEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })
})
