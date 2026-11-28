export const site = {
  name: 'scong',
  url: 'https://scong.ca',
  email: 'congkevin@gmail.com',
  description: 'Homepage of Shen Cong — photography, cinematography and design.',
} as const

export const socialLinks = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/shen-cong-48b15944/' },
  { id: 'github', label: 'GitHub', href: 'https://github.com/kevincong' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/kevincong/' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/c/ShenCong' },
  { id: 'spotify', label: 'Spotify', href: 'https://open.spotify.com/user/kevincong0722' },
] as const

export type SocialId = (typeof socialLinks)[number]['id']
