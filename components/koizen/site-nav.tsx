'use client'

import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { ASSETS } from "./data"

const links = [
    { href: '#film', name: 'Film' },
    { href: '#play', name: 'How it plays' },
    { href: '#places', name: 'Three places' },
    { href: '#gallery', name: 'Gallery' },
    { href: '#evening', name: 'Evenings' },
    { href: '#pricing', name: 'Pricing' },
    { href: '/games/support?game=koizen', name: 'Support' },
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
        <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled || open ? 'bg-kz-ink/85 shadow-[0_1px_0_#ffffff1f] backdrop-blur-xl' : ''}`}
                style={{ paddingTop: 'env(safe-area-inset-top, 0px)' }}>
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <a href="#top" className="flex items-center gap-3" aria-label="Koizen, back to top">
                    <img src={`${ASSETS}/app-icon-180.webp`} alt="" className="h-9 w-9 rounded-[22%]" />
                    <span className="flex flex-col leading-none">
                        <span className="kz-display text-xl">Koizen</span>
                        <span className="mt-0.5 text-xs text-kz-paper/85">by ServiceStack</span>
                    </span>
                </a>

                <nav className="hidden items-center gap-1 lg:flex" aria-label="Sections">
                    {links.map(l => (
                        <a key={l.href} href={l.href} className="rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-kz-paper/90 transition-colors hover:bg-white/10 hover:text-white">{l.name}</a>
                    ))}
                </nav>

                <button type="button" onClick={() => setOpen(!open)} className="rounded-md p-2 hover:bg-white/10 lg:hidden"
                        aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'}>
                    {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </button>
            </div>

            {open && (
                <nav className="border-t border-white/15 px-4 pb-6 pt-2 lg:hidden" aria-label="Sections">
                    {links.map(l => (
                        <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3.5 text-lg hover:text-kz-cream">{l.name}</a>
                    ))}
                </nav>
            )}
        </header>
    )
}
