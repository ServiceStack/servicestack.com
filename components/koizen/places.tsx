'use client'

import { useState } from "react"
import { Hand } from "lucide-react"
import { places, shotUrl } from "./data"

/** Three pictures to choose from, as on the game's title screen */
export default function Places() {
    const [index, setIndex] = useState(0)
    const place = places[index]

    const onKeyDown = (e: React.KeyboardEvent) => {
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
        if (!step) return
        e.preventDefault()
        const next = (index + step + places.length) % places.length
        setIndex(next)
        document.getElementById(`place-tab-${places[next].id}`)?.focus()
    }

    return (
        <section id="places" className="py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="kz-display max-w-3xl text-balance text-5xl leading-[1.05] sm:text-6xl" data-reveal>Three places, 200 levels in each</h2>
                <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_2.6fr] lg:gap-8">
                    <div role="tablist" aria-label="Places" onKeyDown={onKeyDown} className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-5">
                        {places.map((p, i) => (
                            <button key={p.id} id={`place-tab-${p.id}`} role="tab" type="button" aria-selected={i === index} aria-controls="place-panel"
                                    tabIndex={i === index ? 0 : -1} onClick={() => setIndex(i)} className="kz-place">
                                <img src={shotUrl(p.id, true)} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                                <span className="kz-place-name">{p.name}</span>
                            </button>
                        ))}
                    </div>
                    <div id="place-panel" role="tabpanel" aria-labelledby={`place-tab-${place.id}`}>
                        <div className="kz-ipad">
                            <img key={place.id} src={shotUrl(place.id)} alt={`A Koizen level in the ${place.name}`} width={1600} height={1200} loading="lazy" className="kz-in aspect-[4/3] w-full rounded-[1.1rem] object-cover" />
                        </div>
                    </div>
                </div>
                <div key={place.id} className="kz-in mt-8 grid gap-x-12 gap-y-4 lg:ml-[calc((100%-2rem)/3.6+2rem)] md:grid-cols-2">
                    <div>
                        <p className="kz-display text-xl italic text-kz-cream">{place.line}</p>
                        <p className="mt-2 text-lg leading-relaxed text-kz-paper/90">{place.text}</p>
                    </div>
                    <div>
                        <p className="flex items-start gap-3 text-lg leading-relaxed"><Hand className="mt-1 h-5 w-5 shrink-0 text-kz-lotus" /> {place.touch}</p>
                        <p className="mt-4 inline-block rounded-full border border-kz-cream/50 px-4 py-1 font-semibold text-kz-cream">{place.free}</p>
                    </div>
                </div>
            </div>
        </section>
    )
}
