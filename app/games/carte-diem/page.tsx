import type { Metadata } from 'next'
import { fontVariables } from "@/components/carte-diem/fonts"
import SiteNav from "@/components/carte-diem/site-nav"
import GameShowcase from "@/components/carte-diem/game-showcase"
import Gallery from "@/components/carte-diem/gallery"
import Trailer from "@/components/carte-diem/trailer"
import { RevealObserver } from "@/components/spell-stone/effects"
import { Cards, Comforts, Features, Hero, Pricing, SectionHeading, SiteFooter, Stats } from "@/components/carte-diem/sections"

const description = 'Twelve timeless card games, beautifully made for iPad and Mac: Solitaire, FreeCell, Spider, Hearts, TriPeaks, Pyramid, Spades, Gin Rummy, Yukon, Golf, Cribbage and Euchre. Four are free, with no ads.'

export const metadata: Metadata = {
  title: 'Carte Diem · Card games for iPad and Mac by ServiceStack',
  description,
  alternates: { canonical: '/games/carte-diem' },
  icons: { icon: '/img/carte-diem/favicon-64.png', apple: '/img/carte-diem/apple-icon-180.png' },
  openGraph: {
    title: 'Carte Diem',
    description,
    images: [{ url: '/img/carte-diem/og.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Carte Diem',
    description,
    images: ['/img/carte-diem/og.jpg'],
  },
}

export default function CarteDiemPage() {
  return (
    <div className={`cd-page ${fontVariables}`}>
      <SiteNav />
      <main>
        <Hero />
        <Stats />
        <section id="trailer" className="pt-24 sm:pt-32" aria-label="Trailer">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <SectionHeading eyebrow="The trailer" title="All twelve games in just over a minute">Turn the sound on. Those are real cards.</SectionHeading>
            <div className="mt-14" data-reveal><Trailer /></div>
          </div>
        </section>
        <section id="games" className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="The games" title="Twelve classics, one beautiful table">
              Choose a game to see how it&apos;s played and how hard you can make it.
            </SectionHeading>
            <GameShowcase />
          </div>
        </section>
        <Cards />
        <Features />
        <Comforts />
        <section id="gallery" className="border-t border-cd-gold/15 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow="Gallery" title="See it in action">Every picture is the real game, at 13-inch iPad size.</SectionHeading>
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
