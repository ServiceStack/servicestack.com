import { Figtree, Philosopher } from 'next/font/google'

// Philosopher is the game's own lettering; Figtree for body copy
const display = Philosopher({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-tl-philosopher', display: 'swap' })
const body = Figtree({ subsets: ['latin'], variable: '--font-tl-figtree', display: 'swap' })

/** Font variables for the .tl-page root of every Glass Tide page */
export const fontVariables = `${display.variable} ${body.variable}`
