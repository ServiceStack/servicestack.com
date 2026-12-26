import type { Metadata } from 'next'
import { fontVariables } from "@/components/koizen/fonts"
import SiteNav from "@/components/koizen/site-nav"
import Places from "@/components/koizen/places"
import Gallery from "@/components/koizen/gallery"
import Film from "@/components/koizen/film"
import { RevealObserver } from "@/components/spell-stone/effects"
import { Comforts, Evening, Hero, HowItPlays, Pricing, Rewards, SiteFooter } from "@/components/koizen/sections"

const description = 'A calm water puzzle for iPhone and iPad. Turn the stones, wake the lotus, and wander between a koi pond, a sand garden and a rainy window. The first 50 levels are free, with no ads.'

export const metadata: Metadata = {
  title: 'Koizen · A calm water puzzle for iPhone and iPad',
  description,
  alternates: { canonical: '/games/koizen' },
  icons: { icon: '/img/koizen/favicon-64.png', apple: '/img/koizen/apple-icon-180.png' },
  openGraph: {
    title: 'Koizen',
    description,
    images: [{ url: '/img/koizen/og.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Koizen',
    description,
    images: ['/img/koizen/og.jpg'],
  },
}

export default function KoizenPage() {
  return (
    <div className={`kz-page ${fontVariables}`}>
      <SiteNav />
      <main>
        <Hero />
        <HowItPlays />
        <section id="film" className="pb-10">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="kz-display text-center text-4xl sm:text-5xl" data-reveal>Half a minute of quiet</h2>
            <p className="mt-3 text-center text-xl text-kz-paper/85" data-reveal>The real game on an iPad. Best with headphones on.</p>
            <div className="mt-10" data-reveal><Film /></div>
          </div>
        </section>
        <Places />
        <Rewards />
        <Evening />
        <Comforts />
        <section id="gallery" className="border-t border-white/10 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="kz-display text-5xl sm:text-6xl" data-reveal>A closer look</h2>
            <p className="mt-4 text-xl text-kz-paper/85" data-reveal>Every picture is the real game.</p>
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
