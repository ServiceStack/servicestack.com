import type { Metadata } from 'next'
import { ArrowLeft } from "lucide-react"
import { fontVariables } from "@/components/carte-diem/fonts"
import { ASSETS, CONTACT } from "@/components/carte-diem/data"
import { SiteFooter } from "@/components/carte-diem/sections"

const description = 'Carte Diem collects no personal data. No accounts, analytics, ads or tracking: your games stay on your device.'

export const metadata: Metadata = {
  title: 'Privacy Policy · Carte Diem',
  description,
  alternates: { canonical: '/games/carte-diem/privacy' },
  icons: { icon: '/img/carte-diem/favicon-64.png', apple: '/img/carte-diem/apple-icon-180.png' },
  openGraph: {
    title: 'Carte Diem Privacy Policy',
    description,
    images: [{ url: '/img/carte-diem/og.jpg', width: 1200, height: 630 }],
    type: 'website',
  },
}

const updated = 'December 24, 2026'
const link = 'text-cd-gold underline decoration-cd-gold/40 underline-offset-4 hover:decoration-cd-gold'

const sections = [
  {
    title: 'We collect no data',
    body: <>
      Carte Diem does not collect, store, transmit or share any personal information. There are no accounts or sign-ins,
      no analytics, no advertising, no tracking and no third-party SDKs that collect data. We don&rsquo;t receive any
      information about you or how you play.
    </>,
  },
  {
    title: 'Your games stay on your device',
    body: <>
      Your saved games and settings are stored only on your own device. They are never sent to us or anyone else.
      On iPad, deleting the app deletes them.
    </>,
  },
  {
    title: 'In-app purchases',
    body: <>
      Optional purchases, such as <strong className="text-cd-ivory">All Games</strong>, are handled entirely by Apple
      through the App Store. We never see your payment details or Apple Account. The app only asks Apple which games have
      been bought, so it can unlock them. Apple&rsquo;s handling of purchases is covered by
      the <a href="https://www.apple.com/legal/privacy/" className={link}>Apple Privacy Policy</a>.
    </>,
  },
  {
    title: 'No online features',
    body: <>
      The other players are played by the app itself. There is no chat, sharing, multiplayer or user-generated content, and
      the app doesn&rsquo;t use your location, camera, microphone, contacts or photos.
    </>,
  },
  {
    title: 'If you contact us',
    body: <>
      If you write to us through our <a href="/games/support?game=carte-diem" className={link}>support page</a> or by
      email, we use your email address only to reply to you. We keep your message and any files you attach privately so we
      can follow up, and never share them or use them for marketing.
    </>,
  },
  {
    title: 'Children',
    body: <>Because the app collects no personal information from anyone, it collects none from children.</>,
  },
  {
    title: 'Changes to this policy',
    body: <>If this policy ever changes, we&rsquo;ll update this page and the date below before the change takes effect.</>,
  },
  {
    title: 'Contact',
    body: <>
      Questions about this policy? Email us at <a href={`mailto:${CONTACT}`} className={link}>{CONTACT}</a>.
      Carte Diem is made by ServiceStack, Inc.
    </>,
  },
]

export default function CarteDiemPrivacyPage() {
  return (
    <div className={`cd-page ${fontVariables}`}>
      <header className="border-b border-cd-gold/15 bg-cd-ink-2" style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
        <div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-4 sm:px-6">
          <a href="/games/carte-diem" className="flex items-center gap-3">
            <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-9 w-9 rounded-[22%]" />
            <span className="cd-display text-lg">Carte Diem</span>
          </a>
          <a href="/games/carte-diem" className="flex items-center gap-1.5 text-sm font-semibold text-cd-ivory/80 hover:text-cd-gold">
            <ArrowLeft className="h-4 w-4" /> Back to the game
          </a>
        </div>
      </header>

      <main className="py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-4 sm:px-6">
          <h1 className="cd-display cd-gold text-4xl leading-[1.15] sm:text-5xl">Privacy Policy</h1>
          <p className="mt-6 text-lg leading-relaxed text-cd-ivory/85 sm:text-xl">
            The short version: Carte Diem collects no data about you. Not your name, not your email, not how you play.
          </p>
          <div className="mt-12 space-y-10">
            {sections.map(s => (
              <section key={s.title}>
                <h2 className="cd-display text-xl sm:text-2xl">{s.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-cd-ivory/80">{s.body}</p>
              </section>
            ))}
          </div>
          <p className="mt-14 border-t border-cd-gold/15 pt-6 text-sm text-cd-mist">Last updated: {updated}</p>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
