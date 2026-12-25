// Carte Diem facts and copy. Keep in step with the game repo's README.md, App/RulesView.swift (rules),
// CardEngine/Difficulty.swift (levels) and CardEngine/Deals (counts of winnable deals).

export const ASSETS = '/img/carte-diem'
export const CONTACT = 'team@servicestack.net'
/** The trailer's YouTube video ID */
export const trailerId = 'Gym38tAshBY'

export type CardGame = {
    id: string
    name: string
    /** The colour of the game's table, brightened for text on dark */
    color: string
    free: boolean
    tagline: string
    text: string
    rules: string[]
    levels: { name: string, text: string }[]
    note: string
}

export const cardGames: CardGame[] = [
    {
        id: 'solitaire', name: 'Solitaire', color: '#5fd39a', free: true,
        tagline: 'The classic everyone knows',
        text: 'Klondike as it should be: build down in alternating colours, turn the stock as often as you like, and send all four suits home from Ace to King.',
        rules: ['Build columns down in alternating colours', 'Only a King can fill an empty column', 'Build each suit from Ace to King to win'],
        levels: [
            { name: 'Easy', text: 'Draw 1, very forgiving deals' },
            { name: 'Medium', text: 'Draw 3, friendly deals' },
            { name: 'Hard', text: 'Draw 3, tough but winnable' },
            { name: 'Expert', text: 'Draw 3, any deal, some can\'t be won' },
        ],
        note: '720 winnable deals across Easy, Medium and Hard',
    },
    {
        id: 'freecell', name: 'FreeCell', color: '#7fb0ff', free: true,
        tagline: 'Nothing hidden, all skill',
        text: 'Every card is face up from the start. Park cards in four free cells, plan a few moves ahead, and untangle the whole deck.',
        rules: ['Build columns down in alternating colours', 'Four free cells hold one card each', 'More empty space lets you move more cards at once'],
        levels: [
            { name: 'Easy', text: 'Room for plenty of mistakes' },
            { name: 'Medium', text: 'Needs a little planning' },
            { name: 'Hard', text: 'Every free cell counts' },
            { name: 'Master', text: 'Only three free cells' },
        ],
        note: 'Deals are numbered to match Microsoft FreeCell',
    },
    {
        id: 'spider', name: 'Spider', color: '#c79bff', free: true,
        tagline: 'Eight runs, two decks',
        text: 'Build down across ten columns and gather each suit from King to Ace. Finish a run and it sweeps off the table.',
        rules: ['Build down in any suit', 'Only cards of one suit move together', 'Finish eight runs from King to Ace'],
        levels: [
            { name: 'Easy', text: 'One suit' },
            { name: 'Medium', text: 'Two suits' },
            { name: 'Hard', text: 'Four suits, the full challenge' },
            { name: 'Master', text: 'Four suits, and no undo' },
        ],
        note: '600 deals, each one won by our solver',
    },
    {
        id: 'hearts', name: 'Hearts', color: '#ff8a8a', free: true,
        tagline: 'Dodge the queen of spades',
        text: 'Pass three cards, duck the hearts, and keep well away from the queen of spades. Or take every point and shoot the moon.',
        rules: ['Each heart costs a point, the queen of spades 13', 'Follow suit if you can', 'Lowest score wins when anyone reaches 100'],
        levels: [
            { name: 'Easy', text: 'Relaxed opponents' },
            { name: 'Medium', text: 'Careful opponents' },
            { name: 'Hard', text: 'Sharp opponents who plan ahead' },
            { name: 'Tournament', text: 'Beat three tougher and tougher tables in a row' },
        ],
        note: 'Three computer players who never peek at your cards',
    },
    {
        id: 'tripeaks', name: 'TriPeaks', color: '#5fd6dd', free: false,
        tagline: 'Quick hands, long streaks',
        text: 'Clear three peaks by playing cards one higher or lower than the last. Every card in a streak is worth more than the one before it.',
        rules: ['Play a card one higher or one lower', 'Suits don\'t matter, and Aces go both ways', 'You go through the stock once'],
        levels: [
            { name: 'Easy', text: 'Generous deals with long streaks' },
            { name: 'Medium', text: 'Choose your streaks with care' },
            { name: 'Hard', text: 'Tough but winnable' },
            { name: 'Expert', text: 'Any deal, some can\'t be won' },
        ],
        note: '720 winnable deals across Easy, Medium and Hard',
    },
    {
        id: 'pyramid', name: 'Pyramid', color: '#ecb765', free: false,
        tagline: 'Find the pairs that make 13',
        text: 'Take the pyramid apart two cards at a time. It takes a minute to learn, and the best pair isn\'t always the first one you see.',
        rules: ['Remove two cards that add up to 13', 'Kings are 13 and go by themselves', 'Turn the stock over twice'],
        levels: [
            { name: 'Easy', text: 'Friendly deals with pairs to spare' },
            { name: 'Medium', text: 'Think before you pair' },
            { name: 'Hard', text: 'Tough but winnable' },
            { name: 'Expert', text: 'Any deal, some can\'t be won' },
        ],
        note: '720 winnable deals across Easy, Medium and Hard',
    },
    {
        id: 'spades', name: 'Spades', color: '#b9c6dc', free: false,
        tagline: 'Bid together, win together',
        text: 'You and your partner Bianca bid on how many tricks you\'ll take, then set out to make it. Spades beat everything.',
        rules: ['Your team needs the total of both bids', 'The highest spade always wins the trick', 'First team to 500 points wins'],
        levels: [
            { name: 'Easy', text: 'Relaxed opponents, and a good partner' },
            { name: 'Medium', text: 'Careful opponents' },
            { name: 'Hard', text: 'Sharp opponents who plan ahead' },
            { name: 'Tournament', text: 'Beat three tougher and tougher tables in a row' },
        ],
        note: 'A computer partner who bids and plays for the team',
    },
    {
        id: 'gin-rummy', name: 'Gin Rummy', color: '#f0a274', free: false,
        tagline: 'A duel for two',
        text: 'Collect sets and runs, watch what Bianca picks up, and choose your moment to knock. Your sets and runs stand up from your hand by themselves.',
        rules: ['Draw a card, then discard one', 'Knock with 10 points of deadwood or less', 'First to 100 points wins'],
        levels: [
            { name: 'Easy', text: 'A relaxed opponent' },
            { name: 'Medium', text: 'A careful opponent' },
            { name: 'Hard', text: 'A sharp opponent who watches what you take' },
            { name: 'Tournament', text: 'Beat three tougher and tougher tables in a row' },
        ],
        note: 'Gin, undercuts and laying off are all scored for you',
    },
    {
        id: 'yukon', name: 'Yukon', color: '#8fc3d6', free: false,
        tagline: 'Solitaire with the rules let loose',
        text: 'Every card is on the table from the start, and any face-up card can move with everything on top of it. Dig for the hidden ones before you run out of road.',
        rules: ['Build columns down in alternating colours', 'Move any face-up card, in order or not', 'Only a King can fill an empty column'],
        levels: [
            { name: 'Easy', text: 'Deals that open up quickly' },
            { name: 'Medium', text: 'Look before you dig' },
            { name: 'Hard', text: 'Tough but winnable' },
        ],
        note: '720 deals, all of them winnable',
    },
    {
        id: 'golf', name: 'Golf', color: '#a9d65c', free: false,
        tagline: 'One more card, one more streak',
        text: 'Clear seven columns by playing cards one higher or lower than the last. Kings only go with Queens, so choose your moment.',
        rules: ['Play a card one higher or one lower', 'Suits don\'t matter', 'You go through the stock once'],
        levels: [
            { name: 'Easy', text: 'Generous deals with long streaks' },
            { name: 'Medium', text: 'Choose your streaks with care' },
            { name: 'Hard', text: 'Tough but winnable' },
            { name: 'Expert', text: 'Any deal, some can\'t be won' },
        ],
        note: '720 winnable deals across Easy, Medium and Hard',
    },
    {
        id: 'cribbage', name: 'Cribbage', color: '#dfa77c', free: false,
        tagline: 'Fifteen two, and a pair is four',
        text: 'Lay two cards away in the crib, play up to 31, then watch your hand being counted and your pegs race around the board.',
        rules: ['Score for fifteens, pairs, runs and 31', 'The crib is an extra hand for the dealer', 'First to 121 points wins'],
        levels: [
            { name: 'Easy', text: 'A relaxed opponent' },
            { name: 'Medium', text: 'A careful opponent' },
            { name: 'Hard', text: 'A sharp opponent who counts everything' },
            { name: 'Tournament', text: 'Beat three tougher and tougher tables in a row' },
        ],
        note: 'Every hand is counted for you, point by point',
    },
    {
        id: 'euchre', name: 'Euchre', color: '#e59ad2', free: false,
        tagline: 'Where the jacks rule',
        text: 'Five cards each, a turned-up card and one big question: order it up, or pass? Take three tricks with your partner, or go it alone.',
        rules: ['The jack of trumps is the highest card', 'The side that makes trumps needs three tricks', 'First team to 10 points wins'],
        levels: [
            { name: 'Easy', text: 'Relaxed opponents, and a good partner' },
            { name: 'Medium', text: 'Careful opponents' },
            { name: 'Hard', text: 'Sharp opponents who plan ahead' },
            { name: 'Tournament', text: 'Beat three tougher and tougher tables in a row' },
        ],
        note: 'Bianca plays as your partner',
    },
]

export const stats = [
    { value: '12', label: 'Card games' },
    { value: '4', label: 'Free forever' },
    { value: '5,160', label: 'Winnable deals' },
    { value: '0', label: 'Ads' },
]

export type Shot = { id: string, title: string, caption: string }

// Landscape 4:3 captures from the 13-inch iPad build
export const shots: Shot[] = [
    { id: 'home-1', title: 'Your games', caption: 'Four games fill the screen, and each one opens where you left it.' },
    { id: 'daily', title: 'Daily Deal', caption: 'A golden sun for every day you win.' },
    { id: 'journey', title: 'The Journey', caption: 'A hundred stages from first light to midnight.' },
    { id: 'solitaire', title: 'Solitaire', caption: 'Stock at the top left, foundations at the top right, room to think in between.' },
    { id: 'freecell', title: 'FreeCell', caption: 'Four free cells, four foundations and nothing hidden.' },
    { id: 'spider', title: 'Spider', caption: 'A long run of spades heading for the Ace.' },
    { id: 'hearts', title: 'Hearts', caption: 'Hearts are out. Cards you can\'t play are dimmed.' },
    { id: 'tripeaks', title: 'TriPeaks', caption: 'One peak nearly clear, two to go.' },
    { id: 'pyramid', title: 'Pyramid', caption: 'Pick the pairs that open up the next row.' },
    { id: 'spades', title: 'Spades', caption: 'Everyone\'s tricks and bids are on the table.' },
    { id: 'gin-rummy', title: 'Gin Rummy', caption: 'A set of threes stands up from the hand by itself.' },
    { id: 'yukon', title: 'Yukon', caption: 'Any face-up card can move, with everything on top of it.' },
    { id: 'golf', title: 'Golf', caption: 'Up or down by one, for as long as the streak lasts.' },
    { id: 'cribbage', title: 'Cribbage', caption: 'The count is on the table and the pegs are on the board.' },
    { id: 'euchre', title: 'Euchre', caption: 'The jack of trumps comes down.' },
]

export const shotUrl = (id: string, small = false) => `${ASSETS}/shots/${id}${small ? '-sm' : ''}.webp`
export const artUrl = (id: string) => `${ASSETS}/art/${id}.webp`

export const suits = [
    { id: 'spades', symbol: '♠', red: false },
    { id: 'hearts', symbol: '♥', red: true },
    { id: 'clubs', symbol: '♣', red: false },
    { id: 'diamonds', symbol: '♦', red: true },
]
export const courts = ['king', 'queen', 'jack']
