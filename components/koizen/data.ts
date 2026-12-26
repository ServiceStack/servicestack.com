// Koizen facts and copy. Keep in step with the game repo: Packages/KoizenCore/Sources/KoizenCore/Place.swift (what's free),
// Medal.swift (badges) and store/listing.md.

export const ASSETS = '/img/koizen'
export const CONTACT = 'team@servicestack.net'

export type Place = { id: string, name: string, line: string, text: string, touch: string, free: string }

export const places: Place[] = [
    { id: 'pond', name: 'Koi Pond', line: 'Stones and running water', free: 'First 30 levels free',
      text: 'Lay carved stones across a living pond. When the stream reaches every lotus, the flowers open and the koi swim along it.',
      touch: 'Trail a finger through the water and it ripples.' },
    { id: 'sand', name: 'Sand Garden', line: 'Trays of raked sand', free: 'First 10 levels free',
      text: 'Fit wooden trays together and coloured sand pours along the grooves until the moss flowers bloom.',
      touch: 'Rake your own lines around the puzzle, or move the stones.' },
    { id: 'window', name: 'Rainy Window', line: 'Rain, glass and lanterns', free: 'First 10 levels free',
      text: 'Join panes of glass so the rain can run down them and light the paper lanterns outside.',
      touch: 'Draw in the mist, and guide the drops down the glass.' },
]

export type Shot = { id: string, title: string, caption: string }

// Landscape 4:3 captures from a real iPad (game repo: tools/film.sh)
export const shots: Shot[] = [
    { id: 'pond', title: 'The Koi Pond', caption: 'Both streams have arrived, and the garden wakes.' },
    { id: 'sand', title: 'The Sand Garden', caption: 'Coloured sand runs along the raked grooves.' },
    { id: 'window', title: 'The Rainy Window', caption: 'Rain finds its way to the lanterns.' },
    { id: 'title', title: 'Three places', caption: 'Each one carries on where you left it.' },
    { id: 'fireflies', title: 'Fireflies', caption: 'A summer night on the pond, from the full game.' },
    { id: 'snow', title: 'First Snow', caption: 'Winter comes to the pond, from the full game.' },
    { id: 'koi', title: 'My Koi', caption: 'Finish a chapter and a koi comes to live with you.' },
    { id: 'badges', title: 'Badges', caption: 'Twenty to earn, and none of them against the clock.' },
    { id: 'evening', title: 'Evening', caption: 'Bedtime mode, Evening Sit and Drift Off.' },
]

export const shotUrl = (id: string, small = false) => `${ASSETS}/shots/${id}${small ? '-sm' : ''}.webp`
