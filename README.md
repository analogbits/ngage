# Nokia N-Gage Web Arcade 🎮

Play **51 classic Nokia N-Gage games** directly in modern web browsers on Mac, PC, and mobile (iOS & Android) via WebAssembly emulation. Featuring **authentic retail Nokia N-Gage box art for all 51 titles**, isolated per-game containers, frame-rate independent 3D mouse look, dynamic genre-tailored controls, WebAudio playback, and persistent per-game local saves.

**Live Arcade Portal:** **[https://analogbits.github.io/ngage/](https://analogbits.github.io/ngage/)**

---

## 🕹️ Highlights & Flagship Titles

### 🌟 Pinball
- **[Mile High Pinball](https://analogbits.github.io/ngage/?game=milehighpinball)**: The cult-classic N-Gage pinball epic scaling 80 vertical levels up a giant tower. Custom flipper controls on `A`/`D`, `←`/`→`, or `Shift`, and plunger launch on `Space`.

### 🔫 3D First-Person Shooters (Full 3D Mouse Look + WASD)
- **[The Elder Scrolls Travels: Shadowkey](https://analogbits.github.io/ngage/?game=shadowkey)**: Bethesda's handheld Elder Scrolls RPG set across Hammerfell and High Rock with full 3D dungeons, spells, and developer cheat menu.
- **[Ashen](https://analogbits.github.io/ngage/?game=ashen)**: Acclaimed supernatural horror FPS built exclusively for N-Gage with full 3D mouse aiming and combat.
- **[Red Faction](https://analogbits.github.io/ngage/?game=redfaction)**: Martian sci-fi FPS with destructible environments and dual-weapon combat.
- **[Call of Duty](https://analogbits.github.io/ngage/?game=callofduty)**: Complete WWII military campaign adapted for handheld.
- **[Splinter Cell: Chaos Theory](https://analogbits.github.io/ngage/?game=splintercellct)**: Sam Fisher's 3D stealth action adventure with night-vision gadgets and tactical maneuvers.

### 🛹 3D Action, Sports & Racing
- **[Tomb Raider](https://analogbits.github.io/ngage/?game=tombraider)**: Full original 1996 3D adventure starring Lara Croft.
- **[Tony Hawk's Pro Skater](https://analogbits.github.io/ngage/?game=tonyhawk)**: 3D skateboarding classic with full trick combos, vert ramps, and skateparks.
- **[System Rush](https://analogbits.github.io/ngage/?game=systemrush)**: High-speed 3D futuristic anti-gravity combat racer.
- **[Crash Nitro Kart](https://analogbits.github.io/ngage/?game=crashnitrokart)**: 3D kart racer packed with drift mechanics and weapons.
- **[Asphalt Urban GT 1 & 2](https://analogbits.github.io/ngage/?game=asphalt)**: High-speed nitro street racing with licensed supercars and police chases.
- **[Colin McRae Rally 2005](https://analogbits.github.io/ngage/?game=colinmcrae)** & **[Sega Rally](https://analogbits.github.io/ngage/?game=segarally)**: Realistic physics and arcade drift racing.
- **[SSX Out of Bounds](https://analogbits.github.io/ngage/?game=ssx)**: 3D snowboarding tricks and downhill courses.
- **[THE ONE](https://analogbits.github.io/ngage/?game=theone)**: Motion-captured 3D fighting game by Digital Legends.

### 👾 Platformers & Strategy
- **[SonicN](https://analogbits.github.io/ngage/?game=sonicn)**: Blisteringly fast port of *Sonic Advance*.
- **[Rayman 3](https://analogbits.github.io/ngage/?game=rayman3)** & **[Pandemonium!](https://analogbits.github.io/ngage/?game=pandemonium)**: Colorful acrobatic 2D and 2.5D platformers.
- **[Pathway to Glory](https://analogbits.github.io/ngage/?game=pathwaytoglory)** & **[High Seize](https://analogbits.github.io/ngage/?game=highseize)**: Critically acclaimed tactical strategy masterpieces by RedLynx.
- **[Worms World Party](https://analogbits.github.io/ngage/?game=wormsworldparty)**: Turn-based destructible artillery mayhem.
- **[Pocket Kingdom: Own the World](https://analogbits.github.io/ngage/?game=pocketkingdom)**: Cult MMO-style tactical unit strategy and RPG.

---

## 🎮 Dynamic Controls Engine

Controls re-map dynamically depending on which game you select:

### 1. Pinball (*Mile High Pinball*)
| Action | Keyboard / Mouse | Virtual Handheld |
| :--- | :--- | :--- |
| **Left Flipper** | <kbd>A</kbd> or <kbd>←</kbd> or <kbd>Left Shift</kbd> | Left Flipper button |
| **Right Flipper** | <kbd>D</kbd> or <kbd>→</kbd> or <kbd>Right Shift</kbd> | Right Flipper button |
| **Plunger / Launch** | <kbd>Space</kbd> or <kbd>↓</kbd> or <kbd>S</kbd> | Plunger button |
| **Nudge Table** | <kbd>W</kbd> or <kbd>↑</kbd> | Nudge button |
| **Menu / Pause** | <kbd>Esc</kbd> or <kbd>Q</kbd> | Left Softkey |

### 2. 3D FPS & Adventure (*Shadowkey*, *Ashen*, *Red Faction*, *Call of Duty*)
| Action | Keyboard & Mouse | Handheld Keypad |
| :--- | :--- | :--- |
| **3D Mouse Look (360°)** | **Mouse Movement** (<kbd>Esc</kbd> to free) | Keypad **2** / **8** & D-Pad |
| **Move & Strafe** | <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>↑</kbd><kbd>←</kbd><kbd>↓</kbd><kbd>→</kbd> | D-Pad & Keypad **4** / **6** |
| **Attack / Primary Fire** | **Left Click** or <kbd>Space</kbd> | Keypad **5** |
| **Cast Spell / Alt Fire** | **Right Click** or <kbd>F</kbd> | Keypad **7** |
| **Interact / Open / Use** | <kbd>E</kbd> or <kbd>Return ⏎</kbd> | Keypad **3** |
| **Jump / Crouch** | <kbd>Z</kbd> (Jump) · <kbd>C</kbd> (Crouch) | Keypad **1** / **9** |
| **Free Mouse / Menu** | <kbd>Esc</kbd> (Frees mouse; opens menu) | Left Softkey |

### 3. Racing (*Crash Nitro Kart*, *Asphalt*, *Colin McRae*, *Sega Rally*, *System Rush*)
| Action | Keyboard | Virtual Handheld |
| :--- | :--- | :--- |
| **Accelerate / Gas** | <kbd>W</kbd> or <kbd>↑</kbd> | Gas button / Keypad **5** |
| **Brake / Reverse** | <kbd>S</kbd> or <kbd>↓</kbd> | Brake button / Keypad **7** |
| **Steer Left / Right** | <kbd>A</kbd> <kbd>D</kbd> or <kbd>←</kbd> <kbd>→</kbd> | D-Pad **◀** / **▶** |
| **Nitro / Boost / Weapon** | <kbd>Space</kbd> | Boost button / Keypad **0** |
| **Drift / Power Slide** | <kbd>Shift</kbd> | Drift button / Keypad **1** |

### 4. Skateboarding & Sports (*Tony Hawk's Pro Skater*, *SSX*, *Virtua Tennis*)
| Action | Keyboard | Virtual Handheld |
| :--- | :--- | :--- |
| **Steer / Carve** | Arrow Keys or <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> | D-Pad |
| **Ollie / Jump** | <kbd>Space</kbd> | Keypad **5** |
| **Flip Tricks / Slice** | <kbd>J</kbd> | Keypad **7** |
| **Grab Tricks** | <kbd>L</kbd> | Keypad **9** |
| **Grinds / Lip Tricks** | <kbd>K</kbd> | Keypad **1** |
| **Nollie / Switch** | <kbd>Shift</kbd> | Keypad **0** |

### 5. Universal N-Gage Keypad
The vintage on-screen N-Gage drawer and keyboard number keys <kbd>0</kbd>–<kbd>9</kbd>, <kbd>*</kbd>, <kbd>#</kbd>, <kbd>Esc</kbd> (Left Softkey), <kbd>F2</kbd> (Right Softkey), and <kbd>Enter</kbd> (OK) are active for all games.

---

## 📱 Mobile & Touch Experience

- **Dual-Thumb Virtual Controls:** Ergonomic touch layouts tailored for landscape handheld play.
- **Quick Utility Bar:** Game-specific top bar with custom action buttons (e.g. Pinball flippers/plunger, Racing gas/nitro, FPS inventory/map).
- **True Multi-Touch:** Full multi-touch support allows walking, steering, and pressing actions simultaneously without dropped inputs.
- **iOS & Safari PWA:** Add to Home Screen on iPhone and iPad for full-screen immersive play with safe-area notch and Dynamic Island support.
- **Instant WebAudio Resume:** Unlocks and syncs audio automatically on first touch.

---

## 💾 Local Save Management & Offline Desktop Runner

- **Isolated Save Data:** Each game manages its own isolated save storage in browser IndexedDB (e.g. `milehighpinball-saves.json`, `shadowkey-saves.json`).
- **Export & Import:** Export JSON save backups to your local drive before clearing browser caches, and restore them anytime.
- **1-Click Local Desktop Edition (macOS / PC):**
  - **macOS:** Double-click `Start N-Gage Arcade.command` in Finder (or run `python3 local_server.py` on any OS).
  - Serves all 51 games directly from local SSD (`127.0.0.1:8792`) with **zero network download delay**, **native `COOP`/`COEP` security headers** (no ServiceWorker reload required), and **automatic real-disk save persistence** inside `./saves/<game-id>.json`.

---

## ⚡ Developer Cheat Menu (Shadowkey)

The original developer cheat menu built into Vir2L's engine is unlocked for *The Elder Scrolls Travels: Shadowkey*:

During gameplay, press <kbd>Esc</kbd> or <kbd>Q</kbd> (or click **Menu**), then choose **Cheat Menu**:
- **God Mode:** Toggle complete invulnerability.
- **Ghost Mode:** Walk through walls and gates (noclip).
- **Gold & EXP:** +5,000 Gold, +1,000 EXP, or instant Level Up.
- **Merchants:** Open any armor, weapon, spell, or item vendor anywhere.
- **All Shadowkeys & Star Teeth:** Instantly add all 11 Shadowkeys and 7 Star Teeth quest items.
- **Teleport:** Teleport to any town, dungeon, or crypt in Hammerfell / High Rock.

---

## 🖥️ Display & Upscaling Presets

- **2x (352×416):** Pixel-perfect integer scale.
- **3x (528×624):** Default balanced high-res presentation for laptops and desktop monitors.
- **Fit:** Scaled smoothly to fit your window or display height.
- **CRT / LCD Grid:** Authentic backlit LCD matrix scanline simulation.
- **Sharp vs. Smooth:** Switch between crisp nearest-neighbor pixels and bilinear filtering.

---

## 📚 Complete 51-Game Catalog

| # | Game | Genre | Developer / Publisher | Year | Direct Play Link |
| :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | **Mile High Pinball** | Pinball | Bonus.com / Ideaworks3D | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=milehighpinball) |
| 2 | **The Elder Scrolls Travels: Shadowkey** | RPG / FPS | Bethesda / Vir2L | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=shadowkey) |
| 3 | **Ashen** | FPS | Torus Games / Nokia | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=ashen) |
| 4 | **Tomb Raider** | 3D Action | Core Design / Eidos | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=tombraider) |
| 5 | **Tony Hawk's Pro Skater** | 3D Sports | Ideaworks3D / Activision | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=tonyhawk) |
| 6 | **SonicN** | Platformer | Sonic Team / Sega | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=sonicn) |
| 7 | **Crash Nitro Kart** | 3D Racing | Vicarious Visions | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=crashnitrokart) |
| 8 | **Red Faction** | FPS | Monkeystone / THQ | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=redfaction) |
| 9 | **Call of Duty** | FPS | Omega Software / Activision | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=callofduty) |
| 10 | **Splinter Cell: Chaos Theory** | 3D Stealth | Gameloft / Ubisoft | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=splintercellct) |
| 11 | **Splinter Cell: Team Stealth Action** | Stealth Action | Gameloft | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=splintercell) |
| 12 | **Rayman 3** | Platformer | Gameloft / Ubisoft | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=rayman3) |
| 13 | **Pandemonium!** | 2.5D Platformer | Toys for Bob / Eidos | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=pandemonium) |
| 14 | **Super Monkey Ball** | 3D Arcade | Amusement Vision / Sega | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=supermonkeyball) |
| 15 | **Asphalt Urban GT** | 3D Racing | Gameloft | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=asphalt) |
| 16 | **Asphalt Urban GT 2** | 3D Racing | Gameloft | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=asphalt2) |
| 17 | **Colin McRae Rally 2005** | 3D Racing | Ideaworks3D / Codemasters | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=colinmcrae) |
| 18 | **Sega Rally Championship** | 3D Racing | Sega | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=segarally) |
| 19 | **SSX Out of Bounds** | 3D Sports | Exient / EA Sports | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=ssx) |
| 20 | **System Rush** | 3D Racing | Ideaworks3D / Nokia | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=systemrush) |
| 21 | **Glimmerati** | 3D Racing | Bugbear Entertainment | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=glimmerati) |
| 22 | **THE ONE** | 3D Fighting | Digital Legends | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=theone) |
| 23 | **Ghost Recon: Jungle Storm** | Tactical Shooter | Gameloft / Ubisoft | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=ghostrecon) |
| 24 | **Alien Front** | 3D Action | Sega | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=alienfront) |
| 25 | **Virtua Cop** | 3D Shooter | Sega | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=virtuacop) |
| 26 | **Virtua Tennis** | 3D Sports | Hitmaker / Sega | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=virtuatennis) |
| 27 | **Spider-Man 2** | 3D Action | Activision | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=spiderman2) |
| 28 | **Pocket Kingdom: Own the World** | RPG / Strategy | Sega | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=pocketkingdom) |
| 29 | **Pathway to Glory** | Tactical Strategy | RedLynx / Nokia | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=pathwaytoglory) |
| 30 | **High Seize** | Tactical Strategy | RedLynx / Nokia | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=highseize) |
| 31 | **Worms World Party** | Strategy | Team17 / THQ | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=wormsworldparty) |
| 32 | **BomberMan** | Arcade | Hudson Soft | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=bomberman) |
| 33 | **The King of Fighters Extreme** | Fighting | SNK Playmore | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=kingoffighters) |
| 34 | **WWE Aftershock** | 3D Sports | Exient / THQ | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=wweaftershock) |
| 35 | **FIFA Football 2005** | 3D Sports | EA Sports | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=fifa2005) |
| 36 | **MotoGP** | 3D Racing | THQ | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=motogp) |
| 37 | **Stuntcar Extreme** | 3D Racing | Fathammer | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=stuntcar) |
| 38 | **Snakes** | 3D Arcade | Iomo / Nokia | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=snakes) |
| 39 | **Requiem of Hell** | 3D Action RPG | Digital-Red / Nokia | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=requiemofhell) |
| 40 | **Rifts: Promise of Power** | RPG / Strategy | Backbone Entertainment | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=rifts) |
| 41 | **The Roots: Gates of Chaos** | 3D Action RPG | Tannhauser Gate | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=theroots) |
| 42 | **Warhammer 40,000: Glory in Death** | Strategy | Razorback / THQ | 2006 | [Play Now](https://analogbits.github.io/ngage/?game=warhammer) |
| 43 | **X-Men Legends** | 3D Action RPG | Barking Lizards / Activision | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=xmen) |
| 44 | **X-Men Legends II: Rise of Apocalypse** | 3D Action RPG | Barking Lizards / Activision | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=xmen2) |
| 45 | **Xanadu Next** | Action RPG | Nihon Falcom / Nokia | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=xanadu) |
| 46 | **Civilization** | 4X Strategy | Grip Entertainment / Atari | 2006 | [Play Now](https://analogbits.github.io/ngage/?game=civilization) |
| 47 | **Catan: The First Island** | Board Game | Gameloft / Capcom | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=catan) |
| 48 | **OPERATION SHADOW** | Tactical Action | Torus Games / Nokia | 2004 | [Play Now](https://analogbits.github.io/ngage/?game=operationshadow) |
| 49 | **Payload** | 3D Combat | Torus Games | 2005 | [Play Now](https://analogbits.github.io/ngage/?game=payload) |
| 50 | **Puyo Pop** | Puzzle | Sonic Team / Sega | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=puyopop) |
| 51 | **Puzzle Bobble VS** | Puzzle | Taito | 2003 | [Play Now](https://analogbits.github.io/ngage/?game=puzzlebobble) |

---

## 🏗️ Architecture & Credits

- **EKA2L1 Core:** Emulation powered by [EKA2L1](https://github.com/EKA2L1/EKA2L1) and the WebAssembly implementation by [zixing131/EKA2L1-WEB](https://github.com/zixing131/EKA2L1-WEB).
- **License:** Licensed under the GNU Affero General Public License v3 (AGPL-3.0). See [LICENSE.txt](LICENSE.txt).
- All game titles, trademarks, and cover assets are copyright of their respective publishers and developers.
