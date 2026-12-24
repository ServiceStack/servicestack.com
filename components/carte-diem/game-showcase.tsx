'use client'

import { useState } from "react"
import { artUrl, cardGames, shotUrl } from "./data"

export default function GameShowcase() {
    const [index, setIndex] = useState(0)
    const g = cardGames[index]

    const onKeyDown = (e: React.KeyboardEvent) => {
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
        if (!step) return
        e.preventDefault()
        const next = (index + step + cardGames.length) % cardGames.length
        setIndex(next)
        document.getElementById(`game-tab-${cardGames[next].id}`)?.focus()
    }

    return (
        <div className="mt-14">
            {/* Tiles in the same order as the app's two pages of games */}
            <div role="tablist" aria-label="Card games" onKeyDown={onKeyDown}
                 className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4" data-reveal>
                {cardGames.map((x, i) => {
                    const active = i === index
                    return (
                        <button key={x.id} id={`game-tab-${x.id}`} role="tab" type="button"
                                aria-selected={active} aria-controls="game-panel" tabIndex={active ? 0 : -1}
                                onClick={() => setIndex(i)}
                                className={`group relative aspect-[4/3] overflow-hidden rounded-xl border text-left transition-all duration-300 ${active
                                    ? 'border-cd-gold shadow-[0_0_34px_-8px_#e9c77a]'
                                    : 'border-cd-gold/25 opacity-75 hover:-translate-y-0.5 hover:opacity-100'}`}>
                            <img src={artUrl(x.id)} alt="" loading="lazy"
                                 className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                            <span className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 p-2.5 sm:p-3">
                                <span className="cd-display text-base text-cd-ivory lg:text-xl">{x.name}</span>
                                {x.free && <span className="rounded-full bg-cd-gold px-2 py-0.5 text-[0.7rem] font-semibold text-cd-ink">Free</span>}
                            </span>
                        </button>
                    )
                })}
            </div>

            <div id="game-panel" role="tabpanel" aria-labelledby={`game-tab-${g.id}`} key={g.id}
                 className="cd-in mt-8 grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
                <div className="cd-ipad">
                    <img src={shotUrl(g.id)} alt={`${g.name} on iPad, in the middle of a game`} width={1600} height={1200} loading="lazy" className="aspect-[4/3] w-full rounded-[1.1rem] object-cover" />
                </div>
                <div>
                    <h3 className="cd-display text-4xl text-cd-ivory sm:text-5xl">{g.name}</h3>
                    <p className="cd-display mt-2 text-lg italic" style={{ color: g.color }}>{g.tagline}</p>
                    <p className="mt-5 text-lg leading-relaxed text-cd-ivory/80">{g.text}</p>
                    <ul className="mt-5 space-y-2 text-cd-ivory/85">
                        {g.rules.map(r => (
                            <li key={r} className="flex gap-3"><span aria-hidden="true" style={{ color: g.color }}>♦</span>{r}</li>
                        ))}
                    </ul>
                    <dl className="mt-6 divide-y divide-cd-gold/15 border-y border-cd-gold/15">
                        {g.levels.map(l => (
                            <div key={l.name} className="flex gap-4 py-2.5">
                                <dt className="w-20 shrink-0 font-semibold text-cd-gold">{l.name}</dt>
                                <dd className="text-cd-ivory/75">{l.text}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-4 text-sm text-cd-mist">
                        {g.note}. {g.free ? 'Free to play.' : 'Your first deal is free.'}
                    </p>
                </div>
            </div>
        </div>
    )
}
