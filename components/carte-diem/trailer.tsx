'use client'

import { useRef, useState } from "react"
import { Play } from "lucide-react"
import { ASSETS } from "./data"

// Hosted here, and nothing is fetched until someone presses play. Also at https://youtu.be/Gym38tAshBY
export default function Trailer() {
    const video = useRef<HTMLVideoElement>(null)
    const [playing, setPlaying] = useState(false)

    return (
        <div className="cd-frame relative aspect-video overflow-hidden bg-black">
            <video ref={video} src={`${ASSETS}/trailer.mp4`} preload="none" playsInline controls={playing} width={1280} height={720}
                   className="absolute inset-0 h-full w-full" aria-label="Carte Diem trailer" />
            {!playing && (
                <button type="button" onClick={() => { setPlaying(true); video.current?.play() }} aria-label="Play the Carte Diem trailer"
                        className="group absolute inset-0 h-full w-full">
                    <img src={`${ASSETS}/video-poster.webp`} alt="" loading="lazy" width={1920} height={1080} className="h-full w-full object-cover" />
                    <span className="absolute inset-x-0 bottom-[7%] flex justify-center">
                        <span className="cd-btn group-hover:brightness-110"><Play className="h-5 w-5 fill-current" /> Watch the trailer</span>
                    </span>
                </button>
            )}
        </div>
    )
}
