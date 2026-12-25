'use client'

import { useState } from "react"
import { Play } from "lucide-react"
import { ASSETS, trailerId } from "./data"

// Shows our own poster first, so nothing loads from YouTube until someone presses play
export default function Trailer() {
    const [playing, setPlaying] = useState(false)

    return (
        <div className="it-ipad">
            <div className="relative aspect-video overflow-hidden rounded-[1.1rem] bg-black">
                {playing
                    ? <iframe className="absolute inset-0 h-full w-full" title="Intarsio trailer"
                              src={`https://www.youtube-nocookie.com/embed/${trailerId}?autoplay=1&rel=0&playsinline=1`}
                              allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen
                              referrerPolicy="strict-origin-when-cross-origin" />
                    : <button type="button" onClick={() => setPlaying(true)} aria-label="Play the Intarsio trailer"
                              className="group absolute inset-0 h-full w-full">
                        <img src={`${ASSETS}/video-poster.webp`} alt="" loading="lazy" width={1920} height={1080} className="h-full w-full object-cover" />
                        <span className="absolute inset-x-0 bottom-[5%] sm:bottom-[7%] flex justify-center">
                            <span className="it-btn inline-flex origin-bottom scale-[.68] items-center gap-3 sm:scale-100 group-hover:brightness-110"><Play className="h-5 w-5 fill-current" /> Watch the trailer</span>
                        </span>
                    </button>}
            </div>
        </div>
    )
}
