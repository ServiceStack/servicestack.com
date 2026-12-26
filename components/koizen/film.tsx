'use client'

import { useRef, useState } from "react"
import { Play } from "lucide-react"
import { ASSETS } from "./data"

// Hosted here, and nothing is fetched until someone presses play
export default function Film() {
    const video = useRef<HTMLVideoElement>(null)
    const [playing, setPlaying] = useState(false)

    return (
        <div className="kz-ipad">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[1.1rem] bg-black">
                <video ref={video} src={`${ASSETS}/film.mp4`} poster={shotPoster} preload="none" playsInline controls={playing} width={1200} height={900}
                       className="absolute inset-0 h-full w-full object-cover" aria-label="Koizen being played on an iPad" />
                {!playing && (
                    <button type="button" aria-label="Play the Koizen film" onClick={() => { setPlaying(true); video.current?.play() }}
                            className="group absolute inset-0 flex h-full w-full items-center justify-center bg-black/20">
                        <span className="kz-btn group-hover:brightness-105"><Play className="h-5 w-5 fill-current" /> Watch it being played</span>
                    </button>
                )}
            </div>
        </div>
    )
}
const shotPoster = `${ASSETS}/film-poster.webp`
