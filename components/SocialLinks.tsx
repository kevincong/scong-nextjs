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
    <ul className="mt-6 grid w-full max-w-sm grid-cols-5 gap-2 sm:flex sm:max-w-4xl sm:flex-wrap sm:items-center sm:justify-around sm:gap-0">
      {socialLinks.map(({ id, label, href }) => {
        const Icon = icons[id]
        return (
          <li key={id} className="min-w-0">
            <a
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
              className="block aspect-square w-full rounded-full border-2 border-current p-[22%] text-gray-300 hover:bg-blue-50/20 focus-visible:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300 sm:mt-8 sm:w-28 sm:p-8"
            >
              <Icon />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
