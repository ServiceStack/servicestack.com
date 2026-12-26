'use client'

import { useState } from "react"
import { Play } from "lucide-react"
import { ASSETS, trailerId } from "./data"

// Shows the poster first, so the 10 MB video only downloads when someone presses play
export default function Trailer() {
    const [playing, setPlaying] = useState(false)

    return (
        <>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_40px_90px_-30px_#000] ring-1 ring-white/20 sm:rounded-3xl">
                {playing
                    ? <video className="absolute inset-0 h-full w-full" src={`${ASSETS}/trailer.mp4`} poster={`${ASSETS}/video-poster.webp`}
                             aria-label="Glass Tide trailer" width={1280} height={720} autoPlay controls playsInline />
                    : <button type="button" onClick={() => setPlaying(true)} aria-label="Play the Glass Tide trailer"
                              className="group absolute inset-0 h-full w-full">
                        <img src={`${ASSETS}/video-poster.webp`} alt="" loading="lazy" width={1920} height={1080} className="h-full w-full object-cover" />
                        <span className="absolute inset-x-0 bottom-[5%] flex justify-center">
                            {/* Only the play symbol fits under the game's name on a phone */}
                            <span className="tl-btn max-sm:!p-2.5 group-hover:brightness-110"><Play className="h-5 w-5 fill-current" /> <span className="max-sm:hidden">Watch the trailer</span></span>
                        </span>
                    </button>}
            </div>
            <p className="mt-4 text-center text-sm">
                <a href={`https://youtu.be/${trailerId}`} className="underline underline-offset-4 hover:no-underline">Watch on YouTube</a>
            </p>
        </>
    )
}
