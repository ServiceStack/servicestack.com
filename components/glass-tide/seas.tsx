'use client'

import { useState } from "react"
import { Music } from "lucide-react"
import { seas, seaUrl, shotUrl } from "./data"

/** Pick a sea and the whole section becomes it, as the water changes when you swipe the game's chart */
export default function Seas() {
    const [index, setIndex] = useState(2)
    const sea = seas[index]

    const onKeyDown = (e: React.KeyboardEvent) => {
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
        if (!step) return
        e.preventDefault()
        const next = (index + step + seas.length) % seas.length
        setIndex(next)
        document.getElementById(`sea-tab-${seas[next].id}`)?.focus()
    }

    return (
        <section id="seas" className="relative isolate overflow-hidden py-24 sm:py-32">
            {seas.map((s, i) => (
                <img key={s.id} src={seaUrl(s.id)} alt="" loading="lazy" aria-hidden="true"
                     className={`tl-sea absolute inset-0 -z-20 h-full w-full object-cover ${i === index ? 'opacity-100' : 'opacity-0'}`} />
            ))}
            <div className="tl-sea-veil absolute inset-0 -z-10" aria-hidden="true" />
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="tl-display tl-lift max-w-2xl text-balance text-5xl leading-[1.05] sm:text-6xl">Five seas, each with its own light and music</h2>
                <div role="tablist" aria-label="Seas" onKeyDown={onKeyDown} className="mt-10 flex flex-wrap gap-2.5">
                    {seas.map((s, i) => (
                        <button key={s.id} id={`sea-tab-${s.id}`} role="tab" type="button" aria-selected={i === index} aria-controls="sea-panel"
                                tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)} className="tl-tab">{s.name}</button>
                    ))}
                </div>
                <div id="sea-panel" role="tabpanel" aria-labelledby={`sea-tab-${sea.id}`} className="mt-10 grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
                    <div key={sea.id} className="tl-in tl-lift">
                        <p className="text-lg font-semibold text-tl-sun">{sea.levels}</p>
                        <h3 className="tl-display mt-1 text-4xl">{sea.name}</h3>
                        <p className="mt-4 text-xl leading-relaxed">{sea.text}</p>
                        <p className="mt-6 flex items-center gap-2.5 text-lg"><Music className="h-5 w-5 text-tl-sun" /> {sea.music}</p>
                        <p className={`mt-6 inline-block rounded-full px-4 py-1 font-semibold ${sea.free ? 'bg-tl-sun text-tl-ink [text-shadow:none]' : 'border border-white/50'}`}>{sea.free ? 'Free' : 'In the full game'}</p>
                    </div>
                    <div className="tl-ipad">
                        <img key={sea.id} src={shotUrl(sea.id)} alt={`A Glass Tide level in ${sea.name}`} loading="lazy" width={1600} height={1200} className="tl-in aspect-[4/3] w-full rounded-[1.1rem] object-cover" />
                    </div>
                </div>
            </div>
        </section>
    )
}
