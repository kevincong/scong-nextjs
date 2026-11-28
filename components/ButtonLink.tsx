import type { AnchorHTMLAttributes } from 'react'

const base =
  'inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md border px-6 py-3 sm:w-auto text-sm uppercase tracking-[1px] transition duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 motion-reduce:transition-none motion-reduce:hover:translate-y-0'

const variants = {
  light: 'border-neutral-300 bg-surface md:border-surface text-neutral-900 hover:bg-white',
  primary: 'border-[#0d6efd] bg-[#0d6efd] text-white hover:bg-[#0b5ed7]',
} as const

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: keyof typeof variants }

export function ButtonLink({ variant = 'light', className = '', ...props }: Props) {
  return <a className={`${base} ${variants[variant]} ${className}`} {...props} />
}
