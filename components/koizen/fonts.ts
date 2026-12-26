import { Figtree, Newsreader } from 'next/font/google'

// The game is set in Apple's New York; Newsreader is its nearest relative on the web
const display = Newsreader({ subsets: ['latin'], weight: ['500', '600'], style: ['normal', 'italic'], variable: '--font-kz-newsreader', display: 'swap' })
const body = Figtree({ subsets: ['latin'], variable: '--font-kz-figtree', display: 'swap' })

/** Font variables for the .kz-page root of every Koizen page */
export const fontVariables = `${display.variable} ${body.variable}`
