import type { Metadata } from 'next'
import Image from 'next/image'
import { ButtonLink } from '@/components/ButtonLink'
import { CompanyHeader } from '@/components/CompanyHeader'
import { InstagramIcon, EnvelopeIcon } from '@/components/icons'
import { site, socialLinks } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Photography & Design Services',
  description: 'Professional photography and design services',
}

const instagram = socialLinks.find((l) => l.id === 'instagram')!

const h2 = 'mb-6 text-3xl leading-[1.2] text-[#333] md:text-5xl'
const body = 'text-base leading-[1.8] text-[#444] md:text-[1.2rem]'

export default function Company() {
  return (
    <>
      <CompanyHeader />

      <main>
        {/* Hero */}
        <section
          id="hero"
          className="relative flex h-screen items-center justify-center text-white"
        >
          <Image src="hero" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/15" />
          <div className="relative z-10 max-w-7xl p-8 text-center">
            <h1 className="mb-4 text-5xl font-bold">Welcome!</h1>
            <p className="mb-8 text-xl font-light">
              At SCONG, we offer a unique blend of professional photography and design services
              tailored to both personal and commercial needs. With a creative eye and attention to
              detail, we specialize in capturing life&apos;s most meaningful moments and
              transforming ideas into visually compelling designs.
            </p>
            <ButtonLink href="#design-section" variant="light">
              Learn More
            </ButtonLink>
          </div>
        </section>

        {/* Design */}
        <section id="design-section" className="relative h-screen min-h-[32rem] overflow-hidden">
          <Image src="design" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-white/30" />
          <div className="absolute inset-x-0 bottom-0 z-10 bg-white/50 px-6 py-12 md:inset-x-8 md:bottom-8 md:px-16 md:py-16">
            <div className="mx-auto max-w-[1200px] text-center md:text-left">
              <h2 className={h2}>Home Design</h2>
              <p className={`${body} mb-8 max-w-[800px]`}>
                Our home design services provide custom graphic solutions, from branding and logo
                design to marketing materials like flyers, brochures, and digital media content.
                Whether you&apos;re looking to elevate your brand&apos;s identity or create stunning
                visual content, our design team works closely with you to bring your vision to life.
              </p>
              <ButtonLink href="#contact-section">Contact Us</ButtonLink>
            </div>
          </div>
        </section>

        {/* Photography */}
        <section
          id="photography-section"
          className="relative h-screen min-h-[32rem] overflow-hidden"
        >
          <Image src="photography" alt="" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-white/20" />
          <div className="absolute inset-x-0 bottom-0 z-10 flex items-center bg-white/50 py-12 text-center md:inset-y-0 md:left-auto md:w-1/2 md:py-0 md:text-left lg:w-2/5">
            <div className="mx-auto max-w-[600px] px-6 md:px-8 lg:px-16">
              <h2 className={h2}>Photography &amp; Cinematography</h2>
              <p className={`${body} mb-8`}>
                Our photography &amp; cinematography services cover a wide range of areas including
                event photography (weddings, corporate events, and parties), professional portraits,
                and product photography for businesses. We ensure that every shot tells a story and
                leaves a lasting impression.
              </p>
              <ButtonLink href={instagram.href} target="_blank" rel="noopener noreferrer">
                <InstagramIcon className="size-5" />
                View Portfolio
              </ButtonLink>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact-section"
          className="relative z-10 bg-surface py-12 text-center md:py-20"
        >
          <div className="mx-auto max-w-2xl px-6">
            <h2 className={h2}>Contact Us</h2>
            <p className="mb-8 text-xl font-light text-[#666]">
              Ready to bring your vision to life? We&apos;d love to hear from you.
            </p>
            <ButtonLink href={`mailto:${site.email}`} variant="primary" className="px-8 py-4">
              <EnvelopeIcon className="size-4" />
              Email Us
            </ButtonLink>
          </div>
        </section>
      </main>
    </>
  )
}
