import type { GameId } from "./data"

// Common questions per game, ported from servicestack-api's Views/Games/_Faq.*.cshtml

function CortexZeroFaq() {
    return (
        <>
            <details id="cortex-zero-faq-release" className="gs-qa">
                <summary>When can I play Cortex Zero?</summary>
                <div className="gs-answer">
                    <p>Right now, if you&apos;re on a computer: the full game is <a href="/games/cortex-zero#download">free to download</a> for
                        Windows, macOS and Linux for a limited time. It&apos;s coming to iPhone, iPad and Mac on the App Store, and to PC on
                        Steam. Every order works by mouse and keyboard or by touch, so you can play it whichever way suits you.</p>
                    <p>We&apos;d love to hear how it went. Send us a message below.</p>
                </div>
            </details>
            <details id="cortex-zero-faq-controls" className="gs-qa">
                <summary>Where can I find the controls?</summary>
                <div className="gs-answer">
                    <p>Press <strong>F1</strong>, or tap <strong>CONTROLS</strong> in the mission HUD or the pause menu, to open the full
                        in-game manual. The cursor also changes to show what a click will do: move, silent takedown, attack, hack or persuade.</p>
                    <p>Things getting hectic? Press <strong>Space</strong>, or tap the <strong>CHRONO-OVERCLOCK</strong> ring, and Lyra
                        slows the world to 15% while you plan your next move.</p>
                </div>
            </details>
            <details id="cortex-zero-faq-saves" className="gs-qa">
                <summary>Will I lose my progress?</summary>
                <div className="gs-answer">
                    <p>There are three independent campaign save slots. Each save replaces its slot in one step and keeps a backup of the
                        previous save, so an interrupted save never leaves you with a broken campaign.</p>
                    <p>Saves are stored on your device. Deleting a campaign asks you to confirm first, and only empties the slot you chose.</p>
                </div>
            </details>
            <details id="cortex-zero-faq-bug" className="gs-qa">
                <summary>How do I report a bug?</summary>
                <div className="gs-answer">
                    <p>Use the form below and tell us which mission you were on, what your squad was doing and what you expected to happen.
                        A screenshot or screen recording helps a lot. You&apos;ll find the game version in the corner of the main menu.</p>
                    <p>On Mac, Windows or Linux, please attach the log files from the <code>logs</code> folder:</p>
                    <ul>
                        <li><strong>Mac:</strong> <code>~/Library/Application Support/cortex-zero/logs</code></li>
                        <li><strong>Windows:</strong> <code>%APPDATA%\cortex-zero\logs</code></li>
                        <li><strong>Linux:</strong> <code>~/.local/share/cortex-zero/logs</code></li>
                    </ul>
                </div>
            </details>
            <details id="cortex-zero-faq-privacy" className="gs-qa">
                <summary>What data does the game collect?</summary>
                <div className="gs-answer">
                    <p>None. Cortex Zero has no accounts, ads, analytics or online features. It only writes its saves, settings and logs to
                        your own device.</p>
                    <p>If you contact us, we use your email address only to reply to you, and keep your message privately so we can follow
                        up. See our <a href="/games/privacy">Privacy Policy</a>.</p>
                </div>
            </details>
        </>
    )
}

function SpellStoneFaq() {
    return (
        <>
            <details id="spell-stone-faq-restore" className="gs-qa">
                <summary>How do I restore my Full Game unlock?</summary>
                <div className="gs-answer">
                    <p>Open <strong>Settings</strong> (the gear on the title screen or world map), open the <strong>Unlock Full Game</strong> panel
                        and tap <strong>Restore Purchases</strong>. Make sure you&apos;re signed in to the same Apple Account you bought it with.</p>
                    <p>Your unlock belongs to your Apple Account rather than a save slot, so it covers every slot and every iPhone or iPad you
                        sign in to, including a fresh install. It also keeps working offline once it has been verified.</p>
                </div>
            </details>
            <details className="gs-qa">
                <summary>What&apos;s free, and what does the unlock include?</summary>
                <div className="gs-answer">
                    <p>The first four campaign maps are free to play. A single, optional in-app purchase unlocks the full adventure:
                        <strong> 24 maps</strong> and <strong>72 missions</strong> across Campaign, Heroic and Onslaught, with
                        <strong> eight heroes</strong> to earn as you progress.</p>
                    <p>It&apos;s a one-time purchase: no subscription, no loot boxes and no paid currency. Gems are earned only by playing.</p>
                </div>
            </details>
            <details className="gs-qa">
                <summary>I was charged but the game is still locked</summary>
                <div className="gs-answer">
                    <p>Purchases sometimes wait for approval (for example <em>Ask to Buy</em>) or finish after a dropped connection. Reopen the
                        game while online: it checks for completed purchases at startup and unlocks automatically. If it&apos;s still locked,
                        try <strong>Restore Purchases</strong>, then send us a message below.</p>
                    <p>Payments and refunds are handled by Apple. To request a refund, visit <a href="https://reportaproblem.apple.com" rel="noopener">reportaproblem.apple.com</a>.</p>
                </div>
            </details>
            <details id="spell-stone-faq-saves" className="gs-qa">
                <summary>Will I lose my progress?</summary>
                <div className="gs-answer">
                    <p>The game saves after every battle and room visit, and when it&apos;s closed. There are three save slots, and each keeps a
                        backup of its previous save. If a save is ever damaged, the game restores the backup automatically and keeps the
                        damaged file aside.</p>
                    <p>Saves are stored on your device. A refund or a restore never deletes your progress.</p>
                </div>
            </details>
            <details className="gs-qa">
                <summary>The Ash King keeps freezing my towers!</summary>
                <div className="gs-answer">
                    <p>Tap a frozen tower quickly to break the ice. If rapid tapping is uncomfortable, turn on <strong>Hold to defrost</strong> in
                        Settings and simply hold the tower instead. You can also adjust music, sound, screen shake, damage numbers and tower
                        info cards there.</p>
                </div>
            </details>
            <details className="gs-qa">
                <summary>When do Heroic and Onslaught missions open?</summary>
                <div className="gs-answer">
                    <p>Challenge missions open on early maps after you complete campaign map 4, and every map has its own Heroic and Onslaught
                        missions. On iPhone and iPad, challenge missions are part of the Full Game unlock.</p>
                </div>
            </details>
            <details id="spell-stone-faq-bug" className="gs-qa">
                <summary>How do I report a bug?</summary>
                <div className="gs-answer">
                    <p>Use the form below and tell us what you were doing, which map and difficulty you were on, and what you expected to
                        happen. A screenshot or screen recording helps a lot. You&apos;ll find the game version in the bottom corner of the title screen.</p>
                    <p>On Mac, Windows or Linux, please attach the log files from the <code>logs</code> folder:</p>
                    <ul>
                        <li><strong>Mac:</strong> <code>~/Library/Application Support/spell-stone/logs</code></li>
                        <li><strong>Windows:</strong> <code>%APPDATA%\spell-stone\logs</code></li>
                        <li><strong>Linux:</strong> <code>~/.local/share/spell-stone/logs</code></li>
                    </ul>
                </div>
            </details>
            <details id="spell-stone-faq-privacy" className="gs-qa">
                <summary>What data does the game collect?</summary>
                <div className="gs-answer">
                    <p>None. Spell &amp; Stone has no accounts, ads, analytics or online features. It only writes its saves, settings and logs to
                        your own device.</p>
                    <p>If you contact us, we use your email address only to reply to you, and keep your message privately so we can follow
                        up. See our <a href="/games/privacy">Privacy Policy</a>.</p>
                </div>
            </details>
        </>
    )
}

function StormbreakSquadronFaq() {
    return (
        <>
            <details id="stormbreak-squadron-faq-release" className="gs-qa">
                <summary>When can I play Stormbreak Squadron?</summary>
                <div className="gs-answer">
                    <p>Right now, if you&apos;re on a computer: the full game is <a href="/games/stormbreak-squadron#download">free to download</a> for
                        Windows, macOS and Linux for a limited time. It&apos;s coming to iPhone and iPad on the App Store, and to PC on Steam, as
                        a single purchase for the whole 24-stage campaign, with no ads and no in-app purchases.</p>
                </div>
            </details>
            <details id="stormbreak-squadron-faq-controls" className="gs-qa">
                <summary>How do the controls work?</summary>
                <div className="gs-answer">
                    <p>Your left thumb has <strong>FIRE</strong> (hold it down), <strong>ROLL</strong> and <strong>BOMB</strong>. Drag anywhere on
                        the right side of the screen to steer with a floating stick. The pause button sits at the top of the screen.</p>
                    <p>Prefer not to hold FIRE? Turn on <strong>Auto-fire</strong> in Settings, and the fire button becomes a toggle.</p>
                    <p>On a computer, steer with the mouse or WASD and fire with the left mouse button or <strong>Space</strong>. The right mouse
                        button or <strong>Ctrl</strong> rolls, <strong>Q</strong> / <strong>E</strong> dodge-roll sideways and <strong>B</strong> drops
                        a bomb. Controllers work too, and every binding can be changed under Settings → Controls.</p>
                </div>
            </details>
            <details id="stormbreak-squadron-faq-hard" className="gs-qa">
                <summary>It&apos;s too hard. Can I make it easier?</summary>
                <div className="gs-answer">
                    <p>Choose the <strong>Assist</strong> difficulty from the main menu: it adds armour, widens the roll window and slows
                        enemy fire. In Settings you can also slow the game down to 60% speed, turn on high-contrast bullets and always show
                        your hitbox.</p>
                    <p>Remember that every stage starts the cannon at power 1, so grab the green <strong>P</strong> pickups, and save a bomb for
                        the boss. You can practise any boss you&apos;ve reached in <strong>Finale Practice</strong>.</p>
                </div>
            </details>
            <details id="stormbreak-squadron-faq-saves" className="gs-qa">
                <summary>Will I lose my progress?</summary>
                <div className="gs-answer">
                    <p>Your campaign, settings and records are saved on your device. Each save replaces the previous one in a single step and
                        keeps a backup, so an interrupted save never leaves you with a broken campaign. Tap <strong>CONTINUE</strong> on the main
                        menu to pick up where you left off.</p>
                </div>
            </details>
            <details id="stormbreak-squadron-faq-bug" className="gs-qa">
                <summary>How do I report a bug?</summary>
                <div className="gs-answer">
                    <p>Use the form below and tell us which stage you were on, which difficulty you were playing and what you expected to
                        happen. A screenshot or screen recording helps a lot. You&apos;ll find the game version under <strong>Credits &amp; licences</strong> on the main menu.</p>
                    <p>On Mac, Windows or Linux, please attach the log files from the <code>logs</code> folder:</p>
                    <ul>
                        <li><strong>Mac:</strong> <code>~/Library/Application Support/Godot/app_userdata/Stormbreak Squadron/logs</code></li>
                        <li><strong>Windows:</strong> <code>%APPDATA%\Godot\app_userdata\Stormbreak Squadron\logs</code></li>
                        <li><strong>Linux:</strong> <code>~/.local/share/godot/app_userdata/Stormbreak Squadron/logs</code></li>
                    </ul>
                </div>
            </details>
            <details id="stormbreak-squadron-faq-privacy" className="gs-qa">
                <summary>What data does the game collect?</summary>
                <div className="gs-answer">
                    <p>None. Stormbreak Squadron has no accounts, ads, analytics or online features, and plays fully offline. Your progress
                        stays on your device.</p>
                    <p>If you contact us, we use your email address only to reply to you, and keep your message privately so we can follow
                        up. See our <a href="/games/privacy">Privacy Policy</a>.</p>
                </div>
            </details>
        </>
    )
}

function CarteDiemFaq() {
    return (
        <>
            <details id="carte-diem-faq-restore" className="gs-qa">
                <summary>How do I restore my games?</summary>
                <div className="gs-answer">
                    <p>Tap <strong>Restore Purchases</strong> at the bottom left of the screen where you choose a game. Make sure
                        you&apos;re signed in to the App Store with the same Apple Account you bought them with.</p>
                    <p>Purchases belong to your Apple Account, so a game bought on iPad also opens on your Mac, and the other way round.</p>
                </div>
            </details>
            <details id="carte-diem-faq-price" className="gs-qa">
                <summary>What&apos;s free, and what costs money?</summary>
                <div className="gs-answer">
                    <p><strong>Solitaire, FreeCell, Spider and Hearts</strong> are free, with every level. <strong>TriPeaks, Pyramid,
                        Spades and Gin Rummy</strong> each give you a free first deal. After that they cost $1.99 each, or $4.99 for
                        <strong> All Games</strong>, which includes any games we add later. Prices vary by country.</p>
                    <p>These are one-time purchases. There are no subscriptions, coins or ads.</p>
                </div>
            </details>
            <details id="carte-diem-faq-charged" className="gs-qa">
                <summary>I was charged but the game is still locked</summary>
                <div className="gs-answer">
                    <p>Purchases sometimes wait for approval (for example <em>Ask to Buy</em>) or finish after a dropped connection. Reopen
                        the app while online: it checks for completed purchases and unlocks them. If the game is still locked, try
                        <strong> Restore Purchases</strong>, then send us a message below.</p>
                    <p>Payments and refunds are handled by Apple. To request a refund, visit <a href="https://reportaproblem.apple.com" rel="noopener">reportaproblem.apple.com</a>.</p>
                </div>
            </details>
            <details id="carte-diem-faq-hard" className="gs-qa">
                <summary>It&apos;s too hard. Can I make it easier?</summary>
                <div className="gs-answer">
                    <p>Tap the level name, next to <strong>Games</strong> at the bottom left, and choose <strong>Easy</strong>. In the solitaire
                        games this deals a new game, and <strong>Undo</strong> brings your old one back. In Hearts, Spades and Gin Rummy the
                        others play more gently from their next card.</p>
                    <p><strong>Hint</strong> suggests a move in every game, and <strong>How to Play</strong> in the &ldquo;…&rdquo; menu explains the rules.</p>
                </div>
            </details>
            <details id="carte-diem-faq-winnable" className="gs-qa">
                <summary>Can every deal be won?</summary>
                <div className="gs-answer">
                    <p>In FreeCell, Spider, TriPeaks and Pyramid, yes. In Solitaire, every Easy, Medium and Hard deal can be won, but
                        <strong> Expert</strong> deals are completely random, and some can&apos;t be.</p>
                    <p>A winnable deal can still be lost along the way. The game tells you when no moves are left, and you can undo as far
                        back as you like.</p>
                </div>
            </details>
            <details id="carte-diem-faq-saves" className="gs-qa">
                <summary>Will I lose my game if I leave?</summary>
                <div className="gs-answer">
                    <p>No. Every game is saved after each move, so you can switch games or close the app and carry on later. Saved games
                        stay on your device and don&apos;t move between your iPad and your Mac.</p>
                </div>
            </details>
            <details id="carte-diem-faq-bug" className="gs-qa">
                <summary>How do I report a bug?</summary>
                <div className="gs-answer">
                    <p>Use the form below and tell us which game and level you were playing, what you did and what you expected to happen.
                        A screenshot or screen recording helps a lot. In FreeCell, please include the deal number at the bottom of the screen.</p>
                    <p>On Mac, the app version is under <strong>Carte Diem → About Carte Diem</strong>. On iPad, look in <strong>Settings →
                        General → iPad Storage → Carte Diem</strong>.</p>
                </div>
            </details>
            <details id="carte-diem-faq-privacy" className="gs-qa">
                <summary>What data does the app collect?</summary>
                <div className="gs-answer">
                    <p>None. Carte Diem has no accounts, ads, analytics or online features. It only writes its saved games and settings to
                        your own device.</p>
                    <p>If you contact us, we use your email address only to reply to you, and keep your message privately so we can follow
                        up. See the <a href="/games/carte-diem/privacy">Carte Diem Privacy Policy</a>.</p>
                </div>
            </details>
        </>
    )
}

function IntarsioFaq() {
    return (
        <>
            <details id="intarsio-faq-restore" className="gs-qa">
                <summary>How do I restore the full game?</summary>
                <div className="gs-answer">
                    <p>Sign in to the App Store with the Apple Account you bought it with and connect to the internet. The full game normally opens by itself.</p>
                    <p>If it doesn&apos;t, open <strong>My Museum</strong>, tap a work marked &ldquo;In the full game&rdquo;, then tap <strong>Restore purchase</strong>.</p>
                </div>
            </details>
            <details id="intarsio-faq-mac" className="gs-qa">
                <summary>Can I play on both iPad and Mac?</summary>
                <div className="gs-answer">
                    <p>Yes. Buy the full game once and it opens on both, as long as you use the same Apple Account. If it doesn&apos;t open by itself, use <strong>Restore purchase</strong>.</p>
                    <p>Your museum doesn&apos;t move between them: each device keeps its own progress. The Mac version needs macOS 14 or later.</p>
                </div>
            </details>
            <details id="intarsio-faq-price" className="gs-qa">
                <summary>What&apos;s free, and what costs money?</summary>
                <div className="gs-answer">
                    <p>The first six works and all of <strong>Classic</strong> are free, with every level of effort, help and undo. One payment of $3.99 unlocks the other eighteen works, and the evenings after them, when they all return in new pieces. Prices vary by country.</p>
                    <p>There are no subscriptions or ads.</p>
                </div>
            </details>
            <details id="intarsio-faq-family" className="gs-qa">
                <summary>Can my family share it?</summary>
                <div className="gs-answer">
                    <p>Yes. If you use Apple&apos;s Family Sharing and share purchases, your family can open the full game too.</p>
                </div>
            </details>
            <details id="intarsio-faq-charged" className="gs-qa">
                <summary>I was charged but the works are still locked</summary>
                <div className="gs-answer">
                    <p>Purchases sometimes wait for approval (for example <em>Ask to Buy</em>) or finish after a dropped connection. Reopen the game while online: it checks for your purchase and unlocks the works. If they&apos;re still locked, try <strong>Restore purchase</strong>, then send us a message below.</p>
                    <p>Payments and refunds are handled by Apple. To request a refund, visit <a href="https://reportaproblem.apple.com" rel="noopener">reportaproblem.apple.com</a>.</p>
                </div>
            </details>
            <details id="intarsio-faq-play" className="gs-qa">
                <summary>How do I play?</summary>
                <div className="gs-answer">
                    <p>Drag the wooden blocks onto the board until the whole picture is filled. You can also tap a block, then tap where it goes. Lift a block to move it again, or drop it off the board to put it back in the tray.</p>
                    <p>Stuck? Tap <strong>Aiuto</strong> (Help) and the game places a block for you. Use it as often as you like: you can&apos;t fail a masterpiece.</p>
                </div>
            </details>
            <details id="intarsio-faq-effort" className="gs-qa">
                <summary>It&apos;s too hard, or too easy</summary>
                <div className="gs-answer">
                    <p>On the Home screen, choose <strong>Dolce</strong>, <strong>Moderato</strong>, <strong>Vivace</strong> or <strong>Virtuoso</strong>. A work you&apos;ve already started keeps its level, unless you choose to start it again.</p>
                </div>
            </details>
            <details id="intarsio-faq-new" className="gs-qa">
                <summary>When do new works arrive?</summary>
                <div className="gs-answer">
                    <p>Finish all three works, and the next three are ready from 4 o&apos;clock the next morning. If you miss a day, they wait for you.</p>
                    <p>With the full game, you can also open any of the 24 works from <strong>My Museum</strong> whenever you like.</p>
                </div>
            </details>
            <details id="intarsio-faq-sound" className="gs-qa">
                <summary>There&apos;s no sound</summary>
                <div className="gs-answer">
                    <p>Check that your iPad isn&apos;t in silent mode, or that your Mac&apos;s volume is up. Then choose <strong>Suoni</strong> (Sounds) on the Home screen. The music also stays quiet while another app is playing.</p>
                </div>
            </details>
            <details id="intarsio-faq-saves" className="gs-qa">
                <summary>Will I lose my museum?</summary>
                <div className="gs-answer">
                    <p>The game saves after every move, and updates keep your museum. It&apos;s stored only on the iPad or Mac you play on, so deleting the game can remove it. Your purchase isn&apos;t lost: you can restore it.</p>
                </div>
            </details>
            <details id="intarsio-faq-bug" className="gs-qa">
                <summary>How do I report a bug?</summary>
                <div className="gs-answer">
                    <p>Use the form below and tell us which work you were on, what you did and what you expected to happen. A screenshot or screen recording helps a lot.</p>
                    <p>You&apos;ll find the game version in <strong>Settings → General → iPad Storage → Intarsio</strong>, or on a Mac in <strong>Intarsio → About Intarsio</strong>.</p>
                </div>
            </details>
            <details id="intarsio-faq-privacy" className="gs-qa">
                <summary>What data does the game collect?</summary>
                <div className="gs-answer">
                    <p>None. Intarsio has no accounts, ads or analytics. It only saves your progress and settings on your own iPad or Mac.</p>
                    <p>If you contact us, we use your email address only to reply to you, and keep your message privately so we can follow up. See the <a href="/games/intarsio/privacy">Intarsio Privacy Policy</a>.</p>
                </div>
            </details>
        </>
    )
}

function GlassTideFaq() {
    return (
        <>
            <details id="glass-tide-faq-restore" className="gs-qa">
                <summary>How do I restore the full game?</summary>
                <div className="gs-answer">
                    <p>Sign in to the App Store with the Apple Account you bought it with and connect to the internet. The full game normally unlocks by itself.</p>
                    <p>If it doesn&apos;t, open <strong>Settings</strong> on the main menu and tap <strong>Restore</strong>. One purchase covers both iPad and Mac.</p>
                </div>
            </details>
            <details id="glass-tide-faq-price" className="gs-qa">
                <summary>What&apos;s free, and what costs money?</summary>
                <div className="gs-answer">
                    <p>Voyage levels 1 to 20 are free on every difficulty, along with every daily tide and one new Endless game a day. One payment unlocks every Voyage level and lets you play Endless as often as you like.</p>
                    <p>There are no subscriptions or ads.</p>
                </div>
            </details>
            <details id="glass-tide-faq-charged" className="gs-qa">
                <summary>I was charged but the game is still locked</summary>
                <div className="gs-answer">
                    <p>Purchases sometimes wait for approval (for example <em>Ask to Buy</em>) or finish after a dropped connection. Reopen the game while online and it checks for your purchase. If it&apos;s still locked, try <strong>Restore</strong> in Settings, then send us a message below.</p>
                    <p>Payments and refunds are handled by Apple. To request a refund, visit <a href="https://reportaproblem.apple.com" rel="noopener">reportaproblem.apple.com</a>.</p>
                </div>
            </details>
            <details id="glass-tide-faq-play" className="gs-qa">
                <summary>How do I play?</summary>
                <div className="gs-answer">
                    <p>Drag glass from the tray onto the board. Fill a whole row, a whole column or a whole outlined pool and it washes away. Clear what the counters ask for to finish the level.</p>
                    <p>There&apos;s a full guide under <strong>How to play</strong> on the main menu.</p>
                </div>
            </details>
            <details id="glass-tide-faq-algae" className="gs-qa">
                <summary>I covered the algae, but it&apos;s still there</summary>
                <div className="gs-answer">
                    <p>Covering algae isn&apos;t enough. It lifts when the whole row, column or pool it sits in is full. Follow the outlines to see where each pool ends: many aren&apos;t square.</p>
                </div>
            </details>
            <details id="glass-tide-faq-fit" className="gs-qa">
                <summary>Why won&apos;t a piece go where I drop it?</summary>
                <div className="gs-answer">
                    <p>Every square under the piece has to be an empty square on the board. Any that are in the way are marked with a red cross. It&apos;s fine for a piece to cross the outlines of the pools.</p>
                </div>
            </details>
            <details id="glass-tide-faq-save" className="gs-qa">
                <summary>What is the dashed box for?</summary>
                <div className="gs-answer">
                    <p>It holds one piece for later. Drag an awkward piece into it, and play it from there when there&apos;s room. You can save another once it&apos;s been played.</p>
                </div>
            </details>
            <details id="glass-tide-faq-keys" className="gs-qa">
                <summary>Can I play with a keyboard?</summary>
                <div className="gs-answer">
                    <p>Yes. Press <strong>1</strong> to <strong>3</strong> to pick up a piece or <strong>4</strong> for the saved one, move it with the arrow keys and press <strong>Return</strong> to drop it. <strong>Esc</strong> lets go, <strong>Z</strong> undoes, <strong>H</strong> gives a hint and <strong>N</strong> brings new pieces.</p>
                </div>
            </details>
            <details id="glass-tide-faq-sound" className="gs-qa">
                <summary>There&apos;s no sound</summary>
                <div className="gs-answer">
                    <p>Check the volume and, on an iPad, that silent mode is off. Then check that <strong>Music and surf</strong> and <strong>Sound effects</strong> are on in the game&apos;s Settings.</p>
                </div>
            </details>
            <details id="glass-tide-faq-saves" className="gs-qa">
                <summary>Will I lose my progress?</summary>
                <div className="gs-answer">
                    <p>The game saves after every move, and updates keep your progress. From version 1.1, your stars and best scores are also kept in your own iCloud, so they follow you between iPad and Mac and come back if you reinstall the game. A half-played game stays on the device you started it on.</p>
                    <p>Each device needs to be signed in to the same Apple Account, with <strong>Sync progress with iCloud</strong> on in Settings. Your purchase isn&apos;t lost either: you can restore it.</p>
                </div>
            </details>
            <details id="glass-tide-faq-bug" className="gs-qa">
                <summary>How do I report a bug?</summary>
                <div className="gs-answer">
                    <p>Use the form below and tell us the level and difficulty, what you did and what you expected to happen. A screenshot or screen recording helps a lot.</p>
                    <p>You&apos;ll find the game version on iPad in <strong>Settings → General → iPad Storage → Glass Tide</strong>, and on a Mac in <strong>Glass Tide → About Glass Tide</strong>.</p>
                </div>
            </details>
            <details id="glass-tide-faq-privacy" className="gs-qa">
                <summary>What data does the game collect?</summary>
                <div className="gs-answer">
                    <p>None. Glass Tide has no accounts, ads or analytics. Your progress is saved on your own device and in your own iCloud, which we can&apos;t see.</p>
                    <p>If you contact us, we use your email address only to reply to you, and keep your message privately so we can follow up. See the <a href="/games/glass-tide/privacy">Glass Tide Privacy Policy</a>.</p>
                </div>
            </details>
        </>
    )
}

function KoizenFaq() {
    return (
        <>
            <details id="koizen-faq-play" className="gs-qa">
                <summary>How do I play?</summary>
                <div className="gs-answer">
                    <p>Drag a stone into the garden and tap it to turn it. Join the channels until water reaches every lotus. Coloured streams need lotuses of the same colour.</p>
                    <p>In the Sand Garden you fit trays of sand, and in the Rainy Window panes of glass. The rules are the same everywhere.</p>
                </div>
            </details>
            <details id="koizen-faq-stuck" className="gs-qa">
                <summary>I&apos;m stuck on a level</summary>
                <div className="gs-answer">
                    <p>Tap the light bulb for help with one stone. Use it as often as you like: it costs nothing. The arrow beside it starts the level again.</p>
                    <p>You can also tap the level&apos;s name to choose another one, or switch to <strong>Gentle</strong> in Settings, which places a stone or two for you.</p>
                </div>
            </details>
            <details id="koizen-faq-locked" className="gs-qa">
                <summary>Why can&apos;t I open the next chapter?</summary>
                <div className="gs-answer">
                    <p>A chapter opens when you finish seven of the ten levels in the one before it. The Koi Pond is free for 30 levels, and the Sand Garden and Rainy Window for 10 each. The rest is part of the full game.</p>
                </div>
            </details>
            <details id="koizen-faq-purchase" className="gs-qa">
                <summary>I bought the full game, but it&apos;s still locked</summary>
                <div className="gs-answer">
                    <p>Reopen the game while online and it checks for your purchase. If it&apos;s still locked, go to <strong>Settings → The whole game → Restore an earlier purchase</strong>. If that doesn&apos;t help, send us a message below.</p>
                    <p>If it says purchases are turned off, a grown-up can allow them on the device in <strong>Settings → Screen Time → Content &amp; Privacy Restrictions</strong>.</p>
                    <p>Payments and refunds are handled by Apple. To request a refund, visit <a href="https://reportaproblem.apple.com" rel="noopener">reportaproblem.apple.com</a>.</p>
                </div>
            </details>
            <details id="koizen-faq-family" className="gs-qa">
                <summary>Can my family share it?</summary>
                <div className="gs-answer">
                    <p>Yes. The full game supports Family Sharing, so one purchase covers your Apple family group.</p>
                </div>
            </details>
            <details id="koizen-faq-sound" className="gs-qa">
                <summary>I can&apos;t hear anything</summary>
                <div className="gs-answer">
                    <p>Check that your device isn&apos;t in Silent Mode and that sound is on, using the speaker button in the game. Music, water and stones each have their own level in Settings.</p>
                </div>
            </details>
            <details id="koizen-faq-bedtime" className="gs-qa">
                <summary>What are Bedtime mode, Evening Sit and Drift Off?</summary>
                <div className="gs-answer">
                    <p><strong>Bedtime mode</strong> dims and warms everything, and is free. <strong>Evening Sit</strong> is three slow breaths and three easy gardens. <strong>Drift Off</strong> plays the sound of a place with the screen locked, then fades away. The last two are part of the full game. You&apos;ll find them all under the moon button.</p>
                </div>
            </details>
            <details id="koizen-faq-progress" className="gs-qa">
                <summary>Will I lose my progress?</summary>
                <div className="gs-answer">
                    <p>The game saves after every move, and updates keep your progress. It stays on the device you play on, so it isn&apos;t shared between devices, and deleting the game deletes it. Your purchase isn&apos;t lost: you can restore it.</p>
                </div>
            </details>
            <details id="koizen-faq-bug" className="gs-qa">
                <summary>How do I report a bug?</summary>
                <div className="gs-answer">
                    <p>Use the form below and tell us the place and level, what you did and what you expected to happen. A screenshot or screen recording helps a lot.</p>
                    <p>You&apos;ll find the game version in <strong>Settings → General → iPhone Storage</strong> or <strong>iPad Storage</strong>, under <strong>Koizen</strong>.</p>
                </div>
            </details>
            <details id="koizen-faq-privacy" className="gs-qa">
                <summary>What data does the game collect?</summary>
                <div className="gs-answer">
                    <p>None. Koizen has no accounts, ads or analytics, and your progress is saved only on your own device.</p>
                    <p>If you contact us, we use your email address only to reply to you, and keep your message privately so we can follow up. See the <a href="/games/koizen/privacy">Koizen Privacy Policy</a>.</p>
                </div>
            </details>
        </>
    )
}

export const faqs: Record<GameId, () => React.ReactNode> = {
    'spell-stone': SpellStoneFaq,
    'cortex-zero': CortexZeroFaq,
    'stormbreak-squadron': StormbreakSquadronFaq,
    'carte-diem': CarteDiemFaq,
    'intarsio': IntarsioFaq,
    'glass-tide': GlassTideFaq,
    'koizen': KoizenFaq,
}
