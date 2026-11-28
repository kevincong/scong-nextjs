import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Resume' }

export default function Resume() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-light">In progress…</h1>
      <p className="mt-4">
        <Link href="/" className="underline underline-offset-4 hover:text-blue-700">
          Back to scong.ca
        </Link>
      </p>
    </main>
  )
}
