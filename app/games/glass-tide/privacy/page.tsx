import type { Metadata } from 'next'
import { ArrowLeft } from "lucide-react"
import { fontVariables } from "@/components/glass-tide/fonts"
import { ASSETS, CONTACT } from "@/components/glass-tide/data"
import { SiteFooter } from "@/components/glass-tide/sections"

const description = 'Glass Tide collects no personal data. No accounts, analytics, ads or tracking. Your progress stays on your devices and in your own iCloud.'

export const metadata: Metadata = {
  title: 'Privacy Policy · Glass Tide',
  description,
  alternates: { canonical: '/games/glass-tide/privacy' },
  icons: { icon: '/img/glass-tide/favicon-64.png', apple: '/img/glass-tide/apple-icon-180.png' },
  openGraph: {
    title: 'Glass Tide Privacy Policy',
    description,
    images: [{ url: '/img/glass-tide/og.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
}

const updated = 'December 25, 2026'
const link = 'text-tl-sun underline decoration-white/30 underline-offset-4 hover:decoration-tl-sun'

const sections = [
  {
    title: 'We collect no data',
    body: <>
      Glass Tide does not collect, store, transmit or share any personal information. There are no accounts or sign-ins,
      no analytics, no advertising, no tracking and no third-party SDKs that collect data. We don&rsquo;t receive any
      information about you or how you play.
    </>,
  },
  {
    title: 'Your progress stays with you',
    body: <>
      Your levels, scores and settings are stored on your own iPad or Mac. From version 1.1, if you&rsquo;re signed in to
      iCloud, the game also keeps your stars, best scores, daily tide results and which tips you&rsquo;ve seen in your own
      iCloud account, so they follow you between your devices. Apple stores them for you, and we can&rsquo;t see them. Turn
      off <strong className="text-white">Sync progress with iCloud</strong> in the game&rsquo;s settings to stop
      syncing. If you back up your device, that backup may include your progress too.
    </>,
  },
  {
    title: 'Buying the full game',
    body: <>
      The one optional purchase, the <strong className="text-white">full game</strong>, is handled entirely by Apple
      through the App Store. We never see your payment details or Apple Account. The game only asks Apple whether it has
      been bought, so it can unlock it. Apple gives us sales reports that don&rsquo;t identify you. Apple&rsquo;s
      handling of purchases is covered by
      the <a href="https://www.apple.com/legal/privacy/" className={link}>Apple Privacy Policy</a>.
    </>,
  },
  {
    title: 'Tilting your iPad',
    body: <>
      The game reads how your iPad is tilted so that light moves across the jewels. This is used in the moment and never
      stored or sent. Turn on <strong className="text-white">Reduce motion</strong> in the game&rsquo;s settings to
      stop it.
    </>,
  },
  {
    title: 'No online features',
    body: <>
      The game needs the internet only to buy the full game, restore it or sync your progress with iCloud. There is no chat, sharing, multiplayer or
      user-generated content, and it doesn&rsquo;t use your location, camera, microphone, contacts or photos.
    </>,
  },
  {
    title: 'If you contact us',
    body: <>
      If you write to us through our <a href="/games/support?game=glass-tide" className={link}>support page</a> or by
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
      Glass Tide is made by ServiceStack, Inc.
    </>,
  },
]

export default function GlassTidePrivacyPage() {
  return (
    <div className={`tl-page ${fontVariables}`}>
      <header className="border-b border-white/10 bg-tl-ink-2" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <a href="/games/glass-tide" className="flex items-center gap-3">
            <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-9 w-9 rounded-[22%]" />
            <span className="tl-display text-lg">Glass Tide</span>
          </a>
          <a href="/games/glass-tide" className="flex items-center gap-1.5 text-sm font-semibold text-tl-foam/80 hover:text-tl-sun">
            <ArrowLeft className="h-4 w-4" /> Back to the game
          </a>
        </div>
      </header>

      <main className="py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="tl-display text-4xl leading-[1.15] sm:text-5xl">Privacy Policy</h1>
          <p className="mt-6 text-lg leading-relaxed text-tl-foam/85 sm:text-xl">
            The short version: Glass Tide collects no data about you. Not your name, not your email, not how you play.
          </p>
          <div className="mt-12 space-y-10">
            {sections.map(s => (
              <section key={s.title}>
                <h2 className="tl-display text-xl sm:text-2xl">{s.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-tl-foam/80">{s.body}</p>
              </section>
            ))}
          </div>
          <p className="mt-14 border-t border-white/10 pt-6 text-sm text-tl-mist">Last updated: {updated}</p>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
