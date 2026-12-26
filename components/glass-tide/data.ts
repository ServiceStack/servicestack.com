// Glass Tide facts and copy. Keep in step with the game repo's Tidelight/Core/Access.swift (what's free),
// Tidelight/Core/Biome.swift (the seas) and Tidelight/UI/Store.swift (help on each difficulty).

export const ASSETS = '/img/glass-tide'
export const CONTACT = 'team@servicestack.net'

// The same trailer on YouTube, linked under our own copy (public/img/glass-tide/trailer.mp4)
export const trailerId = 'hgBk3Vhx8Jo'

export type Sea = { id: string, name: string, levels: string, music: string, text: string, free: boolean }

// The five seas, in the game's order. After level 50 they come round again.
export const seas: Sea[] = [
    { id: 'coral', name: 'Coral Lagoon', levels: 'Levels 1 to 10', music: 'Glass tones', free: true,
      text: 'A warm sunrise and gentle boards. Meet jewels, algae and coral one at a time.' },
    { id: 'kelp', name: 'Kelp Hollow', levels: 'Levels 11 to 20', music: 'Kalimba', free: true,
      text: 'Green light and stranger shapes. Here the prizes start to arrive together.' },
    { id: 'glacier', name: 'Glacier Sound', levels: 'Levels 21 to 30', music: 'Celesta', free: false,
      text: 'Ice blocks its square until you clear glass beside it. Some of it has a jewel inside.' },
    { id: 'ember', name: 'Ember Isles', levels: 'Levels 31 to 40', music: 'Harp', free: false,
      text: 'Hot coals under a low red sun. Clear each one before its count runs out, or it hardens into rock.' },
    { id: 'pearl', name: 'Moonpearl Deep', levels: 'Levels 41 to 50', music: 'Singing bowls', free: false,
      text: 'Still water under a full moon. Clear beside the pearls to roll them home to the shore.' },
]

export const prizes = [
    { id: 'jewel', name: 'Jewels', text: 'Clear the block that holds one, and it’s yours.' },
    { id: 'algae', name: 'Algae', text: 'Fill the whole row, column or pool to lift it.' },
    { id: 'coral', name: 'Coral', text: 'Takes two clears: one to crack it, one to break it.' },
    { id: 'ice', name: 'Ice', text: 'Thaws when you clear glass beside it.' },
    { id: 'ember', name: 'Hot coals', text: 'Count down with every piece you place, then harden into rock.' },
    { id: 'pearl', name: 'Pearls', text: 'Roll one square down each time you clear beside them.' },
]

export const difficulties = [
    { name: 'Calm', text: 'Small pieces and plenty of second chances.', help: '5 undos, 5 hints' },
    { name: 'Breeze', text: 'Trickier pieces and fewer undos.', help: '3 undos, 3 hints' },
    { name: 'Storm', text: 'Big shapes, crowded water and almost no help.', help: '1 undo, 1 hint' },
]

export type Shot = { id: string, title: string, caption: string }

// Landscape 4:3 captures from the game (game repo README: -size 1180x853 -snap)
export const shots: Shot[] = [
    { id: 'glacier', title: 'Glacier Sound', caption: 'Ice, some with a jewel inside, under the northern lights.' },
    { id: 'coral', title: 'Coral Lagoon', caption: 'One jewel and one piece of coral left to clear.' },
    { id: 'kelp', title: 'Kelp Hollow', caption: 'A column goes, and the last algae is within reach.' },
    { id: 'ember', title: 'Ember Isles', caption: 'Two coals are nearly out of time, with six and five pieces to go.' },
    { id: 'pearl', title: 'Moonpearl Deep', caption: 'Two pearls on their way down to the glowing squares.' },
    { id: 'daily', title: 'Daily tide', caption: 'A new level each day, and a calendar to catch up on the ones you missed.' },
    { id: 'chart', title: 'The sea chart', caption: 'Ten levels to a sea, with up to three stars for each.' },
    { id: 'endless', title: 'Endless', caption: 'A long streak sends light right across the board.' },
    { id: 'win', title: 'Perfect tide', caption: 'Fewer pieces earn more stars.' },
]

export const shotUrl = (id: string, small = false) => `${ASSETS}/shots/${id}${small ? '-sm' : ''}.webp`
export const seaUrl = (id: string) => `${ASSETS}/seas/${id}.webp`
export const tileUrl = (id: string) => `${ASSETS}/tiles/${id}.webp`
