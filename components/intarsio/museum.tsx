'use client'

import { useState } from "react"
import { rooms, workUrl } from "./data"

/** The game's four museum rooms, with their works hung on the study wall */
export default function Museum() {
    const [index, setIndex] = useState(0)
    const room = rooms[index]

    const onKeyDown = (e: React.KeyboardEvent) => {
        const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
        if (!step) return
        e.preventDefault()
        const next = (index + step + rooms.length) % rooms.length
        setIndex(next)
        document.getElementById(`room-tab-${rooms[next].id}`)?.focus()
    }

    return (
        <div className="mt-14">
            <div role="tablist" aria-label="Rooms of the museum" onKeyDown={onKeyDown}
                 className="mx-auto grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4" data-reveal>
                {rooms.map((r, i) => (
                    <button key={r.id} id={`room-tab-${r.id}`} role="tab" type="button"
                            aria-selected={i === index} aria-controls="room-panel" tabIndex={i === index ? 0 : -1}
                            onClick={() => setIndex(i)} className="it-plaque">
                        <span className="block text-xl font-semibold">{r.italian}</span>
                        <span className="block italic opacity-85">{r.english}</span>
                    </button>
                ))}
            </div>

            <div id="room-panel" role="tabpanel" aria-labelledby={`room-tab-${room.id}`} key={room.id} className="it-in mt-10">
                <p className="mx-auto max-w-2xl text-balance text-center text-xl italic text-it-mist">{room.text}</p>
                <ul className="mt-12 grid gap-x-10 gap-y-14 md:grid-cols-3">
                    {room.works.map(w => (
                        <li key={w.id} className="flex flex-col items-center text-center">
                            <div className="flex w-full items-end justify-center md:h-96">
                                {w.pictured
                                    ? <img src={workUrl(w.id)} alt={w.title} className="it-gilt max-h-96 w-auto max-w-full" />
                                    : <div className="it-gilt it-lapis grid aspect-[4/5] h-80 max-w-full place-items-center p-6">
                                        <span className="it-display it-gold text-2xl leading-snug">{w.italian}<span className="mt-3 block font-[family-name:var(--font-it-body)] text-lg italic tracking-normal">Waiting for you in the game</span></span>
                                    </div>}
                            </div>
                            <h3 className="it-display mt-7 text-2xl text-it-ivory">{w.italian}</h3>
                            <p className="mt-1 text-lg italic text-it-mist">{w.title === w.italian ? w.by : `${w.title} · ${w.by}`}</p>
                            <p className="mt-3 max-w-xs text-lg leading-relaxed text-it-ivory/85">{w.fact}</p>
                            <p className={`mt-4 rounded-full px-3.5 py-0.5 ${w.free ? 'bg-it-gold font-semibold text-it-ink' : 'border border-it-gold/40 text-it-gold'}`}>
                                {w.free ? 'Free' : 'In the full game'}
                            </p>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
