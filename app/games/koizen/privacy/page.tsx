import type { Metadata } from 'next'
import { ArrowLeft } from "lucide-react"
import { fontVariables } from "@/components/koizen/fonts"
import { ASSETS, CONTACT } from "@/components/koizen/data"
import { SiteFooter } from "@/components/koizen/sections"

const description = 'Koizen collects no personal data. No accounts, analytics, ads or tracking. Your progress stays on your own device.'

export const metadata: Metadata = {
  title: 'Privacy Policy · Koizen',
  description,
  alternates: { canonical: '/games/koizen/privacy' },
  icons: { icon: '/img/koizen/favicon-64.png', apple: '/img/koizen/apple-icon-180.png' },
  openGraph: {
    title: 'Koizen Privacy Policy',
    description,
    images: [{ url: '/img/koizen/og.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
}

const updated = 'December 26, 2026'
const link = 'text-kz-cream underline decoration-white/30 underline-offset-4 hover:decoration-kz-cream'

const sections = [
  {
    title: 'We collect no data',
    body: <>
      Koizen does not collect, store, transmit or share any personal information. There are no accounts or sign-ins,
      no analytics, no advertising, no tracking and no third-party SDKs that collect data. We don&rsquo;t receive any
      information about you or how you play.
    </>,
  },
  {
    title: 'Your progress stays with you',
    body: <>
      The levels you&rsquo;ve finished, your badges, your settings and the garden you&rsquo;re in the middle of are stored
      on your own iPhone or iPad, and nowhere else. If you back up your device, that backup may include them. Deleting the
      game deletes them.
    </>,
  },
  {
    title: 'Buying the full game',
    body: <>
      The one optional purchase, the <strong className="text-white">full game</strong>, is handled entirely by Apple
      through the App Store. We never see your payment details or Apple Account. The game only asks Apple whether it has
      been bought, so it can unlock it. With Family Sharing, Apple tells the game if someone in your family has bought it. Apple gives us sales reports that don&rsquo;t identify you. Apple&rsquo;s
      handling of purchases is covered by
      the <a href="https://www.apple.com/legal/privacy/" className={link}>Apple Privacy Policy</a>.
    </>,
  },
  {
    title: 'No online features',
    body: <>
      The game needs the internet only to buy the full game or restore it, and works without it otherwise. There is no chat, sharing, multiplayer or
      user-generated content, and it doesn&rsquo;t use your location, camera, microphone, contacts or photos. Links to this page and to support open in your browser.
    </>,
  },
  {
    title: 'If you contact us',
    body: <>
      If you write to us through our <a href="/games/support?game=koizen" className={link}>support page</a> or by
      email, we use your email address only to reply to you. We keep your message and any files you attach privately so we
      can follow up, and never share them or use them for marketing.
    </>,
  },
  {
    title: 'Children',
    body: <>Because the game collects no personal information from anyone, it collects none from children.</>,
  },
  {
    title: 'Changes to this policy',
    body: <>If this policy ever changes, we&rsquo;ll update this page and the date below before the change takes effect.</>,
  },
  {
    title: 'Contact',
    body: <>
      Questions about this policy? Email us at <a href={`mailto:${CONTACT}`} className={link}>{CONTACT}</a>.
      Koizen is made by ServiceStack, Inc.
    </>,
  },
]

export default function KoizenPrivacyPage() {
  return (
    <div className={`kz-page ${fontVariables}`}>
      <header className="border-b border-white/10 bg-kz-ink-2" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <a href="/games/koizen" className="flex items-center gap-3">
            <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-9 w-9 rounded-[22%]" />
            <span className="kz-display text-lg">Koizen</span>
          </a>
          <a href="/games/koizen" className="flex items-center gap-1.5 text-sm font-semibold text-kz-paper/80 hover:text-kz-cream">
            <ArrowLeft className="h-4 w-4" /> Back to the game
          </a>
        </div>
      </header>

      <main className="py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="kz-display text-4xl leading-[1.15] sm:text-5xl">Privacy Policy</h1>
          <p className="mt-6 text-lg leading-relaxed text-kz-paper/85 sm:text-xl">
            The short version: Koizen collects no data about you. Not your name, not your email, not how you play.
          </p>
          <div className="mt-12 space-y-10">
            {sections.map(s => (
              <section key={s.title}>
                <h2 className="kz-display text-xl sm:text-2xl">{s.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-kz-paper/80">{s.body}</p>
              </section>
            ))}
          </div>
          <p className="mt-14 border-t border-white/10 pt-6 text-sm text-kz-mist">Last updated: {updated}</p>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
