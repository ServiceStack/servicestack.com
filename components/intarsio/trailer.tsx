'use client'

import { useRef, useState } from "react"
import { Play } from "lucide-react"
import { ASSETS } from "./data"

// Hosted here, and nothing is fetched until someone presses play
export default function Trailer() {
    const video = useRef<HTMLVideoElement>(null)
    const [playing, setPlaying] = useState(false)

    return (
        <div className="it-ipad">
            <div className="relative aspect-video overflow-hidden rounded-[1.1rem] bg-black">
                <video ref={video} src={`${ASSETS}/trailer.mp4`} preload="none" playsInline controls={playing} width={1280} height={720}
                       className="absolute inset-0 h-full w-full object-cover" aria-label="Intarsio trailer" />
                {!playing && (
                    <button type="button" aria-label="Play the Intarsio trailer" onClick={() => { setPlaying(true); video.current?.play() }}
                            className="group absolute inset-0 h-full w-full">
                        <img src={`${ASSETS}/video-poster.webp`} alt="" loading="lazy" width={1920} height={1080} className="h-full w-full object-cover" />
                        <span className="absolute inset-x-0 bottom-[5%] sm:bottom-[7%] flex justify-center">
                            <span className="it-btn inline-flex origin-bottom scale-[.68] items-center gap-3 sm:scale-100 group-hover:brightness-110"><Play className="h-5 w-5 fill-current" /> Watch the trailer</span>
                        </span>
                    </button>
                )}
            </div>
        </div>
    )
}
