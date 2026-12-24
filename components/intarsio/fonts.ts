import { Cinzel, EB_Garamond } from 'next/font/google'

// Cinzel is the game's own title lettering; EB Garamond, a Renaissance book face, stands in for its Palatino
const display = Cinzel({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-it-cinzel', display: 'swap' })
const body = EB_Garamond({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-it-garamond', display: 'swap' })

/** Font variables for the .it-page root of every Intarsio page */
export const fontVariables = `${display.variable} ${body.variable}`
