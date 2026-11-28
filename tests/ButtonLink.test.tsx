import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ButtonLink } from '@/components/ButtonLink'

describe('ButtonLink', () => {
  it('renders a link with the given href and text', () => {
    render(<ButtonLink href="#contact-section">Contact Us</ButtonLink>)
    expect(screen.getByRole('link', { name: 'Contact Us' })).toHaveAttribute(
      'href',
      '#contact-section',
    )
  })
})
