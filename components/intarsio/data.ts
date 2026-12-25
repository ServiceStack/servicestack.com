// Intarsio facts and copy. Keep in step with the game repo's Intarsio/Resources/levels.json (works),
// Intarsio/Model/Effort.swift (effort levels) and store/listing.md (price and what's free).

export const ASSETS = '/img/intarsio'
export const CONTACT = 'team@servicestack.net'
/** The trailer's YouTube video ID. The section stays hidden while this is empty. */
export const trailerId: string = 'mkMptc8Yaeg'

export type Work = {
    id: string
    italian: string
    title: string
    by: string
    fact: string
    /** One of the first six works */
    free: boolean
}
export type Room = { id: string, italian: string, english: string, text: string, works: Work[] }

const work = (id: string, italian: string, title: string, by: string, fact: string, free = false): Work =>
    ({ id, italian, title, by, fact, free })

// The museum's rooms, in the game's order
export const rooms: Room[] = [
    {
        id: 'buildings', italian: 'Edifici', english: 'Buildings',
        text: 'Fill the outline with maple, walnut, cherry and olive, and see the landmark appear in inlaid wood.',
        works: [
            work('pisa', 'Torre di Pisa', 'Leaning Tower of Pisa', 'Begun 1173', 'It started leaning during construction because of the soft ground.', true),
            work('colosseo', 'Colosseo', 'The Colosseum', 'Opened AD 80', 'Begun under the emperor Vespasian and opened under his son Titus.', true),
            work('duomo', 'Cupola del Duomo', 'Florence’s Duomo', 'Filippo Brunelleschi, 1420–36', 'The dome was built without a supporting framework rising from the ground.'),
            work('pantheon', 'Pantheon', 'The Pantheon', 'Built c. AD 126', 'Its dome is still the largest in the world made of unreinforced concrete.'),
            work('rialto', 'Ponte di Rialto', 'The Rialto Bridge', 'Antonio da Ponte, 1588–91', 'Until 1854 it was the only bridge across the Grand Canal.'),
            work('trevi', 'Fontana di Trevi', 'The Trevi Fountain', 'Nicola Salvi, 1732–62', 'The coins thrown into its water are collected for charity.'),
        ],
    },
    {
        id: 'sculptures', italian: 'Sculture', english: 'Sculptures',
        text: 'Statues with curious outlines, which make for some of the trickiest corners to fill.',
        works: [
            work('david', 'David', 'David', 'Michelangelo, 1501–04', 'Carved from a block of marble that earlier sculptors had abandoned.', true),
            work('lupa', 'Lupa Capitolina', 'The Capitoline Wolf', 'Age debated', 'The twins Romulus and Remus were added in the Renaissance.'),
            work('giorgio', 'San Giorgio', 'Saint George', 'Donatello, c. 1415–17', 'It was commissioned by the guild of armourers.'),
            work('leone', 'Leone di San Marco', 'The Lion of Saint Mark', 'Age debated', 'The French took it to Paris in Napoleon’s time. It came home after his defeat.'),
            work('aurelio', 'Marco Aurelio', 'Marcus Aurelius', 'c. AD 175', 'It probably escaped being melted down because people took the rider for Constantine.'),
            work('pieta', 'La Pietà', 'The Pietà', 'Michelangelo, 1498–99', 'It is the only work Michelangelo ever signed.'),
        ],
    },
    {
        id: 'paintings', italian: 'Dipinti', english: 'Paintings',
        text: 'Here each block carries a piece of the painting, so the picture grows as you play.',
        works: [
            work('sanmarco', 'Piazza San Marco', 'Saint Mark’s Square', 'Canaletto, late 1720s', 'Canaletto gave the bell tower fewer windows than it has, and made the flagstaffs taller.', true),
            work('atene', 'La scuola di Atene', 'The School of Athens', 'Raphael, 1509–11', 'Plato, at the centre, is often said to have Leonardo’s face.'),
            work('gioconda', 'La Gioconda', 'Mona Lisa', 'Leonardo da Vinci, begun c. 1503', 'Stolen in 1911 by an Italian, it was recovered in Florence in 1913.'),
            work('salute', 'Santa Maria della Salute', 'Santa Maria della Salute', 'After Francesco Guardi, c. 1770', 'Venice built the church to mark the end of a terrible plague.'),
            work('liuto', 'Suonatrice di liuto', 'The Lute Player', 'After Orazio Gentileschi, c. 1612–20', 'Orazio taught his daughter Artemisia, who became a celebrated painter herself.'),
            work('stagioni', 'Quattro stagioni in una testa', 'Four Seasons in One Head', 'After Giuseppe Arcimboldo, c. 1590', 'The face is an old tree trunk, dressed with flowers, fruit and grain.'),
        ],
    },
    {
        id: 'people', italian: 'Personaggi', english: 'People',
        text: 'Poets, painters, scientists and a red-haired priest, brought to life in paint and inlaid wood.',
        works: [
            work('dante', 'Dante Alighieri', 'Dante Alighieri', 'Sandro Botticelli, c. 1495', 'Exiled from Florence in 1302, Dante never returned.', true),
            work('leonardo', 'Leonardo da Vinci', 'Leonardo da Vinci', 'Artist and inventor, 1452–1519', 'Leonardo wrote many of his notes in mirror writing.', true),
            work('galileo', 'Galileo Galilei', 'Galileo Galilei', 'Astronomer, 1564–1642', 'In 1610 he found four moons circling Jupiter.'),
            work('ginevra', 'Ginevra de’ Benci', 'Ginevra de’ Benci', 'After Leonardo da Vinci, c. 1474–78', 'The juniper behind her is a play on her name: ginepro in Italian.'),
            work('vivaldi', 'Antonio Vivaldi', 'Antonio Vivaldi', 'Composer, 1678–1741', 'He was a priest, nicknamed il Prete Rosso for his red hair.'),
            work('giuliano', 'Giuliano de’ Medici', 'Giuliano de’ Medici', 'After Sandro Botticelli, c. 1478–80', 'He was killed in Florence’s cathedral in 1478, in the Pazzi conspiracy.'),
        ],
    },
]

export const stats = [
    { value: '24', label: 'Italian works' },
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
    { id: 'evening', title: 'Your study', caption: 'Three works hang on the wall, with their finished frames in gold.' },
    { id: 'trevi', title: 'Fontana di Trevi', caption: 'A faint drawing shows what you’re making.' },
    { id: 'vivaldi', title: 'Antonio Vivaldi', caption: 'Each block carries a piece of the picture.' },
    { id: 'stagioni', title: 'Quattro stagioni', caption: 'The last block settles, and the work comes alive.' },
    { id: 'museum-new', title: 'My Museum', caption: 'Every room has two walls. Finish them both and the candles are lit in your honour.' },
    { id: 'classic', title: 'Classic', caption: 'The familiar 9 × 9 block puzzle, in maple, olive and cherry.' },
]

export const shotUrl = (id: string, small = false) => `${ASSETS}/shots/${id}${small ? '-sm' : ''}.webp`
export const workUrl = (id: string) => `${ASSETS}/works/${id}.webp`
