import { ChevronDown, CloudOff, LifeBuoy, Lightbulb, Moon, Palette, Smartphone, Users, Volume2, Wind, WifiOff } from "lucide-react"
import { ASSETS, shotUrl } from "./data"

export function Hero() {
    return (
        <section id="top" className="relative isolate overflow-hidden pt-28 sm:pt-32" aria-label="Koizen">
            <img src={`${ASSETS}/pond.webp`} alt="" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="kz-hero-veil absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
                <h1 className="kz-in kz-display kz-lift text-[clamp(4.5rem,15vw,9rem)] leading-[.95] text-kz-cream">Koizen</h1>
                <p className="kz-in kz-display kz-lift mt-5 text-2xl italic sm:text-3xl" style={{ animationDelay: '.12s' }}>Turn the stones. Wake the lotus.</p>
                <p className="kz-in kz-lift mx-auto mt-5 max-w-xl text-balance text-lg leading-relaxed sm:text-xl" style={{ animationDelay: '.2s' }}>
                    A calm puzzle about water, for iPhone and iPad. No timers, no scores to beat and no way to lose.
                </p>
                <div className="kz-in mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4" style={{ animationDelay: '.28s' }}>
                    <a href="#play" className="kz-btn">See how it plays <ChevronDown className="h-5 w-5" /></a>
                    <span className="kz-lift text-lg font-semibold">Coming soon</span>
                </div>
            </div>
            <div className="kz-in relative mx-auto mt-14 max-w-5xl px-4 pb-20 sm:px-6 sm:pb-28" style={{ animationDelay: '.4s' }}>
                <div className="kz-ipad">
                    <img src={shotUrl('pond')} width={1600} height={1200} fetchPriority="high" className="aspect-[4/3] w-full rounded-[1.1rem] object-cover"
                         alt="Koizen on iPad: mossy stones carry coloured streams across a koi pond to open lotus flowers" />
                </div>
            </div>
        </section>
    )
}

const steps = [
    { title: 'Turn', text: 'Tap a stone to turn it. Each one has a channel carved through it.' },
    { title: 'Place', text: 'Drag it into the garden. The water starts to run as soon as there’s a way through.' },
    { title: 'Wake', text: 'Bring every lotus its own colour, and the whole garden wakes.' },
]

export function HowItPlays() {
    return (
        <section id="play" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="kz-display max-w-3xl text-balance text-5xl leading-[1.05] sm:text-6xl" data-reveal>Lead the water to the lotus</h2>
                <ol className="mt-12 grid gap-10 md:grid-cols-3">
                    {steps.map(s => (
                        <li key={s.title} className="border-t border-kz-cream/35 pt-5" data-reveal>
                            <h3 className="kz-display text-3xl text-kz-cream">{s.title}</h3>
                            <p className="mt-2 text-lg leading-relaxed text-kz-paper/90">{s.text}</p>
                        </li>
                    ))}
                </ol>
                <p className="mt-12 max-w-3xl text-xl leading-relaxed text-kz-paper/90" data-reveal>
                    It starts with two stones. Later, colours mix where streams meet, bridges carry one stream over another, and old stones refuse to move. Restful chapters come between the harder ones.
                </p>
            </div>
        </section>
    )
}

export function Rewards() {
    return (
        <section aria-label="Rewards" className="py-24 sm:py-32">
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.35fr_1fr] lg:gap-16 lg:px-8">
                <div className="kz-ipad" data-reveal>
                    <img src={shotUrl('koi')} alt="My Koi: the special koi earned by finishing chapters" loading="lazy" width={1600} height={1200} className="aspect-[4/3] w-full rounded-[1.1rem] object-cover" />
                </div>
                <div data-reveal>
                    <h2 className="kz-display text-balance text-4xl leading-tight sm:text-5xl">Finish a chapter, and a koi comes home</h2>
                    <p className="mt-6 text-lg leading-relaxed text-kz-paper/90">Twelve special koi, each with its own name and markings, come to live in your pond. The Sand Garden gives you flowers, and the Rainy Window lights lanterns.</p>
                    <p className="mt-4 text-lg leading-relaxed text-kz-paper/90">There are 20 badges too, for first steps and for whole places. There are no streaks to keep up and nothing is ever taken away.</p>
                </div>
            </div>
        </section>
    )
}

const evenings = [
    { icon: Moon, title: 'Bedtime mode', text: 'Warm, dim light and quieter sound. If nobody touches it for two minutes, the game falls asleep too.' },
    { icon: Wind, title: 'Evening Sit', text: 'Three slow breaths, then three gardens. Each one asks a little less of you than the last.' },
    { icon: Volume2, title: 'Drift Off', text: 'The pond, the sand garden or the rain plays on with the screen locked, then fades away.' },
]

export function Evening() {
    return (
        <section id="evening" className="relative isolate overflow-hidden py-24 sm:py-32">
            <img src={shotUrl('fireflies')} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="kz-night-veil absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="kz-display kz-lift max-w-2xl text-balance text-5xl leading-[1.05] sm:text-6xl" data-reveal>For the end of the day</h2>
                <ul className="mt-12 grid gap-5 md:grid-cols-3">
                    {evenings.map(e => (
                        <li key={e.title} className="kz-panel" data-reveal>
                            <e.icon className="h-8 w-8 text-kz-cream" strokeWidth={1.5} />
                            <h3 className="kz-display mt-4 text-3xl">{e.title}</h3>
                            <p className="mt-2 text-lg leading-relaxed text-kz-paper/90">{e.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}

const comforts = [
    { icon: Lightbulb, title: 'A hint whenever you like', text: 'It places one stone for you. It costs nothing, and nobody is counting.' },
    { icon: Users, title: 'Gentle or Classic', text: 'Gentle begins each garden with a stone or two in place, which suits younger players.' },
    { icon: Palette, title: 'Marks for each colour', text: 'Turn on small marks if some colours are hard to tell apart.' },
    { icon: WifiOff, title: 'Plays offline', text: 'You only need the internet to unlock the full game or restore it.' },
]

export function Comforts() {
    return (
        <section aria-label="Thoughtful details" className="py-24 sm:py-28">
            <ul className="mx-auto grid max-w-7xl gap-x-12 gap-y-10 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
                {comforts.map(c => (
                    <li key={c.title} data-reveal>
                        <c.icon className="h-7 w-7 text-kz-lotus" strokeWidth={1.6} />
                        <h3 className="kz-display mt-3 text-2xl">{c.title}</h3>
                        <p className="mt-1.5 text-lg leading-relaxed text-kz-paper/85">{c.text}</p>
                    </li>
                ))}
            </ul>
        </section>
    )
}

const link = 'text-kz-mist underline decoration-white/30 underline-offset-4 hover:text-kz-cream'

export function Pricing() {
    return (
        <section id="pricing" className="border-t border-white/10 py-24 sm:py-32">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                <h2 className="kz-display text-balance text-center text-5xl leading-[1.05] sm:text-6xl" data-reveal>50 levels free. Pay once for the rest.</h2>
                <div className="mt-12 grid gap-6 md:grid-cols-2" data-reveal>
                    <div className="kz-panel">
                        <h3 className="kz-display text-3xl">Free</h3>
                        <ul className="kz-list mt-5">
                            <li>The first 30 levels of the Koi Pond</li>
                            <li>The first 10 of the Sand Garden and the Rainy Window</li>
                            <li>Bedtime mode</li>
                        </ul>
                    </div>
                    <div className="kz-panel kz-panel-main">
                        <h3 className="kz-display text-3xl">The whole game</h3>
                        <ul className="kz-list mt-5">
                            <li>All 600 levels</li>
                            <li>Evening Sit and Drift Off</li>
                            <li>Shared with your family through Family Sharing</li>
                        </ul>
                    </div>
                </div>
                <p className="mx-auto mt-8 max-w-2xl text-center text-xl" data-reveal>One payment through the App Store. No ads and no subscription.</p>
                <ul className="mx-auto mt-12 grid max-w-4xl gap-6 text-lg sm:grid-cols-3" data-reveal>
                    <li className="flex items-center gap-3"><Smartphone className="h-7 w-7 shrink-0 text-kz-cream" /><span><strong className="block text-xl font-semibold">iPhone and iPad</strong><span className="text-kz-mist">iOS 18 or iPadOS 18, or later</span></span></li>
                    <li className="flex items-center gap-3"><LifeBuoy className="h-7 w-7 shrink-0 text-kz-cream" /><span><strong className="block text-xl font-semibold">Need a hand?</strong><a href="/games/support?game=koizen" className={link}>Help and support</a></span></li>
                    <li className="flex items-center gap-3"><CloudOff className="h-7 w-7 shrink-0 text-kz-cream" /><span><strong className="block text-xl font-semibold">No data collected</strong><a href="/games/koizen/privacy" className={link}>Privacy policy</a></span></li>
                </ul>
            </div>
        </section>
    )
}

export function SiteFooter() {
    return (
        <footer className="border-t border-white/10 bg-kz-ink-2">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-14 text-center sm:px-6 md:flex-row md:justify-between md:text-left lg:px-8"
                 style={{ paddingBottom: 'calc(3.5rem + env(safe-area-inset-bottom, 0px))' }}>
                <a href="/games/koizen" className="flex items-center gap-4">
                    <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-14 w-14 rounded-[22%]" />
                    <span className="kz-display text-2xl">Koizen</span>
                </a>
                <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-kz-paper/85">
                    <a href="/games/koizen#places" className="hover:text-kz-cream">Three places</a>
                    <a href="/games/koizen#pricing" className="hover:text-kz-cream">Pricing</a>
                    <a href="/games/support?game=koizen" className="hover:text-kz-cream">Support</a>
                    <a href="/games/koizen/privacy" className="hover:text-kz-cream">Privacy</a>
                    <a href="/games" className="hover:text-kz-cream">More games</a>
                </nav>
                <p className="text-kz-mist">&copy; {new Date().getFullYear()} ServiceStack Inc.</p>
            </div>
        </footer>
    )
}
