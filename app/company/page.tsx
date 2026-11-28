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
          className="relative flex min-h-svh items-center justify-center py-24 text-white"
        >
          <Image src="hero" alt="" fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/15" />
          <div className="relative z-10 max-w-7xl px-6 text-center md:p-8">
            <h1 className="mb-4 text-4xl font-bold md:text-5xl">Welcome!</h1>
            <p className="mb-8 text-lg font-light md:text-xl">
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
        <section
          id="design-section"
          className="relative overflow-hidden md:h-screen md:min-h-[32rem]"
        >
          <div className="relative h-[45svh] md:absolute md:inset-0 md:h-auto">
            <Image src="design" alt="" fill sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 hidden bg-white/30 md:block" />
          </div>
          <div className="relative z-10 bg-white px-6 py-10 md:absolute md:inset-x-8 md:bottom-8 md:bg-white/50 md:px-16 md:py-16">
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
          className="relative overflow-hidden md:h-screen md:min-h-[32rem]"
        >
          <div className="relative h-[50svh] md:absolute md:inset-0 md:h-auto">
            <Image
              src="photography"
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[35%_center] md:object-center"
            />
            <div className="absolute inset-0 hidden bg-white/20 md:block" />
          </div>
          <div className="relative z-10 bg-white px-6 py-10 text-center md:absolute md:inset-y-0 md:right-0 md:flex md:w-1/2 md:items-center md:bg-white/50 md:px-0 md:py-0 md:text-left lg:w-2/5">
            <div className="mx-auto max-w-[600px] md:px-8 lg:px-16">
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
            <p className="mb-8 text-lg font-light text-[#666] md:text-xl">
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
