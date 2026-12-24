import type { Metadata } from 'next'
import { fontVariables } from "@/components/tidelight/fonts"
import SiteNav from "@/components/tidelight/site-nav"
import Seas from "@/components/tidelight/seas"
import Gallery from "@/components/tidelight/gallery"
import { RevealObserver } from "@/components/spell-stone/effects"
import { Comforts, Hero, HowItPlays, Pricing, SiteFooter, Ways } from "@/components/tidelight/sections"

const description = 'A block puzzle in sea glass for iPad and Mac. Fill rows, columns and pools, collect jewels and sail across five seas. The first 20 levels are free, with no ads.'

export const metadata: Metadata = {
  title: 'Tidelight · A sea glass block puzzle for iPad and Mac',
  description,
  alternates: { canonical: '/games/tidelight' },
  icons: { icon: '/img/tidelight/favicon-64.png', apple: '/img/tidelight/apple-icon-180.png' },
  openGraph: {
    title: 'Tidelight',
    description,
    images: [{ url: '/img/tidelight/og.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tidelight',
    description,
    images: ['/img/tidelight/og.jpg'],
  },
}

export default function TidelightPage() {
  return (
    <div className={`tl-page ${fontVariables}`}>
      <SiteNav />
      <main>
        <Hero />
        <HowItPlays />
        <Seas />
        <Ways />
        <Comforts />
        <section id="gallery" className="border-t border-white/10 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="tl-display text-5xl sm:text-6xl" data-reveal>A closer look</h2>
            <p className="mt-4 text-xl text-tl-foam/85" data-reveal>Every picture is the real game.</p>
            <div className="mt-12"><Gallery /></div>
          </div>
        </section>
        <Pricing />
      </main>
      <SiteFooter />
      <RevealObserver />
    </div>
  )
}
