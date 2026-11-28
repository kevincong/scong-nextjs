import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SocialLinks } from '@/components/SocialLinks'
import { socialLinks } from '@/lib/site'

describe('SocialLinks', () => {
  it('renders an accessible, safe external link for every network', () => {
    render(<SocialLinks />)
    for (const { label, href } of socialLinks) {
      const link = screen.getByRole('link', { name: label })
      expect(link).toHaveAttribute('href', href)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link.getAttribute('rel')).toContain('noopener')
    }
  })
})
