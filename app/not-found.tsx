import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-3xl font-light">Page not found</h1>
      <p className="mt-4">
        <Link href="/" className="underline underline-offset-4 hover:text-blue-700">
          Back to scong.ca
        </Link>
      </p>
    </main>
  )
}
