import Image from 'next/image'
import Link from 'next/link'

const nav = [
  { href: '#hero', label: 'Home' },
  { href: '#design-section', label: 'Services' },
  { href: '#photography-section', label: 'Portfolio' },
  { href: '#contact-section', label: 'Contact' },
] as const

export function CompanyHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-neutral-200 bg-white p-2 md:p-3">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-3 lg:justify-start">
        <Link href="/" aria-label="scong home">
          <Image src="/favicon.ico" width={40} height={40} alt="Scong logo" unoptimized />
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-1">
            {nav.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-block rounded px-2 py-3 text-neutral-900 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
