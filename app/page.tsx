import Image from 'next/image'
import { Footer } from '@/components/Footer'
import { SocialLinks } from '@/components/SocialLinks'

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <div className="fixed inset-0 -z-10 brightness-50">
        <Image
          src="home-bg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      <main className="flex w-full flex-1 flex-col items-center justify-center px-6 text-center sm:px-20">
        <h1 className="text-5xl font-thin text-white sm:text-6xl">Welcome to scong.ca</h1>
        <SocialLinks />
      </main>

      <Footer className="text-white" />
    </div>
  )
}
