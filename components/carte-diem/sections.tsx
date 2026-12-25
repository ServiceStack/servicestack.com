import { Check, ChevronDown, CloudOff, Eye, Hand, Laptop, Lightbulb, Save, Tablet, Undo2, WifiOff, ZoomIn, ChartNoAxesColumn } from "lucide-react"
import { ASSETS, cardGames, courts, shotUrl, stats, suits } from "./data"

export function SectionHeading({ eyebrow, title, children }: { eyebrow: string, title: React.ReactNode, children?: React.ReactNode }) {
    return (
        <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="cd-eyebrow">{eyebrow}</p>
            <h2 className="cd-display mt-4 text-balance text-4xl leading-[1.12] text-cd-ivory sm:text-5xl">{title}</h2>
            {children && <p className="mt-6 text-lg leading-relaxed text-cd-ivory/75 sm:text-xl">{children}</p>}
        </div>
    )
}

export function Hero() {
    return (
        <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-32" aria-label="Carte Diem">
            <div className="cd-rays absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
                <img src={`${ASSETS}/app-icon-512.webp`} alt="" width={512} height={512} className="cd-in mx-auto h-24 w-24 rounded-[22%] shadow-[0_20px_50px_-12px_#000,0_0_0_1px_#e9c77a55] sm:h-28 sm:w-28" />
                <h1 className="cd-in cd-display cd-gold mt-7 text-[clamp(3.2rem,13vw,7rem)] leading-none" style={{ animationDelay: '.1s' }}>Carte Diem</h1>
                <p className="cd-in cd-display mt-5 text-xl italic text-cd-ivory sm:text-2xl" style={{ animationDelay: '.2s' }}>Seize the cards.</p>
                <p className="cd-in mx-auto mt-5 max-w-2xl text-balance text-lg leading-relaxed text-cd-ivory/80 sm:text-xl" style={{ animationDelay: '.3s' }}>
                    Twelve timeless card games, beautifully made for iPad and Mac. Four are free, and there isn&apos;t an ad in sight.
                </p>
                <div className="cd-in mt-8 flex flex-wrap items-center justify-center gap-4" style={{ animationDelay: '.4s' }}>
                    <a href="#games" className="cd-btn">See the games <ChevronDown className="h-4 w-4" /></a>
                    <span className="text-cd-ivory/75">Coming soon to the App Store</span>
                </div>
            </div>
            <div className="cd-in relative mx-auto mt-14 max-w-5xl px-4 pb-20 sm:px-6 sm:pb-28" style={{ animationDelay: '.55s' }}>
                <div className="cd-ipad">
                    <img src={shotUrl('home-1')} width={1600} height={1200} fetchPriority="high" className="aspect-[4/3] w-full rounded-[1.1rem] object-cover"
                         alt="Carte Diem on iPad, showing Solitaire, FreeCell, Spider and Hearts" />
                </div>
            </div>
        </section>
    )
}

export function Stats() {
    return (
        <section aria-label="At a glance" className="border-y border-cd-gold/20 bg-cd-ink-2">
            <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-4">
                {stats.map(s => (
                    <div key={s.label} className="flex flex-col-reverse text-center" data-reveal>
                        <dt className="mt-1 text-cd-mist">{s.label}</dt>
                        <dd className="cd-display cd-gold text-4xl sm:text-5xl">{s.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}

const features = [
    {
        shot: 'daily', title: 'A new deal every day',
        text: 'One winnable deal a day, the same for everyone. Win it and a golden sun lights up your calendar. Missed a day? You can always go back.',
        points: ['A mix of games through the week, easier on Mondays', 'Paid games are free when they\'re the Daily Deal', 'Keep your streak going'],
    },
    {
        shot: 'journey', title: 'A hundred deals, dawn to midnight',
        text: 'The Journey winds through a hundred winnable deals while the sky turns from first light to stars. Win each one, then go back for all three stars.',
        points: ['Three stages open at a time, so one hard deal never blocks you', 'Stars for winning, for no hints and for few moves', 'Stages from paid games need that game'],
    },
    {
        shot: 'spider', title: 'Tap a card. It knows where to go.',
        text: 'Tap to send a card to its best place, or drag it yourself. Big, clear numbers stay readable from the sofa, and the whole table is laid out for landscape.',
        points: ['Tap or drag, whichever feels natural', 'Undo as far back as you like, even a new deal', 'Smooth 120 fps motion on iPad Pro'],
    },
    {
        shot: 'freecell', title: 'Deals you can actually win',
        text: 'Most card apps shuffle and hope. Here, every solitaire deal below Expert is known to be winnable, and so is every Daily Deal. There\'s always a way through, even if it takes an undo or two.',
        points: ['Hints that look ahead when there\'s no obvious move', 'It tells you when no moves are left', 'Want pure luck? Expert deals anything'],
    },
    {
        shot: 'hearts', title: 'Good company at the table',
        text: 'Luca, Bianca and Sofia make up the numbers in Hearts, Spades, Euchre and the rest. They only use what a fair player could know, so when they win, they\'ve earned it.',
        points: ['Relaxed, careful or sharp, or a three-table Tournament', 'Cards you can\'t play are dimmed', 'Tap the table to hurry them along'],
    },
]

export function Features() {
    return (
        <section id="play" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="How it plays" title="Easy to pick up. Hard to put down.">
                    No timers, no coins, no ads. Choose a game and the cards are already being dealt.
                </SectionHeading>
                <div className="mt-20 space-y-20 sm:space-y-28">
                    {features.map((f, i) => (
                        <article key={f.shot} className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
                            <div className={`cd-ipad ${i % 2 ? 'lg:order-2' : ''}`} data-reveal>
                                <img src={shotUrl(f.shot)} alt="" loading="lazy" width={1600} height={1200} className="aspect-[4/3] w-full rounded-[1.1rem] object-cover" />
                            </div>
                            <div data-reveal>
                                <h3 className="cd-display text-balance text-3xl leading-tight text-cd-ivory sm:text-4xl">{f.title}</h3>
                                <p className="mt-5 text-lg leading-relaxed text-cd-ivory/75">{f.text}</p>
                                <ul className="mt-6 space-y-3">
                                    {f.points.map(p => (
                                        <li key={p} className="flex gap-3 text-cd-ivory/90"><Check className="mt-1 h-4 w-4 shrink-0 text-cd-gold" /> {p}</li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export function Cards() {
    return (
        <section id="cards" className="relative overflow-hidden border-y border-cd-gold/15 bg-cd-ink-2 py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="The cards" title="A deck worth looking at">
                    Twelve illustrated kings, queens and jacks in ivory and gold, and a coloured table with matching card backs for every game.
                </SectionHeading>
                <ul className="mt-16 grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-5" data-reveal>
                    {courts.flatMap(rank => suits.map(s => ({ rank, ...s }))).map(c => (
                        <li key={c.rank + c.id} className={`cd-card ${c.red ? 'text-[#b3202c]' : 'text-[#1b1d24]'}`}>
                            <span className="cd-card-corner" aria-hidden="true">{c.rank[0].toUpperCase()}<span>{c.symbol}</span></span>
                            <img src={`${ASSETS}/courts/${c.id}-${c.rank}.webp`} alt={`${c.rank[0].toUpperCase()}${c.rank.slice(1)} of ${c.id}`} loading="lazy" width={360} height={416} />
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

const comforts = [
    { icon: Save, title: 'Saved as you play', text: 'Every game waits where you left it, undo history and all.' },
    { icon: Lightbulb, title: 'A hint when you want one', text: 'In all twelve games, whether you\'re playing cards or bidding.' },
    { icon: Undo2, title: 'Change your mind', text: 'Take back a move, or the new deal you didn\'t mean to start.' },
    { icon: Eye, title: 'Learn as you go', text: 'How to Play explains each game in a few short lines, and VoiceOver names every card.' },
    { icon: ZoomIn, title: 'Easy on the eyes', text: 'Large print and four-colour suits, in Settings.' },
    { icon: ChartNoAxesColumn, title: 'Your personal bests', text: 'Wins, streaks and records for every game and level.' },
    { icon: WifiOff, title: 'Play anywhere', text: 'On a plane or by the pool. The games don\'t need a connection.' },
    { icon: Hand, title: 'Real card sounds', text: 'Recorded from real cards. Mute them whenever you like.' },
]

export function Comforts() {
    return (
        <section aria-label="Thoughtful details" className="pb-24 sm:pb-32">
            <ul className="mx-auto grid max-w-7xl gap-x-10 gap-y-9 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
                {comforts.map(c => (
                    <li key={c.title} className="flex gap-4" data-reveal>
                        <c.icon className="mt-1 h-6 w-6 shrink-0 text-cd-gold" strokeWidth={1.6} />
                        <div>
                            <h3 className="cd-display text-xl text-cd-ivory">{c.title}</h3>
                            <p className="mt-1.5 leading-relaxed text-cd-ivory/70">{c.text}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export function Pricing() {
    const paid = cardGames.filter(g => !g.free)
    return (
        <section id="pricing" className="relative overflow-hidden border-t border-cd-gold/15 bg-cd-ink-2 py-24 sm:py-32">
            <div className="cd-rays absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="Pricing" title="Pay once, or not at all">
                    Solitaire, FreeCell, Spider and Hearts are free. The other eight each give you a free first deal, so you only buy a game you already like.
                </SectionHeading>
                <div className="mt-14 grid gap-5 md:grid-cols-3" data-reveal>
                    <div className="cd-plan">
                        <h3 className="cd-display text-2xl">Four free games</h3>
                        <p className="cd-display cd-gold mt-3 text-4xl">Free</p>
                        <p className="mt-4 text-cd-ivory/75">Solitaire, FreeCell, Spider and Hearts, with every level, hint and undo.</p>
                    </div>
                    <div className="cd-plan">
                        <h3 className="cd-display text-2xl">One more game</h3>
                        <p className="mt-3"><span className="cd-display cd-gold text-4xl">$1.99</span> <span className="text-cd-mist">once</span></p>
                        <p className="mt-4 text-cd-ivory/75">Choose {paid.map(g => g.name).join(', ').replace(/, ([^,]*)$/, ' or $1')}. It&apos;s yours to keep.</p>
                    </div>
                    <div className="cd-plan cd-plan-main">
                        <h3 className="cd-display text-2xl">All Games</h3>
                        <p className="mt-3"><span className="cd-display cd-gold text-4xl">$4.99</span> <span className="text-cd-mist">once</span></p>
                        <p className="mt-4 text-cd-ivory/75">All twelve games, and any we add later.</p>
                    </div>
                </div>
                <p className="mx-auto mt-8 max-w-2xl text-center text-cd-mist" data-reveal>
                    US prices. No subscription, no coins and no loot boxes. Buy once and play on both your iPad and your Mac with the same Apple Account.
                </p>

                <ul className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-3" data-reveal>
                    <li className="flex items-center gap-3"><Tablet className="h-6 w-6 text-cd-gold" /><span><strong className="block font-semibold">iPad</strong><span className="text-cd-mist">iPadOS 18 or later</span></span></li>
                    <li className="flex items-center gap-3"><Laptop className="h-6 w-6 text-cd-gold" /><span><strong className="block font-semibold">Mac</strong><span className="text-cd-mist">macOS 15 or later</span></span></li>
                    <li className="flex items-center gap-3"><CloudOff className="h-6 w-6 text-cd-gold" /><span><strong className="block font-semibold">No data collected</strong><a href="/games/carte-diem/privacy" className="text-cd-mist underline decoration-cd-gold/40 underline-offset-4 hover:text-cd-gold">Privacy policy</a></span></li>
                </ul>
            </div>
        </section>
    )
}

export function SiteFooter() {
    return (
        <footer className="border-t border-cd-gold/15 bg-cd-ink">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-14 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8"
                 style={{ paddingBottom: 'calc(3.5rem + env(safe-area-inset-bottom, 0px))' }}>
                <div className="flex items-center gap-4">
                    <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-14 w-14 rounded-[22%]" />
                    <div>
                        <p className="cd-display cd-gold text-xl">Carte Diem</p>
                        <p className="text-sm text-cd-mist">Card games for iPad and Mac</p>
                    </div>
                </div>
                <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-cd-ivory/75">
                    <a href="/games/carte-diem#games" className="hover:text-cd-gold">Games</a>
                    <a href="/games/carte-diem#pricing" className="hover:text-cd-gold">Pricing</a>
                    <a href="/games/support?game=carte-diem" className="hover:text-cd-gold">Support</a>
                    <a href="/games/carte-diem/privacy" className="hover:text-cd-gold">Privacy</a>
                    <a href="/" className="hover:text-cd-gold">More from ServiceStack</a>
                </nav>
                <p className="text-sm text-cd-mist">&copy; {new Date().getFullYear()} ServiceStack Inc.</p>
            </div>
        </footer>
    )
}
