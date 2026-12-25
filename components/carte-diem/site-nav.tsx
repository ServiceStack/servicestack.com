'use client'

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { ASSETS } from "./data"

const links = [
    { href: '#trailer', name: 'Trailer' },
    { href: '#games', name: 'Games' },
    { href: '#play', name: 'How it plays' },
    { href: '#cards', name: 'The cards' },
    { href: '#gallery', name: 'Gallery' },
    { href: '#pricing', name: 'Pricing' },
    { href: '/games/support?game=carte-diem', name: 'Support' },
]

export default function SiteNav() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled || open
            ? 'bg-cd-ink/85 backdrop-blur-xl shadow-[0_1px_0_#d9b36533,0_20px_40px_-20px_#000]'
            : ''}`}
            style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <a href="#top" className="group flex items-center gap-3" aria-label="Carte Diem, back to top">
                    <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-9 w-9 rounded-[22%] transition-transform group-hover:scale-105" />
                    <span className="flex flex-col leading-none">
                        <span className="cd-display text-lg text-cd-ivory">Carte Diem</span>
                        <span className="mt-1 text-xs text-cd-mist">by ServiceStack</span>
                    </span>
                </a>

                <nav className="hidden items-center gap-1 lg:flex" aria-label="Sections">
                    {links.map(l => (
                        <a key={l.href} href={l.href} className="px-3.5 py-2 text-[0.95rem] font-medium text-cd-ivory/75 transition-colors hover:text-cd-gold">
                            {l.name}
                        </a>
                    ))}
                </nav>

                <button type="button" onClick={() => setOpen(!open)}
                        className="rounded-md p-2 text-cd-ivory hover:bg-white/10 lg:hidden"
                        aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
                    {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {open && (
                <nav className="border-t border-cd-gold/20 px-4 pb-6 pt-2 lg:hidden" aria-label="Sections">
                    {links.map(l => (
                        <a key={l.href} href={l.href} onClick={() => setOpen(false)}
                           className="block border-b border-white/5 py-3.5 text-lg text-cd-ivory hover:text-cd-gold">
                            {l.name}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    )
}
