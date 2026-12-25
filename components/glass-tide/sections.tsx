import { ChevronDown, CloudOff, Inbox, Keyboard, LifeBuoy, Lightbulb, MonitorSmartphone, Waves, WifiOff, Wind } from "lucide-react"
import { ASSETS, difficulties, prizes, seaUrl, shotUrl, tileUrl } from "./data"

export function Hero() {
    return (
        <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-36" aria-label="Glass Tide">
            <img src={seaUrl('coral')} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="tl-hero-veil absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
                <h1 className="tl-in tl-display tl-lift text-[clamp(4rem,15vw,9.5rem)] leading-[.95] tracking-[-.02em]">Glass Tide</h1>
                <p className="tl-in tl-lift mx-auto mt-6 max-w-2xl text-balance text-xl font-medium leading-relaxed sm:text-2xl" style={{ animationDelay: '.12s' }}>
                    A block puzzle in sea glass. Fill a row, a column or a pool, and let the tide take it.
                </p>
                <div className="tl-in mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4" style={{ animationDelay: '.24s' }}>
                    <a href="#play" className="tl-btn">See how it plays <ChevronDown className="h-5 w-5" /></a>
                    <span className="tl-lift text-lg font-semibold">Coming soon to iPad and Mac</span>
                </div>
            </div>
            <div className="tl-in relative mx-auto mt-14 max-w-5xl px-4 pb-20 sm:px-6 sm:pb-28" style={{ animationDelay: '.38s' }}>
                <div className="tl-ipad">
                    <img src={shotUrl('coral')} width={1600} height={1200} fetchPriority="high" className="aspect-[4/3] w-full rounded-[1.1rem] object-cover"
                         alt="Glass Tide on iPad: glass blocks, a jewel and a piece of coral on a board floating over a sunrise sea" />
                </div>
            </div>
        </section>
    )
}

export function HowItPlays() {
    return (
        <section id="play" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2" data-reveal>
                    <h2 className="tl-display text-balance text-5xl leading-[1.05] sm:text-6xl">Three pieces, one board, no clock</h2>
                    <div className="space-y-5 text-xl leading-relaxed text-tl-foam/90">
                        <p>Drag glass onto the board wherever it fits. Fill a whole row or column and it washes away in a spray of shards.</p>
                        <p>Then there are the <strong className="text-tl-sun">pools</strong>, the outlined areas that change shape from level to level. Fill one and it clears too, so there&rsquo;s nearly always another way through.</p>
                    </div>
                </div>

                <h3 className="tl-display mt-20 text-3xl sm:text-4xl" data-reveal>What you&rsquo;re after</h3>
                <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {prizes.map(p => (
                        <li key={p.id} className="flex items-center gap-5" data-reveal>
                            <img src={tileUrl(p.id)} alt="" loading="lazy" width={232} height={232} className="h-28 w-28 shrink-0 rounded-3xl shadow-[0_18px_36px_-14px_#000]" />
                            <div>
                                <h4 className="tl-display text-2xl">{p.name}</h4>
                                <p className="mt-1.5 text-lg leading-relaxed text-tl-foam/85">{p.text}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

const ways = [
    { name: 'Voyage', text: 'Level after level across five seas, with up to three stars for each. The board, the goal and the pieces keep changing.' },
    { name: 'Endless', text: 'No goal but your best score. Keep clearing to build a streak, and see how long you can keep the board open.' },
    { name: 'Daily tide', text: 'One new level each day, the same for everyone, with a calendar to catch up on days you missed. Always free.' },
]

export function Ways() {
    return (
        <section aria-label="Ways to play" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
                    <div className="tl-ipad" data-reveal>
                        <img src={shotUrl('endless')} alt="An Endless game: a streak of clears sends a ring of light across the board" loading="lazy" width={1600} height={1200} className="aspect-[4/3] w-full rounded-[1.1rem] object-cover" />
                    </div>
                    <div data-reveal>
                        <h2 className="tl-display text-balance text-4xl leading-tight sm:text-5xl">Set out, stay out, or drop in once a day</h2>
                        <dl className="mt-8 space-y-6">
                            {ways.map(w => (
                                <div key={w.name}>
                                    <dt className="tl-display text-2xl text-tl-sun">{w.name}</dt>
                                    <dd className="mt-1 text-lg leading-relaxed text-tl-foam/90">{w.text}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>

                <h3 className="tl-display mt-24 text-3xl sm:text-4xl" data-reveal>Choose your weather</h3>
                <ul className="mt-8 grid gap-4 md:grid-cols-3" data-reveal>
                    {difficulties.map(d => (
                        <li key={d.name} className="tl-panel">
                            <p className="tl-display text-3xl">{d.name}</p>
                            <p className="mt-2 text-lg leading-relaxed text-tl-foam/90">{d.text}</p>
                            <p className="mt-4 font-semibold text-tl-sun">{d.help} a level</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

const comforts = [
    { icon: Waves, title: 'Call in the riptide', text: 'Clearing lines fills the tide. When it’s full, drag it out to wash nine squares at once.' },
    { icon: Inbox, title: 'Save a piece for later', text: 'Awkward shape? Drop it in the box and play it when there’s room.' },
    { icon: Lightbulb, title: 'A nudge when you want it', text: 'Ask for a hint, undo a move or trade your three pieces for new ones.' },
    { icon: Wind, title: 'Leave whenever you like', text: 'The game saves after every move, and iCloud carries your stars between iPad and Mac.' },
    { icon: Keyboard, title: 'At home on a Mac', text: 'Play with a mouse, a trackpad or nothing but the keyboard, in a window or full screen.' },
    { icon: WifiOff, title: 'Play anywhere', text: 'You only need the internet to buy the full game, restore it or sync with iCloud.' },
]

export function Comforts() {
    return (
        <section aria-label="Thoughtful details" className="border-t border-white/10 py-24 sm:py-28">
            <ul className="mx-auto grid max-w-7xl gap-x-12 gap-y-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
                {comforts.map(c => (
                    <li key={c.title} className="flex gap-4" data-reveal>
                        <c.icon className="mt-1 h-7 w-7 shrink-0 text-tl-sun" strokeWidth={1.6} />
                        <div>
                            <h3 className="tl-display text-2xl">{c.title}</h3>
                            <p className="mt-1.5 text-lg leading-relaxed text-tl-foam/85">{c.text}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

const link = 'text-tl-mist underline decoration-white/30 underline-offset-4 hover:text-tl-sun'

export function Pricing() {
    return (
        <section id="pricing" className="relative isolate overflow-hidden py-24 sm:py-32">
            <img src={seaUrl('glacier')} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="tl-sea-veil absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <h2 className="tl-display text-balance text-center text-5xl leading-[1.05] sm:text-6xl" data-reveal>Play two seas free. Pay once for the rest.</h2>
                <div className="mt-12 grid gap-6 md:grid-cols-2" data-reveal>
                    <div className="tl-panel">
                        <h3 className="tl-display text-3xl">Free</h3>
                        <ul className="tl-list mt-5">
                            <li>Voyage levels 1 to 20, on every difficulty</li>
                            <li>The daily tide, every day</li>
                            <li>One new Endless game a day</li>
                        </ul>
                    </div>
                    <div className="tl-panel tl-panel-main">
                        <h3 className="tl-display text-3xl">The full game</h3>
                        <ul className="tl-list mt-5">
                            <li>Every Voyage level, starting with the ice of Glacier Sound</li>
                            <li>Endless as often as you like</li>
                            <li>One purchase for both iPad and Mac</li>
                        </ul>
                    </div>
                </div>
                <p className="mx-auto mt-8 max-w-2xl text-center text-xl" data-reveal>One payment through the App Store. No ads and no subscription.</p>
                <ul className="mx-auto mt-12 grid max-w-4xl gap-6 text-lg sm:grid-cols-3" data-reveal>
                    <li className="flex items-center gap-3"><MonitorSmartphone className="h-7 w-7 shrink-0 text-tl-sun" /><span><strong className="block text-xl font-semibold">iPad and Mac</strong><span className="text-tl-mist">iPadOS 18 or macOS 15, or later</span></span></li>
                    <li className="flex items-center gap-3"><LifeBuoy className="h-7 w-7 shrink-0 text-tl-sun" /><span><strong className="block text-xl font-semibold">Need a hand?</strong><a href="/games/support?game=glass-tide" className={link}>Help and support</a></span></li>
                    <li className="flex items-center gap-3"><CloudOff className="h-7 w-7 shrink-0 text-tl-sun" /><span><strong className="block text-xl font-semibold">No data collected</strong><a href="/games/glass-tide/privacy" className={link}>Privacy policy</a></span></li>
                </ul>
            </div>
        </section>
    )
}

export function SiteFooter() {
    return (
        <footer className="border-t border-white/10 bg-tl-ink-2">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-14 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8"
                 style={{ paddingBottom: 'calc(3.5rem + env(safe-area-inset-bottom, 0px))' }}>
                <a href="/games/glass-tide" className="flex items-center gap-4">
                    <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-14 w-14 rounded-[22%]" />
                    <span className="tl-display text-2xl">Glass Tide</span>
                </a>
                <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-tl-foam/85">
                    <a href="/games/glass-tide#seas" className="hover:text-tl-sun">The seas</a>
                    <a href="/games/glass-tide#pricing" className="hover:text-tl-sun">Pricing</a>
                    <a href="/games/support?game=glass-tide" className="hover:text-tl-sun">Support</a>
                    <a href="/games/glass-tide/privacy" className="hover:text-tl-sun">Privacy</a>
                    <a href="/games" className="hover:text-tl-sun">More games</a>
                </nav>
                <p className="text-tl-mist">&copy; {new Date().getFullYear()} ServiceStack Inc.</p>
            </div>
        </footer>
    )
}
