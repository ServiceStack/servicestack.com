'use client'

import { useState } from "react"
import { Play } from "lucide-react"
import { ASSETS, trailerId } from "./data"

// Shows our own poster first, so nothing loads from YouTube until someone presses play
export default function Trailer() {
    const [playing, setPlaying] = useState(false)

    return (
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_40px_90px_-30px_#000] ring-1 ring-white/20 sm:rounded-3xl">
            {playing
                ? <iframe className="absolute inset-0 h-full w-full" title="Glass Tide trailer"
                          src={`https://www.youtube-nocookie.com/embed/${trailerId}?autoplay=1&rel=0&playsinline=1`}
                          allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen
                          referrerPolicy="strict-origin-when-cross-origin" />
                : <button type="button" onClick={() => setPlaying(true)} aria-label="Play the Glass Tide trailer"
                          className="group absolute inset-0 h-full w-full">
                    <img src={`${ASSETS}/video-poster.webp`} alt="" loading="lazy" width={1920} height={1080} className="h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-[5%] flex justify-center">
                        {/* Only the play symbol fits under the game's name on a phone */}
                        <span className="tl-btn max-sm:!p-2.5 group-hover:brightness-110"><Play className="h-5 w-5 fill-current" /> <span className="max-sm:hidden">Watch the trailer</span></span>
                    </span>
                </button>}
        </div>
    )
}
