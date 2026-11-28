export function Footer({ className = '' }: { className?: string }) {
  return (
    <footer className={`flex h-16 w-full items-center justify-center ${className}`}>
      <small className="text-xs">Copyright © {new Date().getFullYear()} | Scong Inc.</small>
    </footer>
  )
}
