import type { Metadata } from 'next'
import { fontVariables } from "@/components/intarsio/fonts"
import SiteNav from "@/components/intarsio/site-nav"
import Museum from "@/components/intarsio/museum"
import Gallery from "@/components/intarsio/gallery"
import Trailer from "@/components/intarsio/trailer"
import { trailerId } from "@/components/intarsio/data"
import { RevealObserver } from "@/components/spell-stone/effects"
import { Comforts, Features, Hero, Pricing, SectionHeading, SiteFooter, Stats } from "@/components/intarsio/sections"

const description = 'A calm wooden block puzzle for iPad and Mac. Fit the pieces together, complete 24 Italian masterpieces and hang them in your own museum. Six are free, with no ads.'

export const metadata: Metadata = {
  title: 'Intarsio · Wooden art puzzles for iPad and Mac by ServiceStack',
  description,
  alternates: { canonical: '/games/intarsio' },
  icons: { icon: '/img/intarsio/favicon-64.png', apple: '/img/intarsio/apple-icon-180.png' },
  openGraph: {
    title: 'Intarsio',
    description,
    images: [{ url: '/img/intarsio/og.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intarsio',
    description,
    images: ['/img/intarsio/og.jpg'],
  },
}

export default function IntarsioPage() {
  return (
    <div className={`it-page ${fontVariables}`}>
      <SiteNav />
      <main>
        <Hero />
        <Stats />
        {trailerId && (
          <section id="trailer" className="pt-24 sm:pt-32" aria-label="Trailer">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <SectionHeading eyebrow="Il trailer" title="See it come together">Turn the sound on for the music and the wooden blocks.</SectionHeading>
              <div className="mt-14" data-reveal><Trailer /></div>
            </div>
          </section>
        )}
        <section id="works" className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Il mio museo" title="Twenty-four works, four rooms">
              Every work you finish is hung in your museum. Choose a room to see what&apos;s waiting.
            </SectionHeading>
            <Museum />
          </div>
        </section>
        <section aria-label="What intarsio is" className="it-lapis border-y border-it-gold/50 px-4 py-16 text-center sm:py-20">
          <p className="mx-auto max-w-3xl text-balance text-2xl italic leading-relaxed text-it-ivory sm:text-3xl" data-reveal>
            <strong className="it-gold not-italic">Intarsio</strong> is the Renaissance craft of making pictures from fitted pieces of wood.
          </p>
        </section>
        <Features />
        <Comforts />
        <section id="gallery" className="border-t border-it-gold/25 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Galleria" title="A closer look">Every picture is the real game, at 13-inch iPad size.</SectionHeading>
            <div className="mt-14"><Gallery /></div>
          </div>
        </section>
        <Pricing />
      </main>
      <SiteFooter />
      <RevealObserver />
    </div>
  )
}
