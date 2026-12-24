// Intarsio facts and copy. Keep in step with the game repo's Intarsio/Resources/levels.json (works),
// Intarsio/Model/Effort.swift (effort levels) and store/listing.md (price and what's free).

export const ASSETS = '/img/intarsio'
export const CONTACT = 'team@servicestack.net'

export type Work = {
    id: string
    italian: string
    title: string
    by: string
    fact: string
    /** One of the first six works */
    free: boolean
    /** Portraits whose museums license their photographs are named here but not pictured */
    pictured: boolean
}
export type Room = { id: string, italian: string, english: string, text: string, works: Work[] }

const work = (id: string, italian: string, title: string, by: string, fact: string, free = false, pictured = true): Work =>
    ({ id, italian, title, by, fact, free, pictured })

// The museum's rooms, in the game's order
export const rooms: Room[] = [
    {
        id: 'buildings', italian: 'Edifici', english: 'Buildings',
        text: 'Fill the outline with maple, walnut, cherry and olive, and see the landmark appear in inlaid wood.',
        works: [
            work('pisa', 'Torre di Pisa', 'Leaning Tower of Pisa', 'Begun 1173', 'It started leaning during construction because of the soft ground.', true),
            work('colosseo', 'Colosseo', 'The Colosseum', 'Opened AD 80', 'Begun under the emperor Vespasian and opened under his son Titus.', true),
            work('duomo', 'Cupola del Duomo', 'Florence’s Duomo', 'Filippo Brunelleschi, 1420–36', 'The dome was built without a supporting framework rising from the ground.'),
        ],
    },
    {
        id: 'sculptures', italian: 'Sculture', english: 'Sculptures',
        text: 'Statues with curious outlines, which make for some of the trickiest corners to fill.',
        works: [
            work('david', 'David', 'David', 'Michelangelo, 1501–04', 'Carved from a block of marble that earlier sculptors had abandoned.', true),
            work('lupa', 'Lupa Capitolina', 'The Capitoline Wolf', 'Age debated', 'The twins Romulus and Remus were added in the Renaissance.'),
            work('giorgio', 'San Giorgio', 'Saint George', 'Donatello, c. 1415–17', 'It was commissioned by the guild of armourers.'),
        ],
    },
    {
        id: 'paintings', italian: 'Dipinti', english: 'Paintings',
        text: 'Here each block carries a piece of the painting, so the picture grows as you play.',
        works: [
            work('venere', 'La nascita di Venere', 'The Birth of Venus', 'Sandro Botticelli, c. 1485', 'It was painted on canvas when wooden panels were still common.', true),
            work('atene', 'La scuola di Atene', 'The School of Athens', 'Raphael, 1509–11', 'Plato, at the centre, is often said to have Leonardo’s face.'),
            work('gioconda', 'La Gioconda', 'Mona Lisa', 'Leonardo da Vinci, begun c. 1503', 'Stolen in 1911 by an Italian, it was recovered in Florence in 1913.'),
        ],
    },
    {
        id: 'people', italian: 'Personaggi', english: 'People',
        text: 'Three great Italians, in portraits from their own time or soon after.',
        works: [
            work('dante', 'Dante Alighieri', 'Dante Alighieri', 'Sandro Botticelli, c. 1495', 'Exiled from Florence in 1302, Dante never returned.', true),
            work('leonardo', 'Leonardo da Vinci', 'Leonardo da Vinci', 'Attributed to Francesco Melzi, c. 1515–18', 'Leonardo wrote many of his notes in mirror writing.', true, false),
            work('galileo', 'Galileo Galilei', 'Galileo Galilei', 'Justus Sustermans, c. 1639', 'In 1610 he found four moons circling Jupiter.', false, false),
        ],
    },
]

export const stats = [
    { value: '12', label: 'Italian works' },
    { value: '6', label: 'Free to play' },
    { value: '4', label: 'Levels of effort' },
    { value: '0', label: 'Ads' },
]

export const efforts = [
    { name: 'Dolce', english: 'Relaxed', text: 'For a quiet evening' },
    { name: 'Moderato', english: 'Balanced', text: 'Where everyone begins' },
    { name: 'Vivace', english: 'Challenging', text: 'Smaller blocks, more of them' },
    { name: 'Virtuoso', english: 'Expert', text: 'Beware: some blocks don’t belong' },
]

export type Shot = { id: string, title: string, caption: string }

// Landscape 4:3 captures from the 13-inch iPad build
export const shots: Shot[] = [
    { id: 'home', title: 'Your study', caption: 'Three works hang on the wall, with their finished frames in gold.' },
    { id: 'blocks', title: 'Torre di Pisa', caption: 'The first block is down. A faint drawing shows what you’re making.' },
    { id: 'reveal', title: 'The reveal', caption: 'The last block settles, and the tower appears in inlaid wood.' },
    { id: 'athens', title: 'La scuola di Atene', caption: 'Each block carries a piece of Raphael’s painting.' },
    { id: 'museum', title: 'My Museum', caption: 'Finish a whole room and its candles are lit in your honour.' },
    { id: 'buildings', title: 'Edifici', caption: 'Pisa, Rome and Florence, side by side.' },
    { id: 'classic', title: 'Classic', caption: 'The familiar 9 × 9 block puzzle, in maple, olive and cherry.' },
]

export const shotUrl = (id: string, small = false) => `${ASSETS}/shots/${id}${small ? '-sm' : ''}.webp`
export const workUrl = (id: string) => `${ASSETS}/works/${id}.webp`
