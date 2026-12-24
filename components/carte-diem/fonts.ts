import { Figtree, Libre_Baskerville } from 'next/font/google'

// Libre Baskerville echoes the Baskerville lettering used in the app; Figtree for body copy
const display = Libre_Baskerville({ subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'], variable: '--font-libre-baskerville', display: 'swap' })
const body = Figtree({ subsets: ['latin'], variable: '--font-figtree', display: 'swap' })

/** Font variables for the .cd-page root of every Carte Diem page */
export const fontVariables = `${display.variable} ${body.variable}`
