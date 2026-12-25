import { Check, ChevronDown, CloudOff, HeartHandshake, Laptop, Lightbulb, Moon, Music, Tablet, Undo2, Users, WifiOff } from "lucide-react"
import { ASSETS, efforts, shotUrl, stats } from "./data"

export function SectionHeading({ eyebrow, title, children }: { eyebrow: string, title: React.ReactNode, children?: React.ReactNode }) {
    return (
        <div className="mx-auto max-w-3xl text-center" data-reveal>
            <p className="it-eyebrow">{eyebrow}</p>
            <h2 className="it-display it-gold mt-3 text-balance text-4xl leading-[1.15] sm:text-5xl">{title}</h2>
            <div className="it-rule" aria-hidden="true"><span /></div>
            {children && <p className="mt-6 text-balance text-xl leading-relaxed text-it-ivory/85 sm:text-2xl">{children}</p>}
        </div>
    )
}

export function Hero() {
    return (
        <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-32" aria-label="Intarsio">
            <div className="it-wall absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-5xl px-4 text-center sm:px-6">
                <img src={`${ASSETS}/app-icon-512.webp`} alt="" width={512} height={512} className="it-in mx-auto h-28 w-28 rounded-[22%] shadow-[0_20px_50px_-8px_#000,0_0_0_1px_#e3b35566] sm:h-32 sm:w-32" />
                <h1 className="it-in it-display it-gold mt-7 text-[clamp(3rem,12vw,7rem)] leading-none" style={{ animationDelay: '.1s' }}>Intarsio</h1>
                <p className="it-in mt-4 text-2xl italic text-it-ivory sm:text-3xl" style={{ animationDelay: '.2s' }}>Wooden puzzles, Italian art</p>
                <p className="it-in mx-auto mt-5 max-w-2xl text-balance text-xl leading-relaxed text-it-ivory/90 sm:text-2xl" style={{ animationDelay: '.3s' }}>
                    Fit wooden blocks together, complete the masterpieces of Italy and hang them in a museum of your own.
                </p>
                <div className="it-in mt-8 flex flex-wrap items-center justify-center gap-5" style={{ animationDelay: '.4s' }}>
                    <a href="#works" className="it-btn">See the works <ChevronDown className="h-5 w-5" /></a>
                    <span className="text-xl italic text-it-ivory/85">Coming soon to iPad and Mac</span>
                </div>
            </div>
            <div className="it-in relative mx-auto mt-14 max-w-5xl px-4 pb-20 sm:px-6 sm:pb-28" style={{ animationDelay: '.55s' }}>
                <div className="it-ipad">
                    <img src={shotUrl('evening')} width={1600} height={1200} fetchPriority="high" className="aspect-[4/3] w-full rounded-[1.1rem] object-cover"
                         alt="Intarsio on iPad: the Trevi Fountain, Four Seasons in One Head and Giuliano de’ Medici hang finished in gilded frames" />
                </div>
            </div>
        </section>
    )
}

export function Stats() {
    return (
        <section aria-label="At a glance" className="it-lapis border-y border-it-gold/50">
            <dl className="mx-auto grid max-w-5xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-4">
                {stats.map(s => (
                    <div key={s.label} className="flex flex-col-reverse text-center" data-reveal>
                        <dt className="mt-1 text-xl italic text-it-ivory/90">{s.label}</dt>
                        <dd className="it-display it-gold text-5xl">{s.value}</dd>
                    </div>
                ))}
            </dl>
        </section>
    )
}

const features = [
    {
        shot: 'trevi', title: 'Lift a block. Feel it settle.',
        text: 'Drag maple, walnut, oak and cherry onto the board until there isn’t a gap left. A gold outline shows where each block will land, and a faint drawing shows what you’re making.',
        points: ['Drag a block, or tap it and then tap where it goes', 'Move a block again whenever you like', 'You can’t fail a masterpiece'],
    },
    {
        shot: 'stagioni', title: 'A sweep of golden light',
        text: 'When the last block drops in, the joins glow and your plain wooden shapes become the finished work, with one good story about it to take away.',
        points: ['Buildings and sculptures appear as inlaid wood', 'The Mona Lisa, Dante, Canaletto and Raphael come from the original paintings', 'Look closer: pinch to zoom in your museum'],
    },
    {
        shot: 'classic', title: 'And Classic, for every night',
        text: 'The familiar 9 × 9 block puzzle, in real-looking wood. Fill rows, columns and squares, and try to beat your best score.',
        points: ['Free, with no limit on games', 'Undo, just as in the masterpieces', 'A best score for each level of effort'],
    },
]

export function Features() {
    return (
        <section id="play" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="Come si gioca" title="How it plays">
                    Three works wait in your study each evening. Finish them, and three more are ready the next morning.
                </SectionHeading>
                <div className="mt-20 space-y-20 sm:space-y-28">
                    {features.map((f, i) => (
                        <article key={f.shot} className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
                            <div className={`it-ipad ${i % 2 ? 'lg:order-2' : ''}`} data-reveal>
                                <img src={shotUrl(f.shot)} alt="" loading="lazy" width={1600} height={1200} className="aspect-[4/3] w-full rounded-[1.1rem] object-cover" />
                            </div>
                            <div data-reveal>
                                <h3 className="it-display text-balance text-3xl leading-tight text-it-ivory sm:text-4xl">{f.title}</h3>
                                <p className="mt-5 text-xl leading-relaxed text-it-ivory/85">{f.text}</p>
                                <ul className="mt-6 space-y-3 text-xl">
                                    {f.points.map(p => (
                                        <li key={p} className="flex gap-3"><Check className="mt-1.5 h-5 w-5 shrink-0 text-it-gold" /> {p}</li>
                                    ))}
                                </ul>
                            </div>
                        </article>
                    ))}
                </div>

                <h3 className="it-display mt-28 text-center text-3xl text-it-ivory sm:text-4xl" data-reveal>Choose your effort</h3>
                <ul className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
                    {efforts.map(e => (
                        <li key={e.name} className="it-wood px-5 py-6 text-center">
                            <p className="it-display text-2xl text-it-gold">{e.name}</p>
                            <p className="mt-1 text-xl italic">{e.english}</p>
                            <p className="mt-3 text-lg leading-snug text-it-ivory/85">{e.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

const comforts = [
    { icon: Lightbulb, title: 'Aiuto!', text: 'Stuck? Tap Help and the game places a block for you, as often as you like.' },
    { icon: Undo2, title: 'Change your mind', text: 'Undo any block, or pick it up and try it somewhere else.' },
    { icon: Moon, title: 'No hurry', text: 'No timers, lives or streaks. Miss an evening, and your works wait for you.' },
    { icon: Music, title: 'Quiet music', text: 'Lute-style music, evening sounds and wooden knocks, each with its own switch.' },
    { icon: WifiOff, title: 'Play anywhere', text: 'You only need the internet to buy the full game or restore it.' },
    { icon: HeartHandshake, title: 'Easy to read', text: 'Large lettering, big buttons and everything laid out for landscape.' },
]

export function Comforts() {
    return (
        <section aria-label="Thoughtful details" className="pb-24 sm:pb-32">
            <ul className="mx-auto grid max-w-7xl gap-x-10 gap-y-9 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
                {comforts.map(c => (
                    <li key={c.title} className="flex gap-4" data-reveal>
                        <c.icon className="mt-1 h-7 w-7 shrink-0 text-it-gold" strokeWidth={1.5} />
                        <div>
                            <h3 className="it-display text-xl text-it-ivory">{c.title}</h3>
                            <p className="mt-1.5 text-xl leading-relaxed text-it-ivory/80">{c.text}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export function Pricing() {
    return (
        <section id="pricing" className="relative isolate overflow-hidden border-t border-it-gold/25 py-24 sm:py-32">
            <div className="it-wall it-wall-dim absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <SectionHeading eyebrow="Una volta sola" title="Pay once, or not at all">
                    Play six masterpieces and all of Classic for free. If you’d like the rest, there’s one price, paid once.
                </SectionHeading>
                <div className="mt-14 grid gap-6 md:grid-cols-2" data-reveal>
                    <div className="it-panel">
                        <h3 className="it-display text-2xl text-it-ivory">To begin</h3>
                        <p className="it-display it-gold mt-3 text-5xl">Free</p>
                        <ul className="mt-5 space-y-2 text-xl text-it-ivory/90">
                            <li>The first six works, to replay whenever you like</li>
                            <li>All of Classic</li>
                            <li>Every level of effort, with unlimited help and undo</li>
                        </ul>
                    </div>
                    <div className="it-panel it-panel-main">
                        <h3 className="it-display text-2xl text-it-ivory">The full game</h3>
                        <p className="mt-3"><span className="it-display it-gold text-5xl">$3.99</span> <span className="text-xl italic text-it-ivory/85">once</span></p>
                        <ul className="mt-5 space-y-2 text-xl text-it-ivory/90">
                            <li>Eighteen more masterpieces, including the <em>Mona Lisa</em></li>
                            <li>New evenings after that, when they all return in new pieces</li>
                            <li>Buy it once for both iPad and Mac</li>
                            <li>Family Sharing included</li>
                        </ul>
                    </div>
                </div>
                <p className="mx-auto mt-8 max-w-2xl text-center text-xl italic text-it-ivory/85" data-reveal>
                    US price; it varies by country. No ads and no subscription.
                </p>
                <ul className="mx-auto mt-12 grid max-w-5xl gap-6 text-lg sm:grid-cols-2 lg:grid-cols-4" data-reveal>
                    <li className="flex items-center gap-3"><Tablet className="h-7 w-7 text-it-gold" /><span><strong className="block text-xl font-semibold">iPad</strong><span className="text-it-mist">iPadOS 17 or later</span></span></li>
                    <li className="flex items-center gap-3"><Laptop className="h-7 w-7 text-it-gold" /><span><strong className="block text-xl font-semibold">Mac</strong><span className="text-it-mist">macOS 14 or later</span></span></li>
                    <li className="flex items-center gap-3"><Users className="h-7 w-7 text-it-gold" /><span><strong className="block text-xl font-semibold">Need a hand?</strong><a href="/games/support?game=intarsio" className="text-it-mist underline decoration-it-gold/50 underline-offset-4 hover:text-it-gold">Help and support</a></span></li>
                    <li className="flex items-center gap-3"><CloudOff className="h-7 w-7 text-it-gold" /><span><strong className="block text-xl font-semibold">No data collected</strong><a href="/games/intarsio/privacy" className="text-it-mist underline decoration-it-gold/50 underline-offset-4 hover:text-it-gold">Privacy policy</a></span></li>
                </ul>
            </div>
        </section>
    )
}

export function SiteFooter() {
    return (
        <footer className="border-t border-it-gold/25 bg-it-ink">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-14 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8"
                 style={{ paddingBottom: 'calc(3.5rem + env(safe-area-inset-bottom, 0px))' }}>
                <div className="flex items-center gap-4">
                    <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-14 w-14 rounded-[22%]" />
                    <div>
                        <p className="it-display it-gold text-xl">Intarsio</p>
                        <p className="italic text-it-mist">Wooden puzzles, Italian art</p>
                    </div>
                </div>
                <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-lg text-it-ivory/85">
                    <a href="/games/intarsio#works" className="hover:text-it-gold">The works</a>
                    <a href="/games/intarsio#pricing" className="hover:text-it-gold">Pricing</a>
                    <a href="/games/support?game=intarsio" className="hover:text-it-gold">Support</a>
                    <a href="/games/intarsio/privacy" className="hover:text-it-gold">Privacy</a>
                    <a href="/games" className="hover:text-it-gold">More games</a>
                </nav>
                <p className="text-it-mist">&copy; {new Date().getFullYear()} ServiceStack Inc.</p>
            </div>
        </footer>
    )
}
