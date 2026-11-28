import type { ComponentType } from 'react'
import { socialLinks, type SocialId } from '@/lib/site'
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  SpotifyIcon,
  YouTubeIcon,
  type IconProps,
} from './icons'

const icons: Record<SocialId, ComponentType<IconProps>> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
  spotify: SpotifyIcon,
}

export function SocialLinks() {
  return (
    <ul className="mt-6 flex max-w-4xl flex-wrap items-center justify-center gap-x-5 sm:w-full sm:justify-around sm:gap-x-0">
      {socialLinks.map(({ id, label, href }) => {
        const Icon = icons[id]
        return (
          <li key={id}>
            <a
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 block w-20 rounded-full border-2 border-current p-5 text-gray-300 hover:bg-blue-50/20 focus-visible:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 sm:mt-8 sm:w-28 sm:p-8"
            >
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
