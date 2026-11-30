'use strict';
const $ = id => document.getElementById(id);
const SAVE_ROOT = '/eka2l1/drives/c';
const acceleration = 0;
let mod, running = false, booting = false, paused = false, muted = false, syncing, imported;
const pressed = new Map(), keyTimes = new Map(), releaseTimers = new Map(), lines = [];

// Full embedded 51-game library
const CATALOG = [
  {
    "id": "shadowkey",
    "title": "The Elder Scrolls Travels: Shadowkey",
    "genre": "RPG / FPS",
    "year": "2004",
    "developer": "Vir2L Studios / Bethesda",
    "is3D": true,
    "hasMouseLook": true,
    "uid": 270521334,
    "appDir": "system/apps/6R51",
    "controls": {
      "type": "fps",
      "move": "WASD (Move / Strafe)",
      "look": "Mouse Look (Turn / Pitch)",
      "attack": "Left Click / Key 5 (Attack)",
      "magic": "Right Click / Key 7 (Cast Spell)",
      "interact": "E / Key 3 (Interact)",
      "jump": "Space / Key 0 (Jump)",
      "crouch": "C / Key 9 (Crouch)",
      "map": "M / Key 1 (Map)",
      "journal": "J / # (Journal)"
    },
    "package": "games/shadowkey.zip.gz",
    "sizeMb": 11.3
  },
  {
    "id": "milehighpinball",
    "title": "Mile High Pinball",
    "genre": "Pinball",
    "year": "2005",
    "developer": "Bonus.com / Ideaworks3D",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521370,
    "appDir": "System/Apps/6r80",
    "controls": {
      "type": "pinball",
      "flippers": "A / D or \u2190 / \u2192 (Left & Right Flippers)",
      "plunger": "Space or \u2193 (Pull Plunger / Launch)",
      "nudge": "W or \u2191 (Nudge Table)",
      "pause": "Enter / SoftKey (Pause / Menu)"
    },
    "package": "games/milehighpinball.zip.gz",
    "sizeMb": 13.6
  },
  {
    "id": "ashen",
    "title": "Ashen",
    "genre": "FPS",
    "year": "2004",
    "developer": "Torus Games",
    "is3D": true,
    "hasMouseLook": true,
    "uid": 270521321,
    "appDir": "System/Apps/6R21",
    "controls": {
      "type": "fps",
      "move": "WASD (Move / Strafe 4 & 6)",
      "look": "Mouse Look / Arrow Keys (Turn & Pitch 3/2)",
      "shoot": "Left Click / Key 5 (Fire Weapon)",
      "reload": "R / Right Click / Key * (Reload)",
      "jump": "E / Z / Key 7 (Jump)",
      "weapon": "Q / C / Keys 8 & 9 (Next / Prev Weapon)",
      "vision": "V / Key 1 (Ghost Vision)"
    },
    "package": "games/ashen.zip.gz",
    "sizeMb": 13.1
  },
  {
    "id": "tombraider",
    "title": "Tomb Raider",
    "genre": "3D Action",
    "year": "2003",
    "developer": "Core Design / Eidos",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270516125,
    "appDir": "system/apps/tombraider",
    "controls": {
      "type": "tank3d",
      "move": "Arrow Keys / WASD (Move & Turn)",
      "action": "Key 5 / Space (Action / Shoot)",
      "jump": "Key 7 / E (Jump)",
      "weapons": "Key 1 / Q (Draw / Holster Weapons)",
      "roll": "Key 0 / C (Roll / 180 Turn)",
      "step": "Shift (Walk / Sidestep)"
    },
    "package": "games/tombraider.zip.gz",
    "sizeMb": 27.9
  },
  {
    "id": "tonyhawk",
    "title": "Tony Hawk's Pro Skater",
    "genre": "3D Sports",
    "year": "2003",
    "developer": "Ideaworks3D / Activision",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270516123,
    "appDir": "System/Apps/TONYHAWK",
    "controls": {
      "type": "sports",
      "steer": "Arrow Keys / WASD (Steer & Turn)",
      "ollie": "Key 5 / Space (Ollie / Jump)",
      "flip": "Key 7 / J (Flip Tricks)",
      "grab": "Key 9 / L (Grab Tricks)",
      "grind": "Key 1 / K (Grind / Lip Tricks)",
      "nollie": "Key 0 / Shift (Nollie / Switch)"
    },
    "package": "games/tonyhawk.zip.gz",
    "sizeMb": 14.4
  },
  {
    "id": "sonicn",
    "title": "SonicN",
    "genre": "Platformer",
    "year": "2003",
    "developer": "Sonic Team / Sega",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270514306,
    "appDir": "System/Apps/SONICN",
    "controls": {
      "type": "arcade",
      "move": "Arrow Keys / A / D (Run Left & Right)",
      "crouch": "Down / S (Duck / Spin Dash Prep)",
      "jump": "Space / Key 5 / Key 7 (Jump & Spin Dash)",
      "pause": "Enter / SoftKey (Pause)"
    },
    "package": "games/sonicn.zip.gz",
    "sizeMb": 3.2
  },
  {
    "id": "crashnitrokart",
    "title": "Crash Nitro Kart",
    "genre": "3D Racing",
    "year": "2004",
    "developer": "Vicarious Visions",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521329,
    "appDir": "System/Apps/6RAC",
    "controls": {
      "type": "racing",
      "steer": "Left / Right (Steer)",
      "gas": "Up / Key 5 (Accelerate)",
      "brake": "Down / Key 7 (Brake / Reverse)",
      "weapon": "Space / Key 0 (Use Weapon / Power-up)",
      "drift": "Shift / Key 1 (Hop / Power Slide)"
    },
    "package": "games/crashnitrokart.zip.gz",
    "sizeMb": 5.7
  },
  {
    "id": "redfaction",
    "title": "Red Faction",
    "genre": "FPS",
    "year": "2003",
    "developer": "Monkeystone Games / THQ",
    "is3D": true,
    "hasMouseLook": true,
    "uid": 270521296,
    "appDir": "System/Apps/6R09",
    "controls": {
      "type": "fps",
      "move": "WASD (Move & Strafe 4 & 6)",
      "look": "Mouse Look / Arrow Keys (Horizontal Aim)",
      "shoot": "Left Click / Key 5 (Primary Fire)",
      "interact": "Right Click / F / Key 7 (Open Door / Use)",
      "jump": "E / Z / Key 2 (Jump)",
      "weapon": "Q / Keys 1 & 3 (Prev / Next Weapon)"
    },
    "package": "games/redfaction.zip.gz",
    "sizeMb": 7.1
  },
  {
    "id": "callofduty",
    "title": "Call of Duty",
    "genre": "FPS",
    "year": "2004",
    "developer": "Omega Software / Activision",
    "is3D": true,
    "hasMouseLook": true,
    "uid": 270521333,
    "appDir": "System/Apps/6R48",
    "controls": {
      "type": "fps",
      "move": "WASD (Move & Strafe 4 & 6)",
      "look": "Mouse Look / Arrow Keys (Aim & Pitch 2/8)",
      "shoot": "Left Click / Key 5 (Fire)",
      "zoom": "Right Click / F / Key 7 (ADS Zoom)",
      "reload": "R / Key 9 (Reload)",
      "interact": "E / Z / Key 3 (Jump / Use)",
      "melee": "G / V / Key 1 (Melee Bash)"
    },
    "package": "games/callofduty.zip.gz",
    "sizeMb": 21.3
  },
  {
    "id": "splintercellct",
    "title": "Splinter Cell: Chaos Theory",
    "genre": "3D Stealth Action",
    "year": "2005",
    "developer": "Gameloft / Ubisoft",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521361,
    "appDir": "System/Apps/6R73",
    "controls": {
      "type": "stealth",
      "move": "Arrow Keys / WASD (Sneak / Move)",
      "action": "Key 5 / Space (Attack / Interact)",
      "jump": "Key 7 / E (Jump / Climb)",
      "gadgets": "Key 1 / Q (Select Gadget / Goggles)",
      "crouch": "Key 0 / C (Crouch / Stealth)"
    },
    "package": "games/splintercellct.zip.gz",
    "sizeMb": 24.2
  },
  {
    "id": "splintercell",
    "title": "Splinter Cell: Team Stealth Action",
    "genre": "Stealth Action",
    "year": "2003",
    "developer": "Gameloft",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270524875,
    "appDir": "System/Apps/splintercell",
    "controls": {
      "type": "stealth",
      "move": "Arrow Keys (Move & Crouch)",
      "action": "Key 5 / Space (Shoot / Attack)",
      "jump": "Key 7 / E (Jump)",
      "gadget": "Key 1 / Q (Select Weapon)"
    },
    "package": "games/splintercell.zip.gz",
    "sizeMb": 6.3
  },
  {
    "id": "rayman3",
    "title": "Rayman 3",
    "genre": "Platformer",
    "year": "2003",
    "developer": "Gameloft / Ubisoft",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270524874,
    "appDir": "System/Apps/RAYMAN3",
    "controls": {
      "type": "arcade",
      "move": "Arrow Keys / A / D (Run & Duck)",
      "jump": "Space / Key 5 (Jump / Helicopter Hair)",
      "fist": "Key 7 / Enter (Throw Fist)"
    },
    "package": "games/rayman3.zip.gz",
    "sizeMb": 5.5
  },
  {
    "id": "pandemonium",
    "title": "Pandemonium!",
    "genre": "2.5D Platformer",
    "year": "2003",
    "developer": "Toys for Bob / Eidos",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270516124,
    "appDir": "System/APPS/pandemonium",
    "controls": {
      "type": "arcade",
      "move": "Arrow Keys / A / D (Run Left & Right)",
      "jump": "Space / Key 5 (Jump)",
      "magic": "Key 7 / Enter (Special Attack)"
    },
    "package": "games/pandemonium.zip.gz",
    "sizeMb": 7.3
  },
  {
    "id": "supermonkeyball",
    "title": "Super Monkey Ball",
    "genre": "3D Arcade",
    "year": "2003",
    "developer": "Amusement Vision / Sega",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270514307,
    "appDir": "System/Apps/SUPERMONKEYBALL",
    "controls": {
      "type": "tilt",
      "tilt": "Arrow Keys / WASD (Tilt Board / Roll Ball)",
      "camera": "Key 5 / Key 7 (Camera Zoom)",
      "pause": "Enter / SoftKey (Pause)"
    },
    "package": "games/supermonkeyball.zip.gz",
    "sizeMb": 8.8
  },
  {
    "id": "asphalt",
    "title": "Asphalt Urban GT",
    "genre": "3D Racing",
    "year": "2004",
    "developer": "Gameloft",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521340,
    "appDir": "System/Apps/6r67",
    "controls": {
      "type": "racing",
      "steer": "Left / Right / A / D (Steer)",
      "gas": "Up / W / Key 5 (Accelerate)",
      "brake": "Down / S / Key 7 (Brake / Reverse)",
      "nitro": "Space / Key 0 (Nitro Boost)"
    },
    "package": "games/asphalt.zip.gz",
    "sizeMb": 8.3
  },
  {
    "id": "asphalt2",
    "title": "Asphalt Urban GT 2",
    "genre": "3D Racing",
    "year": "2005",
    "developer": "Gameloft",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521389,
    "appDir": "System/Apps/6RBC",
    "controls": {
      "type": "racing",
      "steer": "Left / Right / A / D (Steer)",
      "gas": "Up / W / Key 5 (Accelerate)",
      "brake": "Down / S / Key 7 (Brake / Reverse)",
      "nitro": "Space / Key 0 (Nitro Boost)"
    },
    "package": "games/asphalt2.zip.gz",
    "sizeMb": 19.7
  },
  {
    "id": "colinmcrae",
    "title": "Colin McRae Rally 2005",
    "genre": "3D Racing",
    "year": "2005",
    "developer": "Ideaworks3D / Codemasters",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521349,
    "appDir": "System/Apps/6r66_1",
    "controls": {
      "type": "racing",
      "steer": "Left / Right (Steer)",
      "gas": "Up / Key 5 (Accelerate)",
      "brake": "Down / Key 7 (Brake)",
      "handbrake": "Space / Key 0 (Handbrake Drift)",
      "gear": "Key 1 / Key 3 (Gear Shift)"
    },
    "package": "games/colinmcrae.zip.gz",
    "sizeMb": 29.3
  },
  {
    "id": "segarally",
    "title": "Sega Rally Championship",
    "genre": "3D Racing",
    "year": "2004",
    "developer": "Sega",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521299,
    "appDir": "System/Apps/6R12",
    "controls": {
      "type": "racing",
      "steer": "Left / Right (Steer)",
      "gas": "Up / Key 5 (Accelerate)",
      "brake": "Down / Key 7 (Brake)",
      "drift": "Space / Key 0 (Handbrake Drift)"
    },
    "package": "games/segarally.zip.gz",
    "sizeMb": 5.4
  },
  {
    "id": "ssx",
    "title": "SSX Out of Bounds",
    "genre": "3D Sports",
    "year": "2005",
    "developer": "Exient / EA Sports",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521346,
    "appDir": "System/Apps/6r65",
    "controls": {
      "type": "sports",
      "steer": "Left / Right (Carve / Turn)",
      "crouch": "Down / Key 7 (Pre-wind Jump)",
      "jump": "Space / Key 5 (Jump / Boost)",
      "tricks": "Key 1 / Key 3 / Key 9 (Grab / Uber Tricks)"
    },
    "package": "games/ssx.zip.gz",
    "sizeMb": 21.5
  },
  {
    "id": "systemrush",
    "title": "System Rush",
    "genre": "3D Racing",
    "year": "2005",
    "developer": "Ideaworks3D / Nokia",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521355,
    "appDir": "System/Apps/6R63",
    "controls": {
      "type": "racing",
      "steer": "Left / Right / A / D (Steer)",
      "thrust": "Up / W / Key 5 (Thrust)",
      "brake": "Down / S / Key 7 (Airbrake)",
      "boost": "Space / Key 0 (Fire Boost / Shield)"
    },
    "package": "games/systemrush.zip.gz",
    "sizeMb": 19.6
  },
  {
    "id": "glimmerati",
    "title": "Glimmerati",
    "genre": "3D Racing",
    "year": "2005",
    "developer": "Bugbear Entertainment",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521350,
    "appDir": "System/Apps/6R37",
    "controls": {
      "type": "racing",
      "steer": "Left / Right (Steer)",
      "gas": "Up / Key 5 (Gas)",
      "brake": "Down / Key 7 (Reverse / Brake)",
      "handbrake": "Space / Key 0 (Handbrake Slide)"
    },
    "package": "games/glimmerati.zip.gz",
    "sizeMb": 48.4
  },
  {
    "id": "theone",
    "title": "THE ONE",
    "genre": "3D Fighting",
    "year": "2005",
    "developer": "Digital Legends",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521353,
    "appDir": "system/Apps/6R58",
    "controls": {
      "type": "fighter",
      "move": "Arrow Keys / WASD (Move & Evade)",
      "punch": "Key 5 / J (Punch)",
      "kick": "Key 7 / K (Kick)",
      "block": "Key 0 / Space (Block / Guard)",
      "special": "Key 1 / L (Signature Combo)"
    },
    "package": "games/theone.zip.gz",
    "sizeMb": 18.4
  },
  {
    "id": "ghostrecon",
    "title": "Ghost Recon: Jungle Storm",
    "genre": "Tactical Shooter",
    "year": "2004",
    "developer": "Gameloft / Ubisoft",
    "is3D": true,
    "hasMouseLook": true,
    "uid": 270521328,
    "appDir": "System/Apps/6RAT",
    "controls": {
      "type": "fps",
      "move": "WASD / Keys 2,8,4,6 (Move & Strafe)",
      "look": "Mouse Look / D-Pad (Aim Crosshair)",
      "shoot": "Left Click / Space / Key 5 (Fire)",
      "aim": "Right Click / F / Key 7 (Sniper Zoom)",
      "grenade": "E / G / Key 1 (Throw Grenade)",
      "squad": "Q / Key 3 (Switch Gun / Operative)"
    },
    "package": "games/ghostrecon.zip.gz",
    "sizeMb": 12.2
  },
  {
    "id": "alienfront",
    "title": "Alien Front",
    "genre": "3D Action",
    "year": "2004",
    "developer": "Sega",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521311,
    "appDir": "System/Apps/AF",
    "controls": {
      "type": "tank3d",
      "move": "Arrow Keys / WASD (Tank Drive & Rotate)",
      "fire": "Key 5 / Space (Main Cannon)",
      "special": "Key 7 / Enter (Special Weapon)"
    },
    "package": "games/alienfront.zip.gz",
    "sizeMb": 5.8
  },
  {
    "id": "virtuacop",
    "title": "Virtua Cop",
    "genre": "3D Shooter",
    "year": "2004",
    "developer": "Sega",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270540742,
    "appDir": "System/Apps/VCop",
    "controls": {
      "type": "shooter",
      "aim": "Arrow Keys / WASD (Move Crosshair)",
      "shoot": "Key 5 / Space / Left Click (Shoot Target)",
      "reload": "Key 7 / R (Reload Gun)"
    },
    "package": "games/virtuacop.zip.gz",
    "sizeMb": 3.4
  },
  {
    "id": "virtuatennis",
    "title": "Virtua Tennis",
    "genre": "3D Sports",
    "year": "2003",
    "developer": "Hitmaker / Sega",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270514308,
    "appDir": "System/Apps/VirtuaTennis",
    "controls": {
      "type": "sports",
      "move": "Arrow Keys / WASD (Move Player)",
      "topspin": "Key 5 / Space (Topspin / Serve)",
      "slice": "Key 7 / J (Slice / Lob)"
    },
    "package": "games/virtuatennis.zip.gz",
    "sizeMb": 8.7
  },
  {
    "id": "spiderman2",
    "title": "Spider-Man 2",
    "genre": "3D Action",
    "year": "2004",
    "developer": "Activision",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521318,
    "appDir": "System/Apps/6R43",
    "controls": {
      "type": "action",
      "move": "Arrow Keys / WASD (Move & Crawl)",
      "jump": "Key 5 / Space (Jump / Web-Swing)",
      "punch": "Key 7 / J (Punch / Kick)",
      "web": "Key 1 / K (Web Shooter)"
    },
    "package": "games/spiderman2.zip.gz",
    "sizeMb": 20.4
  },
  {
    "id": "pocketkingdom",
    "title": "Pocket Kingdom: Own the World",
    "genre": "RPG / Strategy",
    "year": "2004",
    "developer": "Sega",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270521309,
    "appDir": "system/apps/6RAH",
    "controls": {
      "type": "rpg",
      "cursor": "Arrow Keys / WASD (Cursor & Navigation)",
      "select": "Key 5 / Enter (Select / Confirm)",
      "cancel": "Key 7 / Esc (Cancel / Back)",
      "menu": "SoftKeys (Kingdom Management)"
    },
    "package": "games/pocketkingdom.zip.gz",
    "sizeMb": 9.9
  },
  {
    "id": "pathwaytoglory",
    "title": "Pathway to Glory",
    "genre": "Tactical Strategy",
    "year": "2004",
    "developer": "RedLynx / Nokia",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521336,
    "appDir": "System/Apps/6RAJ",
    "controls": {
      "type": "tactics",
      "cursor": "Arrow Keys / WASD (Pan Camera & Aim)",
      "action": "Key 5 / Space (Select Unit / Action)",
      "mode": "Key 7 / Enter (Switch Movement/Aim)",
      "inventory": "Key 1 / Key 3 (Weapons & Items)"
    },
    "package": "games/pathwaytoglory.zip.gz",
    "sizeMb": 13.2
  },
  {
    "id": "highseize",
    "title": "High Seize",
    "genre": "Tactical Strategy",
    "year": "2005",
    "developer": "RedLynx / Nokia",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521352,
    "appDir": "System/Apps/6R36",
    "controls": {
      "type": "tactics",
      "cursor": "Arrow Keys / WASD (Map Navigation)",
      "confirm": "Key 5 / Space (Select / Move Ship)",
      "fire": "Key 7 / Enter (Fire Cannons / Attack)"
    },
    "package": "games/highseize.zip.gz",
    "sizeMb": 23.6
  },
  {
    "id": "wormsworldparty",
    "title": "Worms World Party",
    "genre": "Turn-Based Strategy",
    "year": "2005",
    "developer": "Team17 / THQ",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270521331,
    "appDir": "System/Apps/6r39",
    "controls": {
      "type": "tactics",
      "move": "Arrow Keys (Walk & Aim Weapon)",
      "jump": "Key 5 / Enter (Jump Worm)",
      "fire": "Space / Key 0 (Hold for Weapon Power)",
      "weapons": "Key 7 / W (Weapons Arsenal Menu)"
    },
    "package": "games/wormsworldparty.zip.gz",
    "sizeMb": 19.3
  },
  {
    "id": "bomberman",
    "title": "BomberMan",
    "genre": "Arcade",
    "year": "2004",
    "developer": "Hudson Soft",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270521301,
    "appDir": "system/apps/6R29",
    "controls": {
      "type": "arcade",
      "move": "Arrow Keys / WASD (Move Bomber)",
      "bomb": "Space / Key 5 (Plant Bomb)",
      "detonate": "Key 7 / Enter (Remote Detonate)"
    },
    "package": "games/bomberman.zip.gz",
    "sizeMb": 9.7
  },
  {
    "id": "kingoffighters",
    "title": "The King of Fighters Extreme",
    "genre": "Fighting",
    "year": "2005",
    "developer": "SNK Playmore",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270521337,
    "appDir": "System/apps/6R33",
    "controls": {
      "type": "fighter",
      "move": "Arrow Keys / WASD (Move & Jump)",
      "lightpunch": "Key 5 / J (Light Punch)",
      "heavypunch": "Key 1 / U (Heavy Punch)",
      "lightkick": "Key 7 / K (Light Kick)",
      "heavykick": "Key 3 / I (Heavy Kick)"
    },
    "package": "games/kingoffighters.zip.gz",
    "sizeMb": 16.5
  },
  {
    "id": "wweaftershock",
    "title": "WWE Aftershock",
    "genre": "3D Sports",
    "year": "2005",
    "developer": "Exient / THQ",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521332,
    "appDir": "System/Apps/6RAA",
    "controls": {
      "type": "sports",
      "move": "Arrow Keys / WASD (Ring Movement)",
      "strike": "Key 5 / J (Strike / Punch)",
      "grapple": "Key 7 / K (Grapple / Slam)",
      "run": "Key 1 / Space (Irish Whip / Run)"
    },
    "package": "games/wweaftershock.zip.gz",
    "sizeMb": 11.2
  },
  {
    "id": "fifa2005",
    "title": "FIFA Football 2005",
    "genre": "3D Sports",
    "year": "2004",
    "developer": "EA Sports",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521347,
    "appDir": "SYSTEM/Apps/6R53",
    "controls": {
      "type": "sports",
      "move": "Arrow Keys / WASD (Run & Dribble)",
      "pass": "Key 5 / Space (Short Pass / Tackle)",
      "shoot": "Key 7 / Enter (Shoot on Goal / Slide)",
      "sprint": "Key 1 / Shift (Sprint)"
    },
    "package": "games/fifa2005.zip.gz",
    "sizeMb": 8.6
  },
  {
    "id": "motogp",
    "title": "MotoGP",
    "genre": "3D Racing",
    "year": "2003",
    "developer": "THQ",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270513566,
    "appDir": "system/apps/MotoGP",
    "controls": {
      "type": "racing",
      "steer": "Left / Right (Lean Bike)",
      "gas": "Up / Key 5 (Full Throttle)",
      "brake": "Down / Key 7 (Front & Rear Brake)"
    },
    "package": "games/motogp.zip.gz",
    "sizeMb": 6.4
  },
  {
    "id": "stuntcar",
    "title": "Stuntcar Extreme",
    "genre": "3D Racing",
    "year": "2004",
    "developer": "Fathammer",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270504097,
    "appDir": "system/apps/SCE",
    "controls": {
      "type": "racing",
      "steer": "Left / Right (Steer)",
      "gas": "Up / Key 5 (Gas)",
      "brake": "Down / Key 7 (Brake / Reverse)",
      "nitro": "Space / Key 0 (Nitro Turbo)"
    },
    "package": "games/stuntcar.zip.gz",
    "sizeMb": 3.0
  },
  {
    "id": "snakes",
    "title": "Snakes",
    "genre": "3D Arcade",
    "year": "2005",
    "developer": "Iomo / Nokia",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521335,
    "appDir": "System/Apps/6R45",
    "controls": {
      "type": "arcade",
      "steer": "Arrow Keys / WASD (Turn Snake 3D)",
      "boost": "Space / Key 5 (Speed Boost)"
    },
    "package": "games/snakes.zip.gz",
    "sizeMb": 0.9
  },
  {
    "id": "requiemofhell",
    "title": "Requiem of Hell",
    "genre": "3D Action RPG",
    "year": "2004",
    "developer": "Digital-Red / Nokia",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521303,
    "appDir": "System/Apps/6r23",
    "controls": {
      "type": "rpg",
      "move": "Arrow Keys / WASD (Run in 8 directions)",
      "attack": "Key 5 / Space (Melee Attack)",
      "magic": "Key 7 / Enter (Cast Spell)",
      "dodge": "Key 0 / Shift (Evade / Roll)"
    },
    "package": "games/requiemofhell.zip.gz",
    "sizeMb": 12.8
  },
  {
    "id": "rifts",
    "title": "Rifts: Promise of Power",
    "genre": "RPG / Strategy",
    "year": "2005",
    "developer": "Backbone Entertainment",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521330,
    "appDir": "System/Apps/6r49",
    "controls": {
      "type": "tactics",
      "cursor": "Arrow Keys / WASD (Tactical Grid)",
      "select": "Key 5 / Space (Action / Attack)",
      "skills": "Key 7 / Enter (Abilities / Spells)"
    },
    "package": "games/rifts.zip.gz",
    "sizeMb": 24.1
  },
  {
    "id": "theroots",
    "title": "The Roots: Gates of Chaos",
    "genre": "3D Action RPG",
    "year": "2005",
    "developer": "Tannhauser Gate",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521343,
    "appDir": "System/Apps/6R55",
    "controls": {
      "type": "rpg",
      "move": "Arrow Keys / WASD (Move Character)",
      "attack": "Key 5 / Space (Slash / Strike)",
      "magic": "Key 7 / Enter (Magic Spell)",
      "potion": "Key 1 / Key 3 (Heal / Items)"
    },
    "package": "games/theroots.zip.gz",
    "sizeMb": 27.7
  },
  {
    "id": "warhammer",
    "title": "Warhammer 40,000: Glory in Death",
    "genre": "Turn-Based Strategy",
    "year": "2006",
    "developer": "Razorback Developments / THQ",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270521383,
    "appDir": "System/Apps/6R92",
    "controls": {
      "type": "tactics",
      "cursor": "Arrow Keys / WASD (Grid Move)",
      "select": "Key 5 / Space (Select / Attack)",
      "endturn": "Key 7 / Enter (End Phase)"
    },
    "package": "games/warhammer.zip.gz",
    "sizeMb": 24.0
  },
  {
    "id": "xmen",
    "title": "X-Men Legends",
    "genre": "3D Action RPG",
    "year": "2005",
    "developer": "Barking Lizards / Activision",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521342,
    "appDir": "System/Apps/6R54",
    "controls": {
      "type": "rpg",
      "move": "Arrow Keys / WASD (Squad Movement)",
      "attack": "Key 5 / Space (Punch / Strike)",
      "mutant": "Key 7 / Enter (Mutant Power)",
      "switch": "Key 1 / Key 3 (Switch Hero)"
    },
    "package": "games/xmen.zip.gz",
    "sizeMb": 28.5
  },
  {
    "id": "xmen2",
    "title": "X-Men Legends II: Rise of Apocalypse",
    "genre": "3D Action RPG",
    "year": "2005",
    "developer": "Barking Lizards / Activision",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521385,
    "appDir": "System/Apps/6R94",
    "controls": {
      "type": "rpg",
      "move": "Arrow Keys / WASD (Squad Movement)",
      "attack": "Key 5 / Space (Punch / Strike)",
      "mutant": "Key 7 / Enter (Mutant Power)",
      "switch": "Key 1 / Key 3 (Switch Hero)"
    },
    "package": "games/xmen2.zip.gz",
    "sizeMb": 25.2
  },
  {
    "id": "xanadu",
    "title": "Xanadu Next",
    "genre": "Action RPG",
    "year": "2005",
    "developer": "Nihon Falcom / Nokia",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521338,
    "appDir": "System/Apps/6R56",
    "controls": {
      "type": "rpg",
      "move": "Arrow Keys / WASD (Dungeon Exploration)",
      "attack": "Key 5 / Space (Sword Strike)",
      "spell": "Key 7 / Enter (Guardian Spell)",
      "potion": "Key 0 / Shift (Quick Potion)"
    },
    "package": "games/xanadu.zip.gz",
    "sizeMb": 10.5
  },
  {
    "id": "civilization",
    "title": "Civilization",
    "genre": "Turn-Based Strategy",
    "year": "2006",
    "developer": "Grip Entertainment / Atari",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270521386,
    "appDir": "System/Apps/6R69",
    "controls": {
      "type": "tactics",
      "cursor": "Arrow Keys / WASD (Navigate Map)",
      "select": "Key 5 / Space (Move Unit / Select City)",
      "menu": "Key 7 / Enter (Civilization Advisor)"
    },
    "package": "games/civilization.zip.gz",
    "sizeMb": 7.6
  },
  {
    "id": "catan",
    "title": "Catan: The First Island",
    "genre": "Board Game",
    "year": "2005",
    "developer": "Gameloft / Capcom",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270521339,
    "appDir": "System/Apps/6R46",
    "controls": {
      "type": "board",
      "cursor": "Arrow Keys (Board Hex Navigation)",
      "roll": "Key 5 / Space (Roll Dice / Build)",
      "trade": "Key 7 / Enter (Trade Resources)"
    },
    "package": "games/catan.zip.gz",
    "sizeMb": 6.6
  },
  {
    "id": "operationshadow",
    "title": "OPERATION SHADOW",
    "genre": "Tactical Action",
    "year": "2004",
    "developer": "Torus Games / Nokia",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521302,
    "appDir": "system/apps/6R22",
    "controls": {
      "type": "action",
      "move": "Arrow Keys / WASD (Drive & Steer)",
      "fire": "Key 5 / Space (Main Gun)",
      "missile": "Key 7 / Enter (Heavy Rockets)"
    },
    "package": "games/operationshadow.zip.gz",
    "sizeMb": 12.0
  },
  {
    "id": "payload",
    "title": "Payload",
    "genre": "3D Tactical Combat",
    "year": "2005",
    "developer": "Torus Games",
    "is3D": true,
    "hasMouseLook": false,
    "uid": 270521425,
    "appDir": "system/Apps/6R64",
    "controls": {
      "type": "action",
      "move": "Arrow Keys / WASD (Hovercraft Control)",
      "fire": "Key 5 / Space (Blaster)",
      "payload": "Key 7 / Enter (Drop Cargo / EMP)"
    },
    "package": "games/payload.zip.gz",
    "sizeMb": 15.4
  },
  {
    "id": "puyopop",
    "title": "Puyo Pop",
    "genre": "Puzzle",
    "year": "2003",
    "developer": "Sonic Team / Sega",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270514309,
    "appDir": "System/APPS/Puyo",
    "controls": {
      "type": "puzzle",
      "move": "Arrow Keys (Move & Soft Drop)",
      "rotLeft": "Key 5 / Z / Space (Rotate Left)",
      "rotRight": "Key 7 / X / Enter (Rotate Right)"
    },
    "package": "games/puyopop.zip.gz",
    "sizeMb": 1.1
  },
  {
    "id": "puzzlebobble",
    "title": "Puzzle Bobble VS",
    "genre": "Puzzle",
    "year": "2003",
    "developer": "Taito",
    "is3D": false,
    "hasMouseLook": false,
    "uid": 270514891,
    "appDir": "System/Apps/PuzzleBobbleVS",
    "controls": {
      "type": "puzzle",
      "aim": "Left / Right (Aim Pointer)",
      "shoot": "Space / Key 5 / Key 7 (Fire Bubble)"
    },
    "package": "games/puzzlebobble.zip.gz",
    "sizeMb": 2.4
  }
];

// Determine active game from URL query or localStorage
const urlParams = new URLSearchParams(window.location.search);
const requestedGameId = urlParams.get('game') || localStorage.getItem('ngage-selected-game') || 'shadowkey';
let currentGame = CATALOG.find(g => g.id === requestedGameId) || CATALOG[0];

// Mouse look sensitivity presets
const LOOK_SPEED_PRESETS = {
  '1x': { sens: 1.2, maxCap: 500, drainBase: 90, drainFactor: 0.8 },
  '2x': { sens: 2.2, maxCap: 950, drainBase: 130, drainFactor: 1.0 },
  '3x': { sens: 3.5, maxCap: 1500, drainBase: 180, drainFactor: 1.2 }
};
let currentLookSpeed = localStorage.getItem('shadowkey-lookspeed') || '2x';

function log(value) {
  const text = String(value);
  if (/\[perf\]|\[jit\]|NULL\.wav|dyncom yielded/.test(text)) return;
  lines.push(text); if (lines.length > 50) lines.shift();
  if ($('log')) $('log').textContent = lines.join('\n');
}

function progress(value, text) {
  if ($('progress')) { $('progress').hidden = false; $('progress').value = value; }
  if ($('overlay-text')) $('overlay-text').textContent = text;
  if ($('status')) $('status').textContent = text;
}

function fail(error) {
  running = false;
  booting = false;
  if ($('overlay')) $('overlay').hidden = false;
  document.querySelectorAll('[data-scan]').forEach(button => { button.disabled = true; });
  if ($('overlay-title')) $('overlay-title').textContent = 'Unable to start ' + (currentGame?.title || 'Game');
  if ($('overlay-text')) $('overlay-text').textContent = String(error?.message || error);
  if ($('status')) $('status').textContent = 'Stopped';
  if ($('progress')) $('progress').hidden = true;
  if ($('start')) {
    $('start').hidden = false;
    $('start').disabled = false;
    $('start').textContent = 'Reload and retry';
    $('start').onclick = () => location.reload();
  }
  log(error?.stack || error);
}

function call(name, ret = null, types = [], args = []) { return mod.ccall(name, ret, types, args); }

function sync(populate = false) {
  if (syncing) return syncing;
  const op = new Promise((resolve, reject) => {
    try {
      mod.FS.syncfs(populate, e => e ? reject(e) : resolve());
    } catch (err) {
      reject(err);
    }
  });
  const guarded = populate
    ? Promise.race([
        op.catch(err => { log('IDBFS populate warning: ' + err); }),
        new Promise(resolve => setTimeout(() => { log('IDBFS populate timeout, proceeding'); resolve(); }, 3500))
      ])
    : op;
  syncing = guarded.finally(() => { syncing = null; });
  return syncing;
}

async function persist() {
  if (!mod) return;
  try {
    await sync();
    if (window.__NGAGE_LOCAL_DISK_SAVES && currentGame) {
      const files = saveFiles();
      if (files.length) {
        await fetch(`/api/saves/${encodeURIComponent(currentGame.id)}`, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({format: 'ngage-game-saves', game: currentGame.id, version: 1, files})
        }).catch(() => {});
      }
    }
  } catch (e) {
    if ($('message')) $('message').textContent = 'Browser storage could not be updated. Export saves to keep a backup.';
    log(e);
  }
}

function loadScript() {
  const existing = window.createEKA2L1Module || globalThis.createEKA2L1Module || (typeof createEKA2L1Module !== 'undefined' ? createEKA2L1Module : null);
  if (typeof existing === 'function') {
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'eka2l1.js?v=32';
    script.onload = () => {
      setTimeout(resolve, 20);
    };
    script.onerror = () => reject(new Error('The emulator download failed. Reload to retry.'));
    document.head.append(script);
  });
}

let fsCaseCache = new Map();
function resolveFsCasePath(fullPath) {
  const parts = fullPath.split('/').filter(Boolean);
  let cur = '';
  for (let i = 0; i < parts.length; i++) {
    const seg = parts[i];
    const parent = cur || '/';
    let map = fsCaseCache.get(parent);
    if (!map) {
      map = new Map();
      try {
        for (const ent of mod.FS.readdir(parent)) {
          if (ent !== '.' && ent !== '..') map.set(ent.toLowerCase(), ent);
        }
      } catch (e) {}
      fsCaseCache.set(parent, map);
    }
    const low = seg.toLowerCase();
    let matched = map.get(low);
    if (!matched) {
      matched = seg;
      map.set(low, seg);
    }
    cur += '/' + matched;
  }
  return cur;
}

function extract(bytes, isSystem = false) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let p = 0, count = 0;
  while (p + 30 <= bytes.length && view.getUint32(p, true) === 0x04034b50) {
    const size = view.getUint32(p + 18, true), n = view.getUint16(p + 26, true), extra = view.getUint16(p + 28, true);
    const name = new TextDecoder().decode(bytes.subarray(p + 30, p + 30 + n));
    const start = p + 30 + n + extra, end = start + size;
    if (view.getUint16(p + 8, true) !== 0 || end > bytes.length || !name || name.split('/').some(x => x === '..') || name.startsWith('/') || name.includes('\\')) throw new Error('Invalid game package.');
    if (name.endsWith('/')) {
      const dirPath = resolveFsCasePath('/eka2l1/' + name.slice(0, -1));
      mod.FS.mkdirTree(dirPath);
      p = end; count++;
      continue;
    }
    const rawPath = '/eka2l1/' + name;
    const parentResolved = resolveFsCasePath(rawPath.slice(0, rawPath.lastIndexOf('/')));
    mod.FS.mkdirTree(parentResolved);
    const finalPath = resolveFsCasePath(parentResolved + '/' + rawPath.slice(rawPath.lastIndexOf('/') + 1));
    const isDriveC = name.toLowerCase().startsWith('drives/c/');
    if (!(isDriveC && mod.FS.analyzePath(finalPath).exists)) {
      mod.FS.writeFile(finalPath, bytes.subarray(start, end));
    }
    p = end; count++;
  }
  if (isSystem && !mod.FS.analyzePath(resolveFsCasePath('/eka2l1/roms/rh-29/SYM.ROM')).exists) {
    throw new Error('N-Gage system firmware is missing or incomplete.');
  }
  return count;
}

function saveFiles() {
  const result = [];
  const appPrefix = currentGame ? (currentGame.appDir || '').toLowerCase() + '/' : 'system/apps/6r51/';
  function visit(path) {
    for (const name of mod.FS.readdir(path)) {
      if (name === '.' || name === '..') continue;
      const child = path + '/' + name, st = mod.FS.stat(child);
      if (mod.FS.isDir(st.mode)) visit(child);
      else if (child.slice(SAVE_ROOT.length + 1).toLowerCase().startsWith(appPrefix)) {
        const bytes = mod.FS.readFile(child);
        let binary = '';
        for (let i = 0; i < bytes.length; i += 8192) binary += String.fromCharCode(...bytes.subarray(i, i + 8192));
        result.push({path: child.slice(SAVE_ROOT.length + 1), data: btoa(binary)});
      }
    }
  }
  if (mod && mod.FS && mod.FS.analyzePath(SAVE_ROOT).exists) visit(SAVE_ROOT);
  return result;
}

function exportSaves(suffix = '') {
  const slug = currentGame ? currentGame.id : 'ngage';
  const blob = new Blob([JSON.stringify({format: 'ngage-game-saves', game: slug, version: 1, files: saveFiles()})], {type: 'application/json'});
  const link = document.createElement('a'), url = URL.createObjectURL(blob);
  link.href = url;
  link.download = `${slug}-saves${suffix}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

if ($('import')) {
  $('import').addEventListener('change', async e => {
    try {
      const file = e.target.files[0]; if (!file) return;
      if (file.size > 16 * 1024 * 1024) throw new Error('The save file is too large.');
      const data = JSON.parse(await file.text());
      if (!Array.isArray(data?.files)) throw new Error('Unrecognized save-file format.');
      imported = data.files;
      if ($('message')) $('message').textContent = 'Saves selected. Start or reload the game to apply.';
    } catch (err) {
      if ($('message')) $('message').textContent = 'The save file could not be read: ' + err.message;
    }
  });
}

function initDisplayOptions() {
  const savedScale = localStorage.getItem('shadowkey-scale') || '3x';
  const savedFilter = localStorage.getItem('shadowkey-filter') || 'sharp';
  const savedSpeed = localStorage.getItem('shadowkey-lookspeed') || '2x';
  setScale(savedScale);
  setFilter(savedFilter);
  setLookSpeed(savedSpeed);

  document.querySelectorAll('[data-scale]').forEach(btn => {
    btn.onclick = () => setScale(btn.dataset.scale);
  });
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.onclick = () => setFilter(btn.dataset.filter);
  });
  document.querySelectorAll('[data-speed]').forEach(btn => {
    btn.onclick = () => setLookSpeed(btn.dataset.speed);
  });

  applyGameProfile(currentGame);
  initLibrary();

  if (window.location.protocol === 'file:') {
    if ($('overlay-text')) {
      $('overlay-text').innerHTML = 'To play locally on macOS, double-click <strong>Launch N-Gage Arcade</strong> inside your <strong>N-Gage Arcade</strong> folder (browsers block WebAssembly when opening <code>index.html</code> directly).';
    }
    if ($('start')) {
      $('start').textContent = 'Waiting for Local Launcher…';
    }
    setInterval(() => {
      fetch('http://localhost:8792/api/health', { mode: 'cors', cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .then(d => {
          if (d && d.service === 'ngage-local-arcade') {
            window.location.replace('http://localhost:8792/' + (window.location.search || ''));
          }
        })
        .catch(() => {});
    }, 1500);
    return;
  }

  // Auto-boot immediately on Local Desktop Server OR when picking a game from the Library!
  const isLocalServer = location.hostname === 'localhost' || location.hostname === '127.0.0.1';
  if (isLocalServer || urlParams.get('autostart') === '1') {
    startBoot();
  }
}

function setLookSpeed(speed) {
  if (!LOOK_SPEED_PRESETS[speed]) speed = '2x';
  currentLookSpeed = speed;
  document.querySelectorAll('[data-speed]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.speed === speed);
  });
  localStorage.setItem('shadowkey-lookspeed', speed);
}

function setScale(scale) {
  const canvas = $('canvas');
  if (!canvas) return;
  canvas.classList.remove('scale-2x', 'scale-3x', 'scale-4x', 'scale-fit');
  canvas.classList.add('scale-' + scale);
  document.querySelectorAll('[data-scale]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.scale === scale);
  });
  localStorage.setItem('shadowkey-scale', scale);
}

function setFilter(filter) {
  const canvas = $('canvas');
  const crt = $('crt-overlay');
  if (!canvas) return;
  canvas.classList.remove('filter-sharp', 'filter-smooth');
  canvas.classList.add(filter === 'smooth' ? 'filter-smooth' : 'filter-sharp');
  if (crt) crt.hidden = (filter !== 'crt');
  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filter);
  });
  localStorage.setItem('shadowkey-filter', filter);
}

function applyGameProfile(game) {
  document.title = `${game.title} — Nokia N-Gage Web Arcade`;
  if ($('game-title')) $('game-title').textContent = game.title;
  if ($('game-eyebrow')) $('game-eyebrow').textContent = `${game.developer || 'Nokia'} · ${game.genre} · ${game.year || ''}`;
  if ($('overlay-title')) $('overlay-title').textContent = game.title;
  if ($('overlay-text')) $('overlay-text').textContent = `WebAssembly emulation of ${game.title} with dynamic controls and local saves. Click below to launch.`;

  // Update cover and metadata
  if ($('overlay-cover')) {
    $('overlay-cover').src = `covers/${game.id}.jpg`;
    $('overlay-cover').alt = `${game.title} Official Nokia N-Gage Box Art`;
  }
  if ($('info-cover')) {
    $('info-cover').src = `covers/${game.id}.jpg`;
    $('info-cover').alt = `${game.title} Box Art`;
    $('info-cover').onerror = () => { $('info-cover').src = 'cover.jpg'; };
  }
  if ($('info-title')) $('info-title').textContent = game.title;
  if ($('info-developer')) $('info-developer').textContent = game.developer || 'N-Gage Studio';
  if ($('info-genre')) $('info-genre').textContent = game.genre;
  if ($('info-year')) $('info-year').textContent = game.year || '2004';
  if ($('info-3d')) $('info-3d').textContent = game.is3D ? 'Yes (Full 3D)' : '2D / Isometric';
  if ($('info-size')) $('info-size').textContent = `${game.sizeMb || '12.0'} MB`;

  // Mouse look button & badges
  const mouselookBtn = $('mouselook');
  const lookspeedGroup = $('lookspeed-group');
  const mouselookBadge = $('mouselook-badge');
  const crosshair = $('mouse-crosshair');
  if (mouselookBtn) {
    mouselookBtn.hidden = !game.hasMouseLook;
    mouselookBtn.disabled = !game.hasMouseLook;
  }
  if (lookspeedGroup) lookspeedGroup.hidden = !game.hasMouseLook;
  if (!game.hasMouseLook) {
    if (mouselookBadge) mouselookBadge.hidden = true;
    if (crosshair) crosshair.hidden = true;
  }

  if ($('hud-game-label')) $('hud-game-label').textContent = game.title;
  const hasTouchLook = Boolean(game.hasMouseLook || game.id === 'splintercellct' || game.id === 'ghostrecon');
  if ($('touchlook-hint')) {
    const isCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    $('touchlook-hint').hidden = !(isCoarse && hasTouchLook);
    if ($('touchlook-hint') && isCoarse && hasTouchLook) {
      $('touchlook-hint').textContent = game.id === 'splintercellct' ? '👆 Drag screen to rotate 3D camera' : '👆 Drag screen to aim 360°';
    }
  }

  // Contextual guide cards (strictly matched per title so sports/racing/tactics never leak inaccurate tips)
  const prof = getGameProfile(game);
  if ($('cheat-menu-card')) $('cheat-menu-card').hidden = (game.id !== 'shadowkey');
  if ($('pinball-guide-card')) $('pinball-guide-card').hidden = (game.id !== 'milehighpinball');
  if ($('racing-guide-card')) $('racing-guide-card').hidden = !['asphalt', 'asphalt2', 'glimmerati', 'stuntcar'].includes(game.id);
  if ($('stealth-guide-card')) $('stealth-guide-card').hidden = !['splintercellct', 'splintercell'].includes(game.id);
  if ($('fighter-guide-card')) $('fighter-guide-card').hidden = !['kingoffighters', 'theone'].includes(game.id);
  if ($('sports-guide-card')) $('sports-guide-card').hidden = !['tonyhawk', 'ssx'].includes(game.id);
  if ($('tactics-guide-card')) $('tactics-guide-card').hidden = !['pathwaytoglory', 'highseize', 'warhammer', 'rifts', 'civilization'].includes(game.id);
  if ($('mouselook-guide-card')) $('mouselook-guide-card').hidden = !game.hasMouseLook;
  if (game.hasMouseLook && $('mouselook-action-line') && prof.primary && prof.tertiary && prof.secondary) {
    $('mouselook-action-line').innerHTML = `<strong>Mouse Buttons:</strong> Left Click for <strong>${prof.primary[1]}</strong>; Right Click for <strong>${prof.tertiary[1]}</strong>; Middle Click for <strong>${prof.secondary[1]}</strong>`;
  }

  updateControlsTable(game);
  updateQuickBar(game);
  updateControlsDeck(game);
}


// ============================================================================
// Bespoke Per-Game Control Profiles for All 51 Nokia N-Gage Titles
// Scan codes: Up=16, Down=17, Left=14, Right=15, OK=167, SoftL=164, SoftR=165
// Keypad: 0=48, 1=49, 2=50, 3=51, 4=52, 5=53, 6=54, 7=55, 8=56, 9=57, *=133, #=127
// ============================================================================
const PER_GAME_PROFILES = {
  shadowkey: {
    layout: 'fps3d',
    primary: [53, '⚔️ Attack', 'Attack / Primary (Left Click / Space / 5)'],
    secondary: [51, '✋ Use', 'Interact / Open / Talk (E / 3)'],
    tertiary: [55, '✨ Spell', 'Cast Active Spell (Right Click / F / 7)'],
    lookScans: { left: 14, right: 15, up: 50, down: 56 },
    aimUpBtn: [50, '🎯 Aim ▲', 'Look Up (I / Key 2)'],
    aimDownBtn: [56, '🎯 Aim ▼', 'Look Down (K / Key 8)'],
    mouseLockStrafeAD: true,
    quick: [[164,'📜 Menu','System & Cheat Menu (Esc / Q)'],[127,'🎒 Inv','Character & Inventory (# / Tab)'],[57,'🗺️ Map','Map & Quest Log (M / 9)'],[48,'⚔️ Swap','Cycle Right / Gear (R / 0)'],[133,'🧪 Cycle ◀','Cycle Left / Quick Slot (T / *)']],
    numpad: {'1':'Jump','2':'Look ▲','3':'Use','4':'Strafe L','5':'Attack','6':'Strafe R','7':'Spell','8':'Look ▼','9':'Map','*':'Cycle ◀','0':'Cycle ▶','#':'Char/Inv'},
    keys: {'w':16,'s':17,'a':14,'d':15,'j':14,'l':15,',':52,'.':54,'[':52,']':54,'i':50,'k':56,' ':53,'e':51,'f':55,'z':49,'c':127,'Tab':127,'m':57,'r':48,'t':133,'q':164},
    rows: [
      ['Attack / Weapon', '<kbd>Left Click</kbd> or <kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Cast Active Spell', '<kbd>Right Click</kbd> or <kbd>F</kbd> <span style="font-size:10px;color:#caaeff;">(Key 7)</span>'],
      ['Interact / Open / Talk', '<kbd>E</kbd> <span style="font-size:10px;color:#68d391;">(Key 3 · Return ↵ Menu OK)</span>'],
      ['Walk & Turn (D-Pad)', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd> (Move & Turn)'],
      ['Strafe Left / Right', '<kbd>4</kbd>/<kbd>6</kbd> or <kbd>,</kbd>/<kbd>.</kbd> <span style="font-size:10px;color:#8c97ad;">(A/D in Mouse Look)</span>'],
      ['Look Up & Down / Jump', '<kbd>I</kbd>/<kbd>K</kbd> Pitch (2/8) · <kbd>Z</kbd> Jump (1) · <kbd>M</kbd> Map (9)'],
      ['Cycle Slots / Menu', '<kbd>T</kbd> Cycle ◀ (*) · <kbd>R</kbd> Cycle ▶ (0) · <kbd>Q</kbd>/<kbd>Esc</kbd> Menu']
    ]
  },
  callofduty: {
    layout: 'fps3d',
    primary: [53, '🔫 Fire', 'Fire Weapon (Left Click / Space / 5)'],
    secondary: [51, '🦘 Jump/Use', 'Jump / Stand / Action (E / Z / 3)'],
    tertiary: [55, '🎯 ADS Zoom', 'Toggle Aim Down Sights (Right Click / F / 7)'],
    lookScans: { left: 14, right: 15, up: 50, down: 56 },
    aimUpBtn: [50, '🎯 Aim ▲', 'Pitch Up (I / Key 2)'],
    aimDownBtn: [56, '🎯 Aim ▼', 'Pitch Down (K / Key 8)'],
    mouseLockStrafeAD: true,
    quick: [[164,'📜 Menu','Mission Pause Menu (Esc)'],[57,'🔄 Reload','Reload Weapon (R / 9)'],[55,'🎯 Zoom','Aim Down Sights (Right Click / F / 7)'],[133,'🔫 Weapon','Next Weapon (Q / *)'],[48,'🪖 Stance','Crouch / Prone (C / 0)']],
    numpad: {'1':'Melee','2':'Pitch ▲','3':'Jump/Use','4':'Strafe L','5':'Shoot','6':'Strafe R','7':'ADS Zoom','8':'Pitch ▼','9':'Reload','*':'Next Gun','0':'Stance','#':'Map'},
    keys: {'w':16,'s':17,'a':14,'d':15,'j':14,'l':15,',':52,'.':54,'[':52,']':54,'i':50,'k':56,' ':53,'e':51,'z':51,'r':57,'f':55,'g':49,'v':49,'q':133,'c':48,'Tab':127,'m':127},
    rows: [
      ['Fire Weapon', '<kbd>Left Click</kbd> or <kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Aim Down Sights (Zoom)', '<kbd>Right Click</kbd> or <kbd>F</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>'],
      ['Reload / Next Weapon', '<kbd>R</kbd> Reload (Key 9) · <kbd>Q</kbd> Next Weapon (Key *)'],
      ['Melee Bash / Jump / Stance', '<kbd>G</kbd> Melee (1) · <kbd>E</kbd>/<kbd>Z</kbd> Jump/Use (3) · <kbd>C</kbd> Stance (0)'],
      ['Move & Turn (D-Pad)', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd> (Move & Turn)'],
      ['Strafe Left / Right', '<kbd>4</kbd>/<kbd>6</kbd> or <kbd>,</kbd>/<kbd>.</kbd> <span style="font-size:10px;color:#8c97ad;">(A/D in Mouse Look)</span>'],
      ['Tactical Map / Menu', '<kbd>Tab</kbd> or <kbd>M</kbd> Map (#) · <kbd>Esc</kbd> Pause']
    ]
  },
  ashen: {
    layout: 'fps3d',
    primary: [53, '🔫 Fire', 'Fire Weapon (Left Click / Space / 5)'],
    secondary: [55, '🦘 Jump', 'Jump (E / Z / 7)'],
    tertiary: [133, '🔄 Reload', 'Reload Weapon (Right Click / R / *)'],
    lookScans: { left: 14, right: 15, up: 51, down: 50 },
    aimUpBtn: [51, '🎯 Aim ▲', 'Look Up (I / Key 3)'],
    aimDownBtn: [50, '🎯 Aim ▼', 'Look Down (K / Key 2)'],
    mouseLockStrafeAD: true,
    quick: [[164,'⏸ Pause','Pause Menu (Esc / L-Soft)'],[133,'🔄 Reload','Reload Weapon (R / *)'],[49,'👁️ Ghost','Toggle Ghost Vision (V / 1)'],[56,'🔫 NextGun','Next Weapon (Q / 8)'],[48,'📋 Obj','Mission Objectives (Tab / 0)']],
    numpad: {'1':'Ghost Vis','2':'Look ▼','3':'Look ▲','4':'Strafe L','5':'Fire','6':'Strafe R','7':'Jump','8':'Next Gun','9':'Prev Gun','*':'Reload','0':'Objectives','#':'Skip'},
    keys: {'w':16,'s':17,'a':14,'d':15,'j':14,'l':15,',':52,'.':54,'[':52,']':54,'i':51,'k':50,' ':53,'e':55,'z':55,'r':133,'f':133,'v':49,'q':56,'c':57,'m':48,'Tab':48},
    rows: [
      ['Fire Weapon', '<kbd>Left Click</kbd> or <kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Reload Weapon', '<kbd>R</kbd> or <kbd>Right Click</kbd> <span style="font-size:10px;color:#68d391;">(Key *)</span>'],
      ['Jump / Ghost Vision', '<kbd>E</kbd>/<kbd>Z</kbd> Jump (Key 7) · <kbd>V</kbd> Ghost Vision (Key 1)'],
      ['Cycle Weapons', '<kbd>Q</kbd> Next Weapon (Key 8) · <kbd>C</kbd> Prev Weapon (Key 9)'],
      ['Look Up / Look Down', '<kbd>Mouse Look</kbd> or <kbd>I</kbd>/<kbd>K</kbd> <span style="font-size:10px;color:#8c97ad;">(Key 3 Up / Key 2 Down)</span>'],
      ['Move & Turn (D-Pad)', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd> (Move & Turn)'],
      ['Strafe Left / Right', '<kbd>4</kbd>/<kbd>6</kbd> or <kbd>,</kbd>/<kbd>.</kbd> <span style="font-size:10px;color:#8c97ad;">(A/D in Mouse Look)</span>'],
      ['Objectives & Pause', '<kbd>Tab</kbd> Objectives (Key 0) · <kbd>Esc</kbd> Pause']
    ]
  },
  redfaction: {
    layout: 'fps3d',
    primary: [53, '🔫 Fire', 'Primary Fire (Left Click / Space / 5)'],
    secondary: [50, '🦘 Jump', 'Jump (E / Z / 2)'],
    tertiary: [55, '✋ Use/Door', 'Open Door / Switch (Right Click / F / 7)'],
    lookScans: { left: 14, right: 15, up: null, down: null },
    aimUpBtn: [49, '🔫 Prev Gun', 'Previous Weapon (Key 1)'],
    aimDownBtn: [51, '🔫 Next Gun', 'Next Weapon (Q / Key 3)'],
    mouseLockStrafeAD: true,
    quick: [[164,'📜 Menu','Pause Menu (Esc)'],[55,'✋ Use/Door','Open Door / Switch (F / 7)'],[50,'🦘 Jump','Jump (E / Z / 2)'],[49,'🔫 PrevGun','Prev Weapon (1)'],[51,'🔫 NextGun','Next Weapon (Q / 3)']],
    numpad: {'1':'Prev Gun','2':'Jump','3':'Next Gun','4':'Strafe L','5':'Fire','6':'Strafe R','7':'Use/Door','8':'Back ▼','9':'Crouch','*':'Prev','0':'Menu','#':'Map'},
    keys: {'w':16,'s':17,'a':14,'d':15,'j':14,'l':15,',':52,'.':54,'[':52,']':54,' ':53,'e':50,'z':50,'f':55,'q':51,'r':49,'c':57,'m':127,'Tab':127},
    rows: [
      ['Primary Fire', '<kbd>Left Click</kbd> or <kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Open Door / Activate Switch', '<kbd>Right Click</kbd> or <kbd>F</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>'],
      ['Jump / Switch Weapons', '<kbd>E</kbd>/<kbd>Z</kbd> Jump (2) · <kbd>Q</kbd> Next (3) · <kbd>R</kbd> Prev (1)'],
      ['Move & Turn (D-Pad)', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd> (Move & Turn)'],
      ['Strafe Left / Right', '<kbd>4</kbd>/<kbd>6</kbd> or <kbd>,</kbd>/<kbd>.</kbd> <span style="font-size:10px;color:#8c97ad;">(A/D in Mouse Look)</span>']
    ]
  },
  ghostrecon: {
    layout: 'fps3d',
    primary: [53, '🔫 Fire', 'Fire Weapon (Left Click / Space / 5)'],
    secondary: [49, '💣 Grenade', 'Throw Grenade (E / G / 1)'],
    tertiary: [55, '🔭 Zoom', 'Sniper Scope / Zoom (Right Click / F / 7)'],
    lookScans: { left: 14, right: 15, up: 16, down: 17 },
    aimUpBtn: [51, '👥 Switch', 'Switch Weapon / Soldier (Q / Key 3)'],
    aimDownBtn: [48, '🪖 Stance', 'Crouch / Prone (C / Key 0)'],
    strutLeftScan: 52,
    quick: [[164,'📜 Menu','Mission Menu (Esc)'],[55,'🔭 Scope','Sniper Zoom (Right Click / F / 7)'],[57,'🔄 Reload','Reload Weapon (R / 9)'],[51,'👥 Switch','Switch Gun / Operative (Q / 3)'],[127,'🗺️ TacMap','Tactical Command Map (M / #)']],
    numpad: {'1':'Grenade','2':'Walk ▲','3':'Switch','4':'Strafe L','5':'Fire','6':'Strafe R','7':'Scope','8':'Walk ▼','9':'Reload','*':'Orders','0':'Stance','#':'TacMap'},
    keys: {'w':50,'s':56,'a':52,'d':54,'i':16,'k':17,'j':14,'l':15,' ':53,'e':49,'g':49,'f':55,'Shift':55,'q':51,'r':57,'c':48,'m':127,'Tab':127},
    rows: [
      ['Fire Weapon', '<kbd>Left Click</kbd> or <kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Sniper Scope / Zoom', '<kbd>Right Click</kbd> or <kbd>F</kbd> or <kbd>Shift</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>'],
      ['Aim Crosshair (3D Look)', '<kbd>Mouse Look</kbd> or <kbd>D-Pad / Arrow Keys</kbd>'],
      ['Move & Strafe', '<kbd>W</kbd><kbd>S</kbd> Walk (Keys 2/8) · <kbd>A</kbd><kbd>D</kbd> Strafe (Keys 4/6)'],
      ['Grenade / Switch / Reload', '<kbd>E</kbd>/<kbd>G</kbd> Grenade (1) · <kbd>Q</kbd> Switch (3) · <kbd>R</kbd> Reload (9)'],
      ['Stance & Command Map', '<kbd>C</kbd> Crouch/Prone (0) · <kbd>M</kbd>/<kbd>Tab</kbd> Command Map (#)']
    ]
  },
  milehighpinball: {
    layout: 'pinball',
    quick: [[14,'◀ L-Flipper','Left Flipper (A / Left Shift / ←)'],[53,'▶ R-Flipper','Right Flipper / Confirm (D / Right Shift / → / 5)'],[17,'🚀 Launch','Pull Plunger / Down (Space / S / ↓)'],[57,'⚡ Power-Up','Hold Key 9 + Direction to Use Power-Up (E / 9)'],[16,'⬆ Nudge','Nudge Table Up (W / ↑)']],
    numpad: {'1':'Nudge L','2':'Nudge ▲','3':'Nudge R','4':'Left','5':'R-Flipper','6':'Right','7':'Menu/Opt','8':'Down','9':'Power-Up','*':'View','0':'Tilt','#':'Pause'},
    keys: {'a':14,'ArrowLeft':14,'ShiftLeft':14,'z':14,'d':53,'ArrowRight':53,'ShiftRight':53,'/':53,'x':53,' ':53,'ArrowDown':17,'s':17,'w':16,'ArrowUp':16,'e':57,'Enter':167,'q':164},
    rows: [
      ['Left Flipper', '<kbd>A</kbd> or <kbd>←</kbd> or <kbd>Left Shift</kbd> <span style="font-size:10px;color:var(--gold);">(D-Pad Left)</span>'],
      ['Right Flipper / Select', '<kbd>D</kbd> or <kbd>→</kbd> or <kbd>Right Shift</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Launch Ball / Confirm', '<kbd>Space</kbd> or <kbd>↓</kbd> or <kbd>Return ↵</kbd>'],
      ['Use Collected Power-Up', 'Hold <kbd>E</kbd> or <kbd>9</kbd> + Direction, then release'],
      ['Table Nudge / Pause', '<kbd>W</kbd> or <kbd>↑</kbd> Nudge · <kbd>Esc</kbd> Menu']
    ]
  },
  tombraider: {
    layout: 'quad',
    b1: [53, '🦘 Jump', 'Jump / Swim Underwater (Space / 5)'],
    b2: [52, '🔫 Action', 'Shoot / Grab Ledge / Pull Switch (E / J / 4)'],
    b3: [56, '🔫 Weapons', 'Draw / Holster Weapons (Q / K / 8)'],
    b4: [54, '🔄 Roll', '180° Quick Roll Turn (C / L / 6)'],
    quick: [[53,'🦘 Jump','Jump / Swim (Space / 5)'],[52,'🔫 Action','Shoot / Grab Ledge (E / 4)'],[56,'🔫 Weapons','Draw / Holster Pistols (Q / 8)'],[55,'🚶 Walk','Careful Walk — Prevents Ledge Fall (Shift / 7)'],[54,'🔄 Roll','180° Roll (C / 6)']],
    numpad: {'1':'Step L','2':'Look','3':'Step R','4':'Action','5':'Jump','6':'Roll','7':'Walk','8':'Weapons','9':'Flare','*':'Menu','0':'Play/Inv','#':'Ring Inv'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'e':52,'j':52,'q':56,'k':56,'c':54,'l':54,'Shift':55,'Tab':48,'r':50},
    rows: [
      ['Run & Rotate Lara', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Jump / Swim', '<kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Action / Shoot / Grab Ledge', '<kbd>E</kbd> or <kbd>J</kbd> <span style="font-size:10px;color:#68d391;">(Key 4)</span>'],
      ['Draw / Holster Weapons', '<kbd>Q</kbd> or <kbd>K</kbd> <span style="font-size:10px;color:#caaeff;">(Key 8)</span>'],
      ['Roll / Careful Walk / Look', '<kbd>C</kbd> Roll (6) · <kbd>Shift</kbd> Walk (7) · <kbd>R</kbd> Look (2)'],
      ['Inventory Ring', '<kbd>Tab</kbd> or <kbd>0</kbd> / <kbd>Esc</kbd>']
    ]
  },
  tonyhawk: {
    layout: 'quad',
    b1: [53, '🛹 Ollie', 'Ollie / Jump (Space / 5)'],
    b2: [52, '🔄 Flip', 'Kickflip / Heelflip (J / 4)'],
    b3: [50, '⚡ Grind', '50-50 / Rail & Coping Grind (K / 2)'],
    b4: [54, '✋ Grab', 'Melon / Indy Air Grab (L / 6)'],
    quick: [[53,'🛹 Ollie','Ollie / Jump (Space / 5)'],[52,'🔄 Flip','Kickflip / Heelflip (J / 4)'],[50,'⚡ Grind','Rail / Lip Grind (K / 2)'],[54,'✋ Grab','Air Grab Trick (L / 6)'],[164,'📜 Pause','Skater Pause Menu (Esc)']],
    numpad: {'1':'Spin L','2':'Grind','3':'Spin R','4':'Flip','5':'Ollie','6':'Grab','7':'Nollie','8':'Switch','9':'View','*':'Cam','0':'Brake','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':52,'k':50,'l':54,'q':49,'e':51,'Shift':55,'Enter':167},
    rows: [
      ['Steer, Balance & Manual', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Ollie (Hold & Release)', '<kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Flip Tricks (Kickflip)', '<kbd>J</kbd> <span style="font-size:10px;color:#68d391;">(Key 4)</span>'],
      ['Grind Rails & Coping', '<kbd>K</kbd> <span style="font-size:10px;color:#caaeff;">(Key 2)</span>'],
      ['Grab Tricks & Air Spins', '<kbd>L</kbd> Grab (Key 6) · <kbd>Q</kbd>/<kbd>E</kbd> Spin (Keys 1/3)']
    ]
  },
  fifa2005: {
    layout: 'quad',
    b1: [55, '⚽ Pass', 'Short Pass / Switch Player (Space / J / 7)'],
    b2: [53, '🥅 Shoot', 'Shoot / Slide Tackle / Confirm (K / Enter / 5)'],
    b3: [52, '🏃 Sprint/Thru', 'Through Ball / Sprint (Shift / E / 4)'],
    b4: [56, '🦶 Lob/Cross', 'High Cross / Lob (L / U / 8)'],
    quick: [[55,'⚽ Pass','Pass / Switch Player (Space / 7)'],[53,'🥅 Shoot','Shoot / Tackle (K / 5)'],[52,'🏃 Thru/Run','Through Ball / Sprint (E / 4)'],[56,'🦶 Cross','Lob / Cross (L / 8)'],[164,'📜 Tactics','Match Pause & Formations (Esc)']],
    numpad: {'1':'Sprint','2':'Up','3':'1-2 Pass','4':'Through','5':'Shoot','6':'GK Out','7':'Pass','8':'Cross/Lob','9':'Tactics','*':'Cam','0':'Switch','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':55,'j':55,'k':53,'Enter':53,'Shift':49,'e':52,'l':56,'u':56,'q':48},
    rows: [
      ['Dribble & Aim Shot', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Pass / Switch Defender', '<kbd>Space</kbd> or <kbd>J</kbd> <span style="font-size:10px;color:var(--gold);">(Key 7)</span>'],
      ['Shoot / Slide Tackle', '<kbd>K</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:#fc8181;">(Key 5)</span>'],
      ['Through Ball / Sprint', '<kbd>E</kbd> Through (Key 4) · <kbd>Shift</kbd> Sprint (Key 1)'],
      ['Lob & Cross', '<kbd>L</kbd> or <kbd>U</kbd> <span style="font-size:10px;color:#68d391;">(Key 8)</span>']
    ]
  },
  virtuatennis: {
    layout: 'dual',
    b1: [53, '🎾 Topspin', 'Topspin Shot / Fast Serve (Space / J / 5)'],
    b2: [55, '🏹 Slice/Lob', 'Backspin Slice / Lob (K / Enter / 7)'],
    quick: [[53,'🎾 Topspin','Topspin Drive / Serve (Space / 5)'],[55,'🔪 Slice','Backspin Slice (K / 7)'],[57,'🏹 Lob','High Defensive Lob (L / 9)'],[49,'🎯 Drop','Short Drop Shot (U / 1)'],[164,'📜 Pause','Match Pause (Esc)']],
    numpad: {'1':'Drop Shot','2':'Net ▲','3':'Smash','4':'Left','5':'Topspin','6':'Right','7':'Slice','8':'Base ▼','9':'Lob','*':'Cam','0':'Serve','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':53,'k':55,'Enter':55,'l':57,'u':49},
    rows: [
      ['Court Movement & Aim', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Topspin Stroke / Serve', '<kbd>Space</kbd> or <kbd>J</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Slice / Backspin Shot', '<kbd>K</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>'],
      ['High Lob / Drop Shot', '<kbd>L</kbd> Lob (Key 9) · <kbd>U</kbd> Drop Shot (Key 1)']
    ]
  },
  wweaftershock: {
    layout: 'quad',
    b1: [53, '👊 Strike', 'Punch / Kick Strike (J / Space / 5)'],
    b2: [55, '🤼 Grapple', 'Grapple / Slam / Pin (K / 7)'],
    b3: [49, '🏃 Whip/Run', 'Irish Whip / Rope Run (Shift / 1)'],
    b4: [48, '🔥 Finisher', 'Signature Finisher / Counter (L / 0)'],
    quick: [[53,'👊 Strike','Punch / Strike (J / 5)'],[55,'🤼 Grapple','Tie-Up Grapple (K / 7)'],[49,'🏃 Run','Run / Irish Whip (Shift / 1)'],[57,'📌 Pin','Pinfall / Pick Up (U / 9)'],[48,'🔥 Finisher','WWE Finisher / Counter (L / 0)']],
    numpad: {'1':'Run/Whip','2':'Up','3':'Target','4':'Counter','5':'Strike','6':'Right','7':'Grapple','8':'Down','9':'Pinfall','*':'Taunt','0':'Finisher','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':53,'k':55,'Shift':49,'l':48,'u':57,'e':52,'Enter':167},
    rows: [
      ['Ring & Apron Movement', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Strike Attack', '<kbd>J</kbd> or <kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Grapple / Slam', '<kbd>K</kbd> <span style="font-size:10px;color:#fc8181;">(Key 7)</span>'],
      ['Run / Irish Whip / Pin', '<kbd>Shift</kbd> Run (1) · <kbd>U</kbd> Pinfall (9)'],
      ['Finisher / Rapid Counter', '<kbd>L</kbd> Finisher (Key 0) · <kbd>E</kbd> Counter (Key 4)']
    ]
  },
  ssx: {
    layout: 'quad',
    b1: [53, '⚡ Boost/OK', 'Adrenaline Boost / Confirm (Space / 5)'],
    b2: [55, '🏂 Jump/Grab', 'Jump / Grab Trick (J / 7)'],
    b3: [49, '✋ Uber Grab', 'Double-Tap & Hold Uber Trick (K / 1)'],
    b4: [52, '👊 Knockdown', 'Shove Rival Left/Right (E / 4 & 6)'],
    quick: [[53,'⚡ Boost','Adrenaline Boost / OK (Space / 5)'],[55,'🏂 Grab/Jump','Grab & Pre-Wind (J / 7)'],[49,'✋ Uber','Double-Tap Uber Grab (K / 1)'],[52,'👊 Shove','Knockdown Opponent (E / 4)'],[48,'🔄 Reset','Double-Tap Reset Track (R / 0)']],
    numpad: {'1':'Grab 1','2':'Grab 2','3':'Grab 3','4':'Shove L','5':'Boost/OK','6':'Shove R','7':'Grab 4','8':'Grab 5','9':'Grab 6','*':'Cam','0':'Reset(2x)','#':'UberGrab'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':55,'k':49,'l':57,'e':52,'r':48,'Shift':127},
    rows: [
      ['Carve, Crouch-Jump & Spin', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Adrenaline Boost / Confirm', '<kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Grabs & Uber Tricks', '<kbd>J</kbd>/<kbd>K</kbd>/<kbd>L</kbd> (Keys 7/1/9 · double-tap & hold for Uber)'],
      ['Knockdown / Track Reset', '<kbd>E</kbd> Shove (Key 4) · Double-tap <kbd>R</kbd>/<kbd>0</kbd> Reset']
    ]
  },
  sonicn: {
    layout: 'dual',
    b1: [53, '🦘 Jump', 'Jump / Curl Spin Attack (Space / Z / 5)'],
    b2: [55, '💨 Spin Dash', 'Spin Dash (Hold ↓ + X / 7)'],
    quick: [[53,'🦘 Jump','Jump / Homing Curl (Space / 5)'],[55,'💨 SpinDash','Spin Dash Charge (X / 7)'],[17,'⬇️ Crouch','Duck / Roll Downhill (S / ↓)'],[16,'⬆️ Look Up','Look Up Camera (W / ↑)'],[164,'📜 Pause','Pause Zone (Esc)']],
    numpad: {'1':'Jump L','2':'Look ▲','3':'Jump R','4':'Run ◀','5':'Jump','6':'Run ▶','7':'SpinDash','8':'Crouch ▼','9':'Trick','*':'Menu','0':'Jump','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'z':53,'x':55,'Enter':55},
    rows: [
      ['Run Left / Right & Crouch', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd> · <kbd>S</kbd>/<kbd>↓</kbd> Roll'],
      ['Jump / Mid-Air Trick', '<kbd>Space</kbd> or <kbd>Z</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Spin Dash', 'Hold <kbd>↓</kbd> + tap <kbd>Space</kbd> or <kbd>X</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>'],
      ['Pause Zone', '<kbd>Esc</kbd> or <kbd>Q</kbd>']
    ]
  },
  rayman3: {
    layout: 'dual',
    b1: [53, '🚁 Jump/Glide', 'Jump & Helicopter Hair Glide (Space / Z / 5)'],
    b2: [55, '👊 Fist', 'Charge & Throw Telescopic Fist (X / Enter / 7)'],
    quick: [[53,'🚁 Jump','Jump / Helicopter Glide (Space / 5)'],[55,'👊 Fist','Charge & Throw Fist (X / 7)'],[17,'⬇️ Duck','Duck / Crawl (S / ↓)'],[49,'📹 Cam','Look Around Stage (C / 1)'],[164,'📜 Pause','Pause Game (Esc)']],
    numpad: {'1':'Look','2':'Climb ▲','3':'Climb','4':'Run ◀','5':'Jump','6':'Run ▶','7':'Fist','8':'Duck ▼','9':'Grimace','*':'Status','0':'Jump','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'z':53,'x':55,'j':55,'Enter':55,'c':49},
    rows: [
      ['Run, Climb & Duck', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Jump / Helicopter Hair', '<kbd>Space</kbd> or <kbd>Z</kbd> (tap again mid-air to glide · Key 5)'],
      ['Throw Telescopic Fist', '<kbd>X</kbd> or <kbd>J</kbd> (hold to charge power · Key 7)'],
      ['Stage Camera / Pause', '<kbd>C</kbd> Look (Key 1) · <kbd>Esc</kbd> Pause']
    ]
  },
  pandemonium: {
    layout: 'dual',
    b1: [53, '🦘 Jump', 'Jump / Nikki Double-Jump (Space / Z / 5)'],
    b2: [55, '🔮 Magic', 'Cast Magic / Fargus Cartwheel (X / J / 7)'],
    quick: [[53,'🦘 Jump','Jump / Double Jump (Space / 5)'],[55,'🔮 Magic','Cast Spell / Cartwheel (X / 7)'],[49,'💨 Dash','Speed Run (Shift / 1)'],[164,'📜 Pause','Pause / Password (Esc)'],[167,'✅ Select','Confirm Menu (Enter)']],
    numpad: {'1':'Dash','2':'Up','3':'Special','4':'Run ◀','5':'Jump','6':'Run ▶','7':'Magic','8':'Down','9':'Cam','*':'Menu','0':'Jump','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'z':53,'x':55,'j':55,'Shift':49,'Enter':167},
    rows: [
      ['Run Along 2.5D Path', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Jump / Double Jump (Nikki)', '<kbd>Space</kbd> or <kbd>Z</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Magic Bolt / Cartwheel', '<kbd>X</kbd> or <kbd>J</kbd> <span style="font-size:10px;color:#caaeff;">(Key 7)</span>'],
      ['Speed Dash / Pause', '<kbd>Shift</kbd> Dash (Key 1) · <kbd>Esc</kbd> Pause']
    ]
  },
  supermonkeyball: {
    layout: 'dual',
    b1: [53, '🎥 Zoom', 'Toggle Board Overview / Confirm (Space / 5)'],
    b2: [55, '🔄 View', 'Adjust Camera Angle (X / 7)'],
    quick: [[16,'⬆️ Tilt Fwd','Tilt Stage Forward (W / ↑)'],[14,'◀ Tilt L','Tilt Stage Left (A / ←)'],[15,'▶ Tilt R','Tilt Stage Right (D / →)'],[53,'🎥 Camera','Camera Overview (Space / 5)'],[164,'📜 Pause','Pause / Retry (Esc)']],
    numpad: {'1':'Diag ↖','2':'Tilt ▲','3':'Diag ↗','4':'Tilt ◀','5':'Camera','6':'Tilt ▶','7':'View','8':'Tilt ▼','9':'Replay','*':'Menu','0':'Select','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'x':55},
    rows: [
      ['Tilt Stage Floor (360°)', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Confirm / Camera Zoom', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Secondary View / Pause', '<kbd>X</kbd> View (Key 7) · <kbd>Esc</kbd> Pause']
    ]
  },
  bomberman: {
    layout: 'dual',
    b1: [53, '💣 Bomb', 'Plant Bomb (Space / Z / 5)'],
    b2: [55, '💥 Detonate', 'Remote Detonate / Kick Stop (X / Enter / 7)'],
    quick: [[53,'💣 Bomb','Place Bomb (Space / 5)'],[55,'💥 Detonate','Trigger Remote Bomb (X / 7)'],[49,'🧤 Throw','Line Bomb / Special (E / 1)'],[164,'📜 Pause','Stage Pause (Esc)'],[167,'✅ OK','Confirm (Enter)']],
    numpad: {'1':'Special','2':'Move ▲','3':'Kick','4':'Move ◀','5':'Bomb','6':'Move ▶','7':'Detonate','8':'Move ▼','9':'Map','*':'Menu','0':'Stop','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'z':53,'x':55,'Enter':55,'e':49},
    rows: [
      ['Navigate Maze Grid', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Plant Bomb', '<kbd>Space</kbd> or <kbd>Z</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Remote Detonate', '<kbd>X</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:#fc8181;">(Key 7)</span>'],
      ['Power-Up Special', '<kbd>E</kbd> <span style="font-size:10px;color:#68d391;">(Key 1)</span>']
    ]
  },
  snakes: {
    layout: 'dual',
    b1: [53, '⚡ Boost', 'Speed Boost / Confirm (Space / 5)'],
    b2: [55, '🎥 Camera', 'Toggle 3D Pipe View (C / 7)'],
    quick: [[14,'↺ Turn L','Turn Snake Left (A / ←)'],[15,'↻ Turn R','Turn Snake Right (D / →)'],[53,'⚡ Boost','Turbo Boost (Space / 5)'],[55,'🎥 View','Switch 3D View (C / 7)'],[164,'📜 Pause','Pause Level (Esc)']],
    numpad: {'1':'Turn L','2':'Up','3':'Turn R','4':'Left','5':'Boost','6':'Right','7':'Camera','8':'Down','9':'Zoom','*':'Menu','0':'Brake','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'c':55},
    rows: [
      ['Turn Snake on 3D Grid', '<kbd>A</kbd>/<kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Speed Boost / Select', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Switch Camera / Pause', '<kbd>C</kbd> Camera (Key 7) · <kbd>Esc</kbd> Pause']
    ]
  },
  crashnitrokart: {
    layout: 'racing',
    boostLabel: '🚀 Weapon', boostSub: 'Space / Key 4', boostScan: 52,
    brakeLabel: '🛑 Brake', brakeSub: 'S / Key 6', brakeScan: 54,
    gasLabel: '🏁 Gas', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🏁 Gas','Accelerate Kart (W / 5)'],[52,'🚀 Weapon','Fire Power-Up / Mask (Space / 4)'],[50,'🦘 Hop/Drift','Power-Slide Hop (Shift / E / 2)'],[54,'🛑 Brake','Brake / Reverse (S / 6)'],[164,'📜 Pause','Race Menu (Esc)']],
    numpad: {'1':'LookBack','2':'Hop/Drift','3':'Turbo','4':'Weapon','5':'Gas','6':'Brake','7':'Brake','8':'Look ▼','9':'HUD','*':'Cam','0':'Select','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':54,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':52,'Shift':50,'e':50,'c':49,'Enter':167},
    rows: [
      ['Accelerate Kart', '<kbd>W</kbd> or <kbd>Key 5</kbd>'],
      ['Steer Left / Right', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Fire Weapon / Item', '<kbd>Space</kbd> <span style="font-size:10px;color:#fc8181;">(Key 4)</span>'],
      ['Hop & Power-Slide Boost', 'Hold <kbd>Shift</kbd> or <kbd>E</kbd> <span style="font-size:10px;color:#68d391;">(Key 2)</span> while steering'],
      ['Brake / Reverse', '<kbd>S</kbd> <span style="font-size:10px;color:#8c97ad;">(Key 6)</span>']
    ]
  },
  asphalt: {
    layout: 'racing',
    boostLabel: '⚡ Nitro', boostSub: 'Space / Key 2', boostScan: 50,
    brakeLabel: '🛑 Brake', brakeSub: 'S / Key 7', brakeScan: 55,
    gasLabel: '🏁 Gas', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🏁 Gas','Accelerate Supercar (W / 5)'],[55,'🛑 Brake','Brake / Drift Entry (S / 7)'],[50,'⚡ Nitro','Burn NO2 Boost (Space / 2)'],[49,'📹 Cam','Bumper / Chase Cam (C / 1)'],[54,'📯 Horn','Horn / Flash Lights (E / 6)']],
    numpad: {'1':'Camera','2':'Nitro','3':'Lights','4':'Steer ◀','5':'Gas','6':'Horn','7':'Brake','8':'Brake','9':'Lights','*':'Map','0':'Nitro','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':55,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':50,'Shift':55,'c':49,'e':54,'Enter':167},
    rows: [
      ['Accelerate Supercar', '<kbd>W</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Steer Left / Right', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Nitro NO2 Boost', '<kbd>Space</kbd> <span style="font-size:10px;color:#63b3ed;">(Key 2)</span>'],
      ['Brake / Power-Drift', '<kbd>S</kbd> or <kbd>Shift</kbd> <span style="font-size:10px;color:#fc8181;">(Key 7)</span>'],
      ['Camera / Horn', '<kbd>C</kbd> Camera (Key 1) · <kbd>E</kbd> Horn (Key 6)']
    ]
  },
  asphalt2: {
    layout: 'racing',
    boostLabel: '⚡ Nitro', boostSub: 'Space / Key 2', boostScan: 50,
    brakeLabel: '🛑 Brake', brakeSub: 'S / Key 7', brakeScan: 55,
    gasLabel: '🏁 Gas', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🏁 Gas','Accelerate (W / 5)'],[55,'🛑 Brake','Brake / Drift Takedown (S / 7)'],[50,'⚡ Nitro','Adrenaline Nitro (Space / 2)'],[49,'📹 Cam','Switch Camera (C / 1)'],[54,'🚨 Siren','Horn / Police Siren (E / 6)']],
    numpad: {'1':'Camera','2':'Nitro','3':'Lights','4':'Steer ◀','5':'Gas','6':'Siren','7':'Brake','8':'Brake','9':'RearView','*':'HUD','0':'Nitro','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':55,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':50,'Shift':55,'c':49,'e':54,'Enter':167},
    rows: [
      ['Accelerate / Takedown', '<kbd>W</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Steer Left / Right', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Adrenaline Nitro Boost', '<kbd>Space</kbd> <span style="font-size:10px;color:#63b3ed;">(Key 2)</span>'],
      ['Brake / Drift Corner', '<kbd>S</kbd> Brake (Key 7) · <kbd>C</kbd> Camera (Key 1)']
    ]
  },
  colinmcrae: {
    layout: 'racing',
    boostLabel: '🛑 Handbrake', boostSub: 'Space / Key 4', boostScan: 52,
    brakeLabel: '🔻 Brake', brakeSub: 'S / Key 7', brakeScan: 55,
    gasLabel: '🏁 Throttle', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🏁 Throttle','Accelerate (W / 5)'],[55,'🔻 Brake','Foot Brake / Reverse (S / 7)'],[52,'🛑 Handbrake','Hairpin Handbrake (Space / 4)'],[54,'⬆️ Gear +','Shift Up (E / 6)'],[50,'📹 Cam','Change Camera (C / 2)']],
    numpad: {'1':'Info','2':'Camera','3':'RearView','4':'Handbrake','5':'Throttle','6':'Gear +','7':'Brake','8':'Gear -','9':'Reset','*':'HUD','0':'Pause','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':55,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':52,'e':54,'q':56,'c':50,'r':51,'Enter':167},
    rows: [
      ['Throttle / Foot Brake', '<kbd>W</kbd> Throttle (Key 5) · <kbd>S</kbd> Brake (Key 7)'],
      ['Rally Steering', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Hairpin Handbrake', '<kbd>Space</kbd> <span style="font-size:10px;color:#fc8181;">(Key 4)</span>'],
      ['Manual Gear / Camera', '<kbd>E</kbd> Gear+ (6) · <kbd>Q</kbd> Gear- (8) · <kbd>C</kbd> Cam (2) · <kbd>R</kbd> Rear (3)']
    ]
  },
  segarally: {
    layout: 'racing',
    boostLabel: '🛑 Drift', boostSub: 'Space / Key 0', boostScan: 48,
    brakeLabel: '🔻 Brake', brakeSub: 'S / Key 7', brakeScan: 55,
    gasLabel: '🏁 Gas', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🏁 Gas','Full Throttle (W / 5)'],[55,'🔻 Brake','Brake (S / 7)'],[48,'🛑 Drift','Handbrake Slide (Space / 0)'],[49,'📹 View','Cockpit / Chase View (C / 1)'],[164,'📜 Pause','Pause Stage (Esc)']],
    numpad: {'1':'Camera','2':'Menu ▲','3':'Gear','4':'Steer ◀','5':'Gas','6':'Steer ▶','7':'Brake','8':'Menu ▼','9':'Ghost','*':'HUD','0':'Handbrake','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':55,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':48,'c':49,'Enter':167},
    rows: [
      ['Accelerate / Brake', '<kbd>W</kbd> Gas (Key 5) · <kbd>S</kbd> Brake (Key 7)'],
      ['Counter-Steer Gravel', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Handbrake Drift', '<kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 0)</span>'],
      ['Camera View', '<kbd>C</kbd> (Key 1)']
    ]
  },
  systemrush: {
    layout: 'racing',
    boostLabel: '⚡ Boost/Wep', boostSub: 'Space / Key 0', boostScan: 48,
    brakeLabel: '🛑 Airbrake', brakeSub: 'S / Key 7', brakeScan: 55,
    gasLabel: '🚀 Thrust', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🚀 Thrust','Engine Thrust (W / 5)'],[55,'🛑 Airbrake','Airbrake Cornering (S / 7)'],[48,'⚡ CyberItem','Use Boost / Attack Virus (Space / 0)'],[49,'📹 Cam','Cockpit / Chase Cam (C / 1)'],[164,'📜 Menu','Pause Run (Esc)']],
    numpad: {'1':'Camera','2':'Thrust','3':'Shield','4':'Bank ◀','5':'Thrust','6':'Bank ▶','7':'Airbrake','8':'Brake','9':'LookBack','*':'HUD','0':'Boost/Item','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':55,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':48,'c':49,'Enter':167},
    rows: [
      ['Hover Thrust / Airbrake', '<kbd>W</kbd> Thrust (Key 5) · <kbd>S</kbd> Airbrake (Key 7)'],
      ['Bank Left / Right', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Deploy Boost / Virus Item', '<kbd>Space</kbd> <span style="font-size:10px;color:#63b3ed;">(Key 0)</span>'],
      ['Switch Camera', '<kbd>C</kbd> (Key 1)']
    ]
  },
  glimmerati: {
    layout: 'racing',
    boostLabel: '⚡ Turbo', boostSub: 'Space / Key 0', boostScan: 48,
    brakeLabel: '🛑 Brake', brakeSub: 'S / Key 7', brakeScan: 55,
    gasLabel: '🏁 Gas', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🏁 Gas','Accelerate / Confirm Dialog (W / 5)'],[55,'🛑 Brake','Brake / Reverse (S / 7)'],[48,'⚡ Turbo','Nitrous Boost (Space / 0)'],[49,'📹 Cam','Camera Angle (C / 1)'],[164,'📜 Club','Club Menu (Esc)']],
    numpad: {'1':'Camera','2':'Up','3':'Horn','4':'Steer ◀','5':'Gas/OK','6':'Steer ▶','7':'Brake','8':'Down','9':'Map','*':'Music','0':'Turbo','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':55,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':48,'c':49,'Enter':53},
    rows: [
      ['Accelerate / Story Confirm', '<kbd>W</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Steer Luxury Cruiser', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Turbo Boost / Brake', '<kbd>Space</kbd> Turbo (0) · <kbd>S</kbd> Brake (7) · <kbd>C</kbd> Cam (1)']
    ]
  },
  motogp: {
    layout: 'racing',
    boostLabel: '🏍️ Tuck/Lean', boostSub: 'Space / Key 0', boostScan: 48,
    brakeLabel: '🛑 Brakes', brakeSub: 'S / Key 7', brakeScan: 55,
    gasLabel: '🏁 Throttle', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🏁 Throttle','Full Bike Throttle (W / 5)'],[55,'🛑 Brake','Front & Rear Brakes (S / 7)'],[48,'🏍️ Tuck','Aero Tuck / Rear Brake (Space / 0)'],[49,'📹 Cam','Helmet / Chase Cam (C / 1)'],[164,'📜 Pit','Pause / Pit Menu (Esc)']],
    numpad: {'1':'Camera','2':'Lean Fwd','3':'Gear +','4':'Lean ◀','5':'Throttle','6':'Lean ▶','7':'Brakes','8':'Sit Up','9':'LookBack','*':'HUD','0':'RearBrake','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':55,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':48,'c':49,'Enter':167},
    rows: [
      ['Throttle / Brakes', '<kbd>W</kbd> Throttle (Key 5) · <kbd>S</kbd> Brakes (Key 7)'],
      ['Lean Bike Into Apex', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Rear Slide / Helmet Cam', '<kbd>Space</kbd> Slide (0) · <kbd>C</kbd> Camera (1)']
    ]
  },
  stuntcar: {
    layout: 'racing',
    boostLabel: '🔥 NitroJump', boostSub: 'Space / Key 0', boostScan: 48,
    brakeLabel: '🛑 Brake', brakeSub: 'S / Key 7', brakeScan: 55,
    gasLabel: '🏁 Gas', gasSub: 'W / Key 5', gasScan: 53,
    quick: [[53,'🏁 Gas','Accelerate Stunt Car (W / 5)'],[55,'🛑 Brake','Brake / Pitch Mid-Air (S / 7)'],[48,'🔥 Nitro','Nitro Boost Over Jumps (Space / 0)'],[49,'🔧 Reset','Reset Car on Track (R / 1)'],[164,'📜 Pause','Pause Track (Esc)']],
    numpad: {'1':'Reset Car','2':'Pitch ▼','3':'Cam','4':'Steer ◀','5':'Gas','6':'Steer ▶','7':'Brake','8':'Pitch ▲','9':'Horn','*':'View','0':'Nitro','#':'Pause'},
    keys: {'w':53,'ArrowUp':16,'s':55,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':48,'r':49,'c':51,'Enter':167},
    rows: [
      ['Gas / Brake', '<kbd>W</kbd> Gas (Key 5) · <kbd>S</kbd> Brake (Key 7)'],
      ['Steer & Mid-Air Balance', '<kbd>A</kbd><kbd>D</kbd> Steer · <kbd>↑</kbd><kbd>↓</kbd> Pitch Car'],
      ['Nitro Boost / Reset Track', '<kbd>Space</kbd> Nitro (Key 0) · <kbd>R</kbd> Reset Car (Key 1)']
    ]
  },
  splintercellct: {
    layout: 'quad',
    b1: [55, '🔫 Action/Fire', 'Fire / Interact / Grab Enemy (Space / E / 7)'],
    b2: [53, '🧗 Jump/OK', 'Jump / Split-Jump / Confirm (F / Enter / 5)'],
    b3: [49, '👁️ Vision', 'Night / Thermal Goggles (V / 1)'],
    b4: [48, '🥷 Crouch', 'Stealth Crouch / Sneak (C / 0)'],
    quick: [[55,'🔫 Action/Fire','Fire / Grab / Hack (Space / E / 7)'],[53,'🧗 Jump/OK','Jump / Climb / Confirm (F / 5)'],[49,'👁️ NightVis','Night / Thermal Goggles (V / 1)'],[57,'🧰 Gadgets','Gadgets / SC-20K (Tab / 9)'],[48,'🥷 Crouch','Stealth Crouch (C / 0)']],
    numpad: {'1':'Goggles','2':'Cam ▲','3':'Weapon','4':'Cam ◀','5':'Jump/OK','6':'Cam ▶','7':'Action/Fire','8':'Cam ▼','9':'Gadgets','*':'Whistle','0':'Crouch','#':'Opsat'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':55,'e':55,'f':53,'Enter':53,'i':50,'j':52,'k':56,'l':54,'c':48,'v':49,'q':51,'Tab':57,'r':133,'m':127},
    rows: [
      ['Move Sam Fisher', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Action / Fire / Grab / Hack', '<kbd>Space</kbd> or <kbd>E</kbd> <span style="font-size:10px;color:var(--gold);">(Key 7)</span>'],
      ['Jump / Climb / Confirm', '<kbd>F</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:#68d391;">(Key 5)</span>'],
      ['Rotate 3D Camera', '<kbd>I</kbd><kbd>J</kbd><kbd>K</kbd><kbd>L</kbd> (Keys 2/4/6/8) or drag screen'],
      ['Vision, Crouch & Gadgets', '<kbd>V</kbd> Goggles (1) · <kbd>C</kbd> Crouch (0) · <kbd>Tab</kbd> Gadgets (9)']
    ]
  },
  splintercell: {
    layout: 'quad',
    b1: [53, '🔫 Shoot/OK', 'Fire Silenced Pistol / Select (Space / 5)'],
    b2: [55, '🦘 Jump', 'Jump / Wall Split-Jump (F / 7)'],
    b3: [49, '🧰 Gadget', 'Cycle Pistol / Sticky Cam (Q / 1)'],
    b4: [57, '↩️ Back/Crouch', 'Return / Stealth Crouch (C / 9)'],
    quick: [[53,'🔫 Shoot','Fire Silenced Pistol (Space / 5)'],[55,'🦘 Jump','Jump / Ledge Grab (F / 7)'],[49,'🧰 Gadget','Switch Gadget (Q / 1)'],[51,'👁️ Thermal','Thermal Vision (V / 3)'],[57,'↩️ Return','Back / Crouch (C / 9)']],
    numpad: {'1':'Gadget','2':'Climb ▲','3':'Thermal','4':'Sneak ◀','5':'Shoot/OK','6':'Sneak ▶','7':'Jump','8':'Crouch ▼','9':'Return','*':'Menu','0':'Stealth','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'f':55,'q':49,'c':57,'v':51,'z':48},
    rows: [
      ['Move & Crouch in Shadows', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Fire Pistol / Confirm', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Jump / Split-Jump', '<kbd>F</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>'],
      ['Gadget / Thermal / Return', '<kbd>Q</kbd> Gadget (1) · <kbd>V</kbd> Thermal (3) · <kbd>C</kbd> Return (9)']
    ]
  },
  theone: {
    layout: 'quad',
    b1: [53, '👊 Punch', 'Fast Strike Combo (J / 5)'],
    b2: [55, '🦶 Kick', 'Heavy Kick Combo (K / 7)'],
    b3: [49, '⚡ Special', 'Stance Switch / Signature (L / 1)'],
    b4: [48, '🛡️ Guard', 'Block / Counter Evade (Space / 0)'],
    quick: [[53,'👊 Punch','Punch Combo (J / 5)'],[55,'🦶 Kick','Kick Combo (K / 7)'],[49,'🥋 Stance','Switch Martial Stance (L / 1)'],[48,'🛡️ Guard','Block / Dodge (Space / 0)'],[164,'📜 Pause','Arena Menu (Esc)']],
    numpad: {'1':'Stance','2':'Jump ▲','3':'Grab','4':'Back ◀','5':'Punch','6':'Fwd ▶','7':'Kick','8':'Crouch ▼','9':'Fury','*':'Taunt','0':'Guard','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,'j':53,'k':55,'l':49,' ':48,'u':51,'i':57,'Enter':167},
    rows: [
      ['Footwork, Jump & Crouch', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Punch / Kick Combos', '<kbd>J</kbd> Punch (Key 5) · <kbd>K</kbd> Kick (Key 7)'],
      ['Guard / Counter Evade', '<kbd>Space</kbd> <span style="font-size:10px;color:#68d391;">(Key 0)</span>'],
      ['Switch Stance / Throw / Fury', '<kbd>L</kbd> Stance (1) · <kbd>U</kbd> Grab (3) · <kbd>I</kbd> Fury (9)']
    ]
  },
  kingoffighters: {
    layout: 'quad',
    b1: [52, '👊 Light P', 'Weak Punch A (J / 4)'],
    b2: [53, '💥 Heavy P', 'Strong Punch C / Confirm (U / 5)'],
    b3: [55, '🦶 Light K', 'Weak Kick B (K / 7)'],
    b4: [56, '⚡ Heavy K', 'Strong Kick D (I / 8)'],
    quick: [[52,'👊 LP','Weak Punch A (J / 4)'],[53,'💥 HP','Strong Punch C (U / 5)'],[55,'🦶 LK','Weak Kick B (K / 7)'],[56,'⚡ HK','Strong Kick D (I / 8)'],[50,'🔥 Striker','Summon Striker / Evade (L / Space / 2)']],
    numpad: {'1':'Macro','2':'Striker','3':'Taunt','4':'Light P','5':'Heavy P','6':'Evade','7':'Light K','8':'Heavy K','9':'MAX','*':'Menu','0':'Select','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,'j':52,'u':53,'k':55,'i':56,' ':54,'l':50,'Enter':53},
    rows: [
      ['8-Way Stick & Guard Back', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd> (Slide D-Pad)'],
      ['Weak Punch / Strong Punch', '<kbd>J</kbd> LP (Key 4) · <kbd>U</kbd> HP (Key 5)'],
      ['Weak Kick / Strong Kick', '<kbd>K</kbd> LK (Key 7) · <kbd>I</kbd> HK (Key 8)'],
      ['Call Striker / Evade Roll', '<kbd>L</kbd> Striker (Key 2) · <kbd>Space</kbd> Evade (Key 6)']
    ]
  },
  alienfront: {
    layout: 'dual',
    b1: [53, '💥 Cannon', 'Fire Tank Main Cannon (Space / 5)'],
    b2: [55, '🚀 Special', 'Deploy Special / Machine Gun (F / Enter / 7)'],
    quick: [[53,'💥 Cannon','Fire Main Tank Gun (Space / 5)'],[55,'🚀 Special','Special Power-Up (F / 7)'],[49,'🔄 Turret L','Rotate Turret Left (Q / 1)'],[51,'🔄 Turret R','Rotate Turret Right (E / 3)'],[164,'📜 Pause','Battle Menu (Esc)']],
    numpad: {'1':'Turret L','2':'Drive ▲','3':'Turret R','4':'Turn ◀','5':'Cannon','6':'Turn ▶','7':'Special','8':'Rev ▼','9':'Radar','*':'Cam','0':'Boost','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'f':55,'Enter':55,'q':49,'e':51,'Shift':48},
    rows: [
      ['Drive & Steer Tank', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Fire Main Cannon', '<kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Special Weapon / Turret', '<kbd>F</kbd> Special (7) · <kbd>Q</kbd>/<kbd>E</kbd> Rotate Turret (1/3)']
    ]
  },
  virtuacop: {
    layout: 'dual',
    b1: [53, '🔫 Shoot', 'Fire Justice Shot (Space / Left Click / 5)'],
    b2: [55, '🔄 Reload', 'Reload Revolver (R / Right Click / 7)'],
    quick: [[53,'🔫 Shoot','Fire Gun (Space / 5)'],[55,'🔄 Reload','Reload 6-Shooter (R / 7)'],[49,'💥 Auto','Use Special Weapon (E / 1)'],[164,'📜 Pause','Arcade Pause (Esc)'],[167,'✅ Start','Insert Coin / Start (Enter)']],
    numpad: {'1':'Special','2':'Aim ▲','3':'SmartBomb','4':'Aim ◀','5':'Shoot','6':'Aim ▶','7':'Reload','8':'Aim ▼','9':'Shoot','*':'Score','0':'Reload','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'r':55,'f':55,'e':49,'Enter':167},
    rows: [
      ['Move Targeting Crosshair', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Fire Pistol', '<kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Reload Six-Shooter', '<kbd>R</kbd> or <kbd>F</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>']
    ]
  },
  spiderman2: {
    layout: 'quad',
    b1: [53, '🕸️ Jump/Swing', 'Jump & Web-Swing (Space / 5)'],
    b2: [55, '👊 Attack', 'Punch & Kick Combo (J / 7)'],
    b3: [49, '🎯 Web Shot', 'Tie-Up / Impact Webbing (K / 1)'],
    b4: [48, '⚡ SpiderSense', 'Spider-Sense Dodge / Crawl (C / 0)'],
    quick: [[53,'🕸️ Swing','Jump / Web-Swing (Space / 5)'],[55,'👊 Attack','Melee Combo (J / 7)'],[49,'🎯 Webbing','Shoot Webbing (K / 1)'],[48,'🕷️ Crawl','Wall-Crawl / Reflex (C / 0)'],[164,'📜 Map','City Pause Menu (Esc)']],
    numpad: {'1':'Web Shot','2':'Climb ▲','3':'Zip Web','4':'Run ◀','5':'Swing','6':'Run ▶','7':'Attack','8':'Crouch ▼','9':'Cam','*':'Objectives','0':'WallCrawl','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':55,'k':49,'e':51,'c':48,'Enter':167},
    rows: [
      ['Run & Wall-Crawl', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Jump & Web-Swing', '<kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Punch / Webbing / Web-Zip', '<kbd>J</kbd> Attack (7) · <kbd>K</kbd> Web (1) · <kbd>E</kbd> Zip (3)'],
      ['Spider-Sense / Crawl', '<kbd>C</kbd> (Key 0)']
    ]
  },
  operationshadow: {
    layout: 'quad',
    b1: [53, '🔫 Main Gun', 'Fire Rifle / Tank Cannon (Space / 5)'],
    b2: [55, '🚀 Rockets', 'Fire Heavy Missiles / Grenade (F / 7)'],
    b3: [49, '🔄 Weapon', 'Switch Weapon (Q / 1)'],
    b4: [48, '💨 Evade', 'Combat Roll / Strafe Lock (C / 0)'],
    quick: [[53,'🔫 Fire','Primary Weapon (Space / 5)'],[55,'🚀 Missile','Rockets / Grenade (F / 7)'],[49,'🔄 Weapon','Cycle Weapon (Q / 1)'],[51,'✋ EnterVeh','Board Tank / Heli / Jeep (E / 3)'],[164,'📜 Radar','Mission Pause (Esc)']],
    numpad: {'1':'Next Gun','2':'Move ▲','3':'Vehicle','4':'Turn ◀','5':'Fire','6':'Turn ▶','7':'Missile','8':'Move ▼','9':'Map','*':'Cam','0':'Roll','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'f':55,'q':49,'e':51,'c':48,'m':57},
    rows: [
      ['Move Soldier / Steer Vehicle', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Primary Fire / Heavy Rockets', '<kbd>Space</kbd> Fire (5) · <kbd>F</kbd> Rockets (7)'],
      ['Switch Gun / Board Vehicle', '<kbd>Q</kbd> Weapon (1) · <kbd>E</kbd> Vehicle (3) · <kbd>C</kbd> Roll (0)']
    ]
  },
  payload: {
    layout: 'quad',
    b1: [53, '🔫 Blaster', 'Fire Twin Turret (Space / 5)'],
    b2: [55, '📦 Payload', 'Jettison Cargo / EMP Blast (F / 7)'],
    b3: [49, '⚡ Boost', 'Afterburner Boost (Shift / 1)'],
    b4: [48, '🛑 Brake', 'Reverse Thrusters (S / 0)'],
    quick: [[53,'🔫 Blaster','Fire Blaster (Space / 5)'],[55,'⚡ EMP/Drop','EMP / Cargo Action (F / 7)'],[49,'🚀 Boost','Afterburner (Shift / 1)'],[57,'🗺️ Nav','Waypoint Radar (M / 9)'],[164,'📜 Menu','Courier Menu (Esc)']],
    numpad: {'1':'Boost','2':'Thrust ▲','3':'Cam','4':'Steer ◀','5':'Blaster','6':'Steer ▶','7':'EMP/Cargo','8':'Brake ▼','9':'Radar','*':'Horn','0':'Reverse','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'f':55,'Shift':49,'c':51,'m':57},
    rows: [
      ['Drive & Steer Courier Rig', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Fire Blaster / EMP & Cargo', '<kbd>Space</kbd> Blaster (5) · <kbd>F</kbd> Cargo/EMP (7)'],
      ['Afterburner / Camera', '<kbd>Shift</kbd> Boost (1) · <kbd>C</kbd> Camera (3)']
    ]
  },
  pocketkingdom: {
    layout: 'dual',
    b1: [53, '✅ Confirm', 'Select / Deploy Squad (Space / Enter / 5)'],
    b2: [55, '❌ Cancel', 'Cancel / Back (Q / Backspace / 7)'],
    quick: [[53,'✅ Select','Confirm / Inspect (Enter / 5)'],[55,'❌ Back','Cancel / Return (Q / 7)'],[49,'🏰 Castle','Castle & Auctions (E / 1)'],[57,'🗺️ WorldMap','World Map (M / 9)'],[164,'📜 Menu','Kingdom Menu (Esc)']],
    numpad: {'1':'Castle','2':'Cursor ▲','3':'Units','4':'Cursor ◀','5':'Confirm','6':'Cursor ▶','7':'Cancel','8':'Cursor ▼','9':'Map','*':'Help','0':'Info','#':'Save'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'q':55,'Backspace':55,'e':49,'m':57},
    rows: [
      ['Move Map Cursor', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Confirm / Open City', '<kbd>Return ↵</kbd> or <kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Cancel / Castle / Map', '<kbd>Q</kbd> Back (7) · <kbd>E</kbd> Castle (1) · <kbd>M</kbd> Map (9)']
    ]
  },
  pathwaytoglory: {
    layout: 'quad',
    b1: [53, '🎯 Action', 'Select Soldier / Move / Fire (Space / 5)'],
    b2: [55, '🔄 Mode', 'Toggle Move / Aim / Overwatch (F / 7)'],
    b3: [49, '👥 Next Unit', 'Cycle Squad Member (Tab / 1)'],
    b4: [51, '🎒 Gear', 'Weapons & Grenades (E / 3)'],
    quick: [[53,'🎯 Action','Confirm Move / Fire (Space / 5)'],[55,'🔄 Mode','Switch Move/Aim Mode (F / 7)'],[49,'👥 Next','Next Soldier (Tab / 1)'],[51,'🎒 Weapons','Inventory & Grenades (E / 3)'],[127,'⏭️ End Turn','End Squad Turn (# / M)']],
    numpad: {'1':'Next Unit','2':'Pan ▲','3':'Weapons','4':'Pan ◀','5':'Action','6':'Pan ▶','7':'Move/Aim','8':'Pan ▼','9':'Stance','*':'Radio','0':'Cancel','#':'End Turn'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'f':55,'Tab':49,'q':49,'e':51,'c':57,'r':48,'m':127},
    rows: [
      ['Pan Battlefield & Aim Crosshair', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Confirm Move / Fire Shot', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Switch Move vs Aim Mode', '<kbd>F</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>'],
      ['Next Soldier / Gear / Stance', '<kbd>Tab</kbd> Next (1) · <kbd>E</kbd> Gear (3) · <kbd>C</kbd> Prone (9)'],
      ['End Turn', '<kbd>M</kbd> or <kbd>#</kbd>']
    ]
  },
  highseize: {
    layout: 'dual',
    b1: [53, '⚓ Command', 'Select Ship / Sail / Board (Space / 5)'],
    b2: [55, '💣 Broadside', 'Fire Cannons / Cancel (F / 7)'],
    quick: [[53,'⚓ Select','Select Ship / Port (Space / 5)'],[55,'💣 Cannons','Attack / Cancel (F / 7)'],[49,'⛵ Next Ship','Next Vessel (Tab / 1)'],[57,'🗺️ Chart','Archipelago Map (M / 9)'],[127,'⏭️ End Turn','End Fleet Turn (#)']],
    numpad: {'1':'Next Ship','2':'Chart ▲','3':'Port Info','4':'Chart ◀','5':'Command','6':'Chart ▶','7':'Cannons','8':'Chart ▼','9':'MiniMap','*':'Stats','0':'Cancel','#':'End Turn'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'f':55,'Tab':49,'e':51,'m':57},
    rows: [
      ['Navigate Sea Chart', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Select Vessel / Sail', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Broadside Attack / Next Ship', '<kbd>F</kbd> Attack/Back (7) · <kbd>Tab</kbd> Next Ship (1)']
    ]
  },
  wormsworldparty: {
    layout: 'quad',
    b1: [53, '🚀 Fire (Hold)', 'Hold for Shot Power / Select (Space / 5)'],
    b2: [55, '🦘 Jump Fwd', 'Jump Forward / Cancel (Z / 7)'],
    b3: [52, '🎒 Weapons', 'Weapons Arsenal Panel (Tab / Q / 4)'],
    b4: [56, '🤸 Backflip', 'Jump Up / Double-Tap Backflip (X / 8)'],
    quick: [[53,'🚀 Fire','Hold for Shot Power / OK (Space / 5)'],[52,'🎒 Weapons','Weapons Selection Panel (Tab / 4)'],[55,'🦘 Jump Fwd','Jump Forward (Z / 7)'],[56,'🤸 Jump Up','Jump Up / Double-Tap Backflip (X / 8)'],[50,'⏱️ Fuse','Grenade Fuse 1–5s (E / 2)']],
    numpad: {'1':'Cam ↖','2':'Fuse 1-5s','3':'Cam ↗','4':'Weapons','5':'Fire/OK','6':'Timer/Aim','7':'Jump Fwd','8':'Backflip','9':'Refocus','*':'NameTags','0':'Pause','#':'Menu'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'z':55,'x':56,'q':52,'Tab':52,'e':50,'c':57},
    rows: [
      ['Walk Worm & Aim Crosshair', '<kbd>A</kbd>/<kbd>D</kbd> Walk · <kbd>W</kbd>/<kbd>S</kbd> Aim Angle'],
      ['Fire Weapon (Hold Power)', 'Hold <kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:#fc8181;">(Key 5)</span>'],
      ['Jump Forward / Backflip', '<kbd>Z</kbd> Jump Fwd (Key 7) · Double-tap <kbd>X</kbd> Backflip (Key 8)'],
      ['Weapons Panel', '<kbd>Tab</kbd> or <kbd>Q</kbd> <span style="font-size:10px;color:#68d391;">(Key 4)</span>'],
      ['Grenade Fuse / Refocus Cam', '<kbd>E</kbd> Fuse (Key 2) · <kbd>C</kbd> Center Worm (Key 9)']
    ]
  },
  requiemofhell: {
    layout: 'quad',
    b1: [53, '🗡️ Slash', 'Sword Combo Attack (Space / J / 5)'],
    b2: [55, '🔥 HellSpell', 'Cast Equipped Spell (K / F / 7)'],
    b3: [48, '💨 Evade', 'Quick Dash / Dodge (Shift / 0)'],
    b4: [49, '🧪 Potion', 'Use Health / Mana Vial (E / 1)'],
    quick: [[53,'🗡️ Slash','Melee Combo (Space / 5)'],[55,'🔥 Spell','Cast Hell Magic (F / 7)'],[49,'🧪 Heal','Health Vial (E / 1)'],[51,'💧 Mana','Mana Vial (R / 3)'],[127,'🎒 Character','Inventory & Skills (Tab / #)']],
    numpad: {'1':'HP Potion','2':'Move ▲','3':'MP Potion','4':'Move ◀','5':'Slash','6':'Move ▶','7':'Spell','8':'Move ▼','9':'Map','*':'SwitchSpell','0':'Dash','#':'Inventory'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':53,'f':55,'k':55,'Shift':48,'e':49,'r':51,'m':57,'Tab':127},
    rows: [
      ['8-Direction Dungeon Run', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Melee Slash / Cast Spell', '<kbd>Space</kbd> Slash (5) · <kbd>F</kbd> Cast Spell (7)'],
      ['Potions & Inventory', '<kbd>E</kbd> HP Vial (1) · <kbd>R</kbd> MP Vial (3) · <kbd>Tab</kbd> Inv (#)'],
      ['Dash / Automap', '<kbd>Shift</kbd> Evade (0) · <kbd>M</kbd> Automap (9)']
    ]
  },
  rifts: {
    layout: 'dual',
    b1: [53, '🎯 Action', 'Confirm Move / Fire / Talk (Space / 5)'],
    b2: [55, '🔮 Psi/Skill', 'Psionics, Magic & Abilities (F / 7)'],
    quick: [[53,'🎯 Select','Confirm / Attack (Space / 5)'],[55,'🔮 Abilities','Psionics & Spells (F / 7)'],[49,'👥 Party','Switch Party Member (Tab / 1)'],[127,'🎒 Gear','Equipment & Quest Log (#)'],[164,'📜 Menu','System / Save (Esc)']],
    numpad: {'1':'Next Hero','2':'Grid ▲','3':'Inspect','4':'Grid ◀','5':'Confirm','6':'Grid ▶','7':'Psi/Magic','8':'Grid ▼','9':'Map','*':'Reload','0':'Cancel','#':'End/Inv'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'f':55,'Tab':49,'e':51,'m':57,'q':48},
    rows: [
      ['Explore & Tactical Grid', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Confirm / Attack / Talk', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Psionics & Magic Menu', '<kbd>F</kbd> Abilities (7) · <kbd>Tab</kbd> Party (1) · <kbd>Q</kbd> Back (0)']
    ]
  },
  theroots: {
    layout: 'quad',
    b1: [55, '⚔️ Attack', 'Weapon Attack (Space / J / 7)'],
    b2: [53, '✋ Action/OK', 'Talk / Open / Confirm (E / Enter / 5)'],
    b3: [56, '✨ Skill 1', 'Cast Skill 1 — Hold to Charge (F / 8)'],
    b4: [52, '🧪 HP Potion', 'Drink Health Potion (R / 4)'],
    quick: [[55,'⚔️ Attack','Weapon Attack (Space / 7)'],[53,'✋ Action','Interact / Confirm (E / 5)'],[56,'✨ Skill 1','Skill 1 — Hold to Charge (F / 8)'],[57,'🔥 Skill 2','Skill 2 — Hold to Charge (K / 9)'],[50,'🎒 Hero','Inventory, Armor & Skills (Tab / 2)']],
    numpad: {'1':'Quests','2':'Inventory','3':'Map','4':'HP Potion','5':'Action/OK','6':'AP Potion','7':'Attack','8':'Skill 1','9':'Skill 2','*':'Menu','0':'Cancel','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':55,'j':55,'e':53,'Enter':53,'f':56,'k':57,'r':52,'t':54,'m':51,'Tab':50,'q':48},
    rows: [
      ['Move Hero Across Realms', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Attack / Action & Talk', '<kbd>Space</kbd> Attack (Key 7) · <kbd>E</kbd> Action/Confirm (Key 5)'],
      ['Skills 1 & 2 (Hold to Charge)', '<kbd>F</kbd> Skill 1 (Key 8) · <kbd>K</kbd> Skill 2 (Key 9)'],
      ['Potions & Inventory', '<kbd>R</kbd> HP (4) · <kbd>T</kbd> AP (6) · <kbd>Tab</kbd> Inventory (Key 2)']
    ]
  },
  warhammer: {
    layout: 'dual',
    b1: [53, '💀 Command', 'Select Space Marine / Attack (Space / 5)'],
    b2: [55, '⏭️ Phase/Back', 'Cancel / End Phase (F / Q / 7)'],
    quick: [[53,'💀 Select','Select Unit / Bolter Fire (Space / 5)'],[55,'❌ Cancel','Cancel / Unit Info (Q / 7)'],[49,'🛡️ NextUnit','Next Space Marine (Tab / 1)'],[57,'🗺️ Auspex','Tactical Auspex Map (M / 9)'],[127,'⏭️ EndPhase','End Turn Phase (#)']],
    numpad: {'1':'Next Unit','2':'Cursor ▲','3':'Wargear','4':'Cursor ◀','5':'Select','6':'Cursor ▶','7':'Cancel','8':'Cursor ▼','9':'Auspex','*':'Status','0':'Overwatch','#':'End Phase'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'q':55,'f':55,'Tab':49,'e':51,'m':57},
    rows: [
      ['Move Battlefield Cursor', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Select Marine / Fire Bolter', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Next Unit / Wargear / End Phase', '<kbd>Tab</kbd> Next (1) · <kbd>E</kbd> Wargear (3) · <kbd>#</kbd> End Turn']
    ]
  },
  xmen: {
    layout: 'quad',
    b1: [53, '👊 Strike', 'Punch / Smash Combo (Space / J / 5)'],
    b2: [55, '⚡ Mutant', 'Use Mutant Superpower (F / K / 7)'],
    b3: [49, '🧬 Prev X', 'Switch X-Man Left (Q / 1)'],
    b4: [51, '🧬 Next X', 'Switch X-Man Right (E / 3)'],
    quick: [[53,'👊 Strike','Melee Combo (Space / 5)'],[55,'⚡ Power','Mutant Power (F / 7)'],[49,'🧬 Prev Hero','Switch Hero ◀ (Q / 1)'],[51,'🧬 Next Hero','Switch Hero ▶ (E / 3)'],[127,'🎒 X-Roster','Skills & Health Packs (Tab / #)']],
    numpad: {'1':'Hero ◀','2':'Move ▲','3':'Hero ▶','4':'Move ◀','5':'Strike','6':'Move ▶','7':'MutantPwr','8':'Move ▼','9':'Map','*':'HealPack','0':'Jump/Fly','#':'Roster'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':53,'f':55,'k':55,'q':49,'e':51,'z':48,'m':57,'Tab':127,'t':133},
    rows: [
      ['Move X-Men Squad', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Melee Combo / Mutant Power', '<kbd>Space</kbd> Strike (5) · <kbd>F</kbd> Mutant Power (7)'],
      ['Switch Active X-Man', '<kbd>Q</kbd> / <kbd>E</kbd> <span style="font-size:10px;color:#63b3ed;">(Key 1 / Key 3)</span>'],
      ['Jump & Fly / Roster / Heal', '<kbd>Z</kbd> Jump/Fly (0) · <kbd>Tab</kbd> Roster (#) · <kbd>T</kbd> Heal (*)']
    ]
  },
  xmen2: {
    layout: 'quad',
    b1: [53, '👊 Strike', 'Melee Attack Combo (Space / J / 5)'],
    b2: [55, '⚡ Mutant', 'Mutant / Brotherhood Power (F / K / 7)'],
    b3: [49, '🧬 Prev Hero', 'Switch Hero Left (Q / 1)'],
    b4: [51, '🧬 Next Hero', 'Switch Hero Right (E / 3)'],
    quick: [[53,'👊 Strike','Melee Attack (Space / 5)'],[55,'⚡ Power','Mutant Ability (F / 7)'],[49,'🧬 Hero ◀','Prev Character (Q / 1)'],[51,'🧬 Hero ▶','Next Character (E / 3)'],[127,'🎒 Upgrades','Powers & Gear (Tab / #)']],
    numpad: {'1':'Hero ◀','2':'Move ▲','3':'Hero ▶','4':'Move ◀','5':'Strike','6':'Move ▶','7':'MutantPwr','8':'Move ▼','9':'Map','*':'Health','0':'Jump/Fly','#':'Menu'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':53,'f':55,'k':55,'q':49,'e':51,'z':48,'m':57,'Tab':127,'t':133},
    rows: [
      ['Move Mutant Team', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Attack / Mutant Power', '<kbd>Space</kbd> Strike (5) · <kbd>F</kbd> Mutant Power (7)'],
      ['Switch Character / Fly', '<kbd>Q</kbd>/<kbd>E</kbd> Switch (1/3) · <kbd>Z</kbd> Jump/Fly (0)'],
      ['Upgrades & Map', '<kbd>Tab</kbd> Upgrades (#) · <kbd>M</kbd> Map (9)']
    ]
  },
  xanadu: {
    layout: 'quad',
    b1: [53, '⚔️ Attack', 'Sword Slash / Talk / Open (Space / J / 5)'],
    b2: [55, '🔮 Spell', 'Cast Guardian Magic (F / K / 7)'],
    b3: [49, '⚡ Skill', 'Weapon Skill Art (E / 1)'],
    b4: [48, '🧪 Item', 'Use Quick Item / Potion (R / 0)'],
    quick: [[53,'⚔️ Attack','Slash / Interact (Space / 5)'],[55,'🔮 Magic','Cast Spell (F / 7)'],[49,'⚡ Skill','Weapon Skill (E / 1)'],[48,'🧪 Potion','Use Quick Item (R / 0)'],[127,'🎒 Status','Guardians & Gear (Tab / #)']],
    numpad: {'1':'Skill','2':'Move ▲','3':'CycleSpell','4':'Move ◀','5':'Attack','6':'Move ▶','7':'Magic','8':'Move ▼','9':'Map','*':'QuickSave','0':'Use Item','#':'Inventory'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'j':53,'f':55,'k':55,'e':49,'q':51,'r':48,'m':57,'Tab':127},
    rows: [
      ['Explore Ruins & Dungeons', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Sword Attack / Interact', '<kbd>Space</kbd> or <kbd>J</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Cast Magic / Weapon Skill', '<kbd>F</kbd> Magic (7) · <kbd>E</kbd> Weapon Skill (1)'],
      ['Quick Item / Inventory / Map', '<kbd>R</kbd> Item (0) · <kbd>Tab</kbd> Gear (#) · <kbd>M</kbd> Map (9)']
    ]
  },
  civilization: {
    layout: 'dual',
    b1: [53, '🏛️ Select/City', 'Select Unit / Open City / Double-Tap Terrain (Space / 5)'],
    b2: [48, '🔄 Unit/City', 'Toggle Unit vs City Cursor Mode (Tab / 0)'],
    quick: [[53,'🏛️ Select','Select Unit / Open City (Space / 5)'],[48,'🔄 Mode','Units vs City Cursor Mode (Tab / 0)'],[49,'🏗️ Build','Found City / Orders (B / 1)'],[55,'📜 Advisor','Advisors / Close (Q / 7)'],[127,'⏭️ EndTurn','End Civilization Turn (#)']],
    numpad: {'1':'Build/Fort','2':'North ▲','3':'Next Unit','4':'West ◀','5':'Select/City','6':'East ▶','7':'Advisor','8':'South ▼','9':'Science','*':'Diplomacy','0':'Unit/City','#':'End Turn'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'Tab':48,'m':48,'q':55,'b':49,'t':57},
    rows: [
      ['Move Unit / Map Cursor', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Select Unit / Open City', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5 · 2× Terrain Info)</span>'],
      ['Unit vs City Cursor Mode', '<kbd>Tab</kbd> or <kbd>0</kbd> <span style="font-size:10px;color:#68d391;">(Key 0)</span>'],
      ['Build / Advisors / End Turn', '<kbd>B</kbd> Orders (1) · <kbd>Q</kbd> Advisor (7) · <kbd>#</kbd> End Turn']
    ]
  },
  catan: {
    layout: 'dual',
    b1: [53, '🎲 Roll/Build', 'Roll Dice / Place Road & Settlement (Space / 5)'],
    b2: [55, '🌾 Trade', 'Open Resource Trade / Back (T / 7)'],
    quick: [[53,'🎲 Roll/OK','Roll Dice / Confirm Build (Space / 5)'],[55,'🌾 Trade','Maritime & Player Trade (T / 7)'],[49,'🏠 Build','Build Road / Settlement / City (B / 1)'],[51,'🃏 DevCard','Play Development Card (C / 3)'],[127,'⏭️ EndTurn','Pass Dice / End Turn (#)']],
    numpad: {'1':'BuildMenu','2':'Hex ▲','3':'Dev Card','4':'Hex ◀','5':'Roll/OK','6':'Hex ▶','7':'Trade','8':'Hex ▼','9':'Stats','*':'Rules','0':'Cancel','#':'End Turn'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'Enter':53,'t':55,'b':49,'c':51,'q':48},
    rows: [
      ['Move Island Hex Cursor', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>'],
      ['Roll Dice / Confirm Placement', '<kbd>Space</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Build / Trade / Dev Cards', '<kbd>B</kbd> Build (1) · <kbd>T</kbd> Trade (7) · <kbd>C</kbd> Cards (3)'],
      ['End Turn', '<kbd>#</kbd>']
    ]
  },
  puyopop: {
    layout: 'dual',
    b1: [53, '↺ Rotate L', 'Rotate Puyo Counter-Clockwise (Z / Space / 5)'],
    b2: [55, '↻ Rotate R', 'Rotate Puyo Clockwise (X / Enter / 7)'],
    quick: [[14,'◀ Left','Shift Puyo Left (A / ←)'],[15,'▶ Right','Shift Puyo Right (D / →)'],[17,'⬇️ Drop','Fast Soft Drop (S / ↓)'],[53,'↺ Rot L','Rotate Left (Z / Space / 5)'],[55,'↻ Rot R','Rotate Right (X / 7)']],
    numpad: {'1':'Rot L','2':'Up','3':'Rot R','4':'Shift ◀','5':'Rot L','6':'Shift ▶','7':'Rot R','8':'FastDrop ▼','9':'Hold','*':'Menu','0':'Confirm','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'z':53,'x':55,'Enter':55},
    rows: [
      ['Shift Left / Right & Fast Drop', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd> · <kbd>S</kbd>/<kbd>↓</kbd> Drop'],
      ['Rotate Counter-Clockwise', '<kbd>Z</kbd> or <kbd>Space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Rotate Clockwise', '<kbd>X</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:#68d391;">(Key 7)</span>']
    ]
  },
  puzzlebobble: {
    layout: 'dual',
    b1: [53, '🫧 Fire Bubble', 'Launch Bubble (Space / Z / 5)'],
    b2: [55, '🎯 Fine Aim', 'Launch / Secondary Button (X / Enter / 7)'],
    quick: [[14,'↺ Aim L','Aim Pointer Left (A / ←)'],[15,'↻ Aim R','Aim Pointer Right (D / →)'],[53,'🫧 Shoot','Launch Bubble (Space / 5)'],[49,'🎯 Guide','Fine Aim / Menu (Shift / 1)'],[164,'📜 Pause','Pause Match (Esc)']],
    numpad: {'1':'Fine L','2':'Up','3':'Fine R','4':'Aim ◀','5':'FireBubble','6':'Aim ▶','7':'FireBubble','8':'Down','9':'Skip','*':'Menu','0':'Fire','#':'Pause'},
    keys: {'w':16,'ArrowUp':16,'s':17,'ArrowDown':17,'a':14,'ArrowLeft':14,'d':15,'ArrowRight':15,' ':53,'z':53,'x':55,'Enter':53,'Shift':49},
    rows: [
      ['Aim Bubble Launcher', '<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>'],
      ['Fire Bubble', '<kbd>Space</kbd> or <kbd>Z</kbd> or <kbd>Return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>'],
      ['Pause Match', '<kbd>Esc</kbd> or <kbd>Q</kbd>']
    ]
  }
};

function getGameProfile(game) {
  return PER_GAME_PROFILES[game?.id] || PER_GAME_PROFILES.shadowkey;
}

function updateControlsTable(game) {
  const titleEl = $('controls-card-title');
  if (titleEl) titleEl.textContent = ` ${game.title} — Controls`;

  const tbody = $('key-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';

  const prof = getGameProfile(game);
  const rows = [];
  if (game.hasMouseLook) {
    rows.push(['3D Mouse Look', '<kbd>Mouse Move</kbd> <span style="font-size:10px;color:var(--gold);">(360° Aim & Turn · Esc to free)</span>']);
  }
  for (const r of prof.rows) rows.push(r);
  rows.push(['Softkeys & Keypad', '<kbd>Esc</kbd> L-Soft · <kbd>Backspace</kbd>/<kbd>F2</kbd> R-Soft · <kbd>0–9 * #</kbd>']);
  rows.push(['Mobile & Overlay HUD', 'Tap <strong>🕹️ Overlay</strong> or rotate phone for full-screen thumb pads']);

  for (const [action, keys] of rows) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${action}</td><td>${keys}</td>`;
    tbody.appendChild(tr);
  }

  // Update both Docked and Floating N-Gage Numpad labels dynamically for this exact game!
  if (prof.numpad) {
    const order = [
      ['49','1'], ['50','2'], ['51','3'],
      ['52','4'], ['53','5'], ['54','6'],
      ['55','7'], ['56','8'], ['57','9'],
      ['133','*'], ['48','0'], ['127','#']
    ];
    const markup = order.map(([scan, key]) => {
      const tag = prof.numpad[key] || '';
      const isPrimary = key === '5';
      return `<button data-scan="${scan}" class="${isPrimary ? 'active' : ''}"><span class="num-val">${key}</span><span class="num-tag">${tag}</span></button>`;
    }).join('');
    for (const gridId of ['numpad-grid', 'floating-numpad-grid']) {
      const gridEl = $(gridId);
      if (gridEl) {
        gridEl.innerHTML = markup;
        bindPointerButtons(gridEl);
      }
    }
  }
}

function updateQuickBar(game) {
  const quickBar = $('quick-bar');
  if (!quickBar) return;
  const prof = getGameProfile(game);
  quickBar.innerHTML = prof.quick.map(([scan, label, tip]) =>
    `<button data-scan="${scan}" class="quick-btn" title="${tip}">${label}</button>`
  ).join('');
  bindPointerButtons(quickBar);
}

function updateControlsDeck(game) {
  const deck = $('deck-content');
  if (!deck) return;
  const prof = getGameProfile(game);

  if (prof.layout === 'pinball') {
    deck.innerHTML = `
      <div class="controls-deck-inner">
        <div class="deck-wing deck-left flipper-wing">
          <div class="flipper-top-row">
            <button data-scan="16" class="nudge-btn" title="Nudge Table Up (W / ↑)">⬆ NUDGE</button>
          </div>
          <button data-scan="14" class="flipper-btn flipper-left" title="Left Flipper (A / Left Shift / ←)">
            <span>◀ LEFT FLIPPER</span>
            <span class="flipper-sub">D-Pad ◀ · A · Shift</span>
          </button>
        </div>
        <div class="deck-wing deck-right flipper-wing">
          <div class="flipper-top-row">
            <button data-scan="17" class="plunger-btn" title="Pull Plunger / Launch (↓ / S)">🚀 LAUNCH</button>
            <button data-scan="57" class="nudge-btn" title="Hold Key 9 + D-Pad for Power-Up (E / 9)">⚡ POWER</button>
          </div>
          <button data-scan="53" class="flipper-btn flipper-right" title="Right Flipper / Select (D / Right Shift / → / Key 5)">
            <span>RIGHT FLIPPER ▶</span>
            <span class="flipper-sub">Key 5 · D · Shift</span>
          </button>
        </div>
      </div>`;
  } else if (prof.layout === 'racing') {
    deck.innerHTML = `
      <div class="controls-deck-inner">
        <div class="deck-wing deck-left">
          <div class="dpad" aria-label="Steering D-Pad">
            <span></span><button data-scan="16" aria-label="Up">▲</button><span></span>
            <button data-scan="14" aria-label="Steer Left">◀</button>
            <button data-scan="167" class="dpad-ok" aria-label="OK">OK</button>
            <button data-scan="15" aria-label="Steer Right">▶</button>
            <span></span><button data-scan="17" aria-label="Down">▼</button><span></span>
          </div>
        </div>
        <div class="deck-wing deck-right">
          <div class="racing-pedals">
            <button data-scan="${prof.boostScan}" class="pedal-btn nitro-btn" title="${prof.boostLabel} (${prof.boostSub})">
              ${prof.boostLabel}
              <span style="font-size:9px;opacity:0.85;">${prof.boostSub}</span>
            </button>
            <button data-scan="${prof.brakeScan}" class="pedal-btn pedal-brake" title="${prof.brakeLabel} (${prof.brakeSub})">
              ${prof.brakeLabel}
              <span style="font-size:9px;opacity:0.85;">${prof.brakeSub}</span>
            </button>
            <button data-scan="${prof.gasScan}" class="pedal-btn pedal-gas" title="${prof.gasLabel} (${prof.gasSub})">
              ${prof.gasLabel}
              <span style="font-size:9px;opacity:0.85;">${prof.gasSub}</span>
            </button>
          </div>
        </div>
      </div>`;
  } else if (prof.layout === 'fps3d') {
    const [pScan, pLbl, pTip] = prof.primary;
    const [sScan, sLbl, sTip] = prof.secondary;
    const [tScan, tLbl, tTip] = prof.tertiary;
    const [uScan, uLbl, uTip] = prof.aimUpBtn || [50, '🎯 Aim ▲', 'Aim / Look Up (I / Key 2)'];
    const [dScan, dLbl, dTip] = prof.aimDownBtn || [56, '🎯 Aim ▼', 'Aim / Look Down (K / Key 8)'];
    const isGhost = game?.id === 'ghostrecon';
    deck.innerHTML = `
      <div class="controls-deck-inner">
        <div class="deck-wing deck-left">
          <div class="dpad" aria-label="Directional pad">
            <span></span><button data-scan="16" aria-label="${isGhost ? 'Aim Up / Menu Up' : 'Move Forward'}">▲</button><span></span>
            <button data-scan="14" aria-label="Turn Left / Menu Left">◀</button>
            <button data-scan="167" class="dpad-ok" aria-label="Confirm / OK">OK</button>
            <button data-scan="15" aria-label="Turn Right / Menu Right">▶</button>
            <span></span><button data-scan="17" aria-label="${isGhost ? 'Aim Down / Menu Down' : 'Move Backward'}">▼</button><span></span>
          </div>
        </div>
        <div class="deck-wing deck-right">
          <div class="action-grid">
            <div class="action-row">
              <button data-scan="52" class="cam-btn" title="Strafe Left (A / Key 4)">◀ Strafe L</button>
              <button data-scan="54" class="cam-btn" title="Strafe Right (D / Key 6)">Strafe R ▶</button>
            </div>
            <div class="action-row primary-actions">
              <button data-scan="${pScan}" class="big-action-btn btn-attack" title="${pTip}">${pLbl}</button>
              <button data-scan="${sScan}" class="big-action-btn btn-interact" title="${sTip}">${sLbl}</button>
              <button data-scan="${tScan}" class="big-action-btn btn-magic" title="${tTip}">${tLbl}</button>
            </div>
            <div class="action-row">
              ${isGhost
                ? `<button data-scan="50" class="cam-btn" title="Walk Forward (W / Key 2)">▲ Walk Fwd</button>
                   <button data-scan="56" class="cam-btn" title="Walk Backward (S / Key 8)">▼ Walk Back</button>`
                : `<button data-scan="${uScan}" class="cam-btn" title="${uTip}">${uLbl}</button>
                   <button data-scan="${dScan}" class="cam-btn" title="${dTip}">${dLbl}</button>`}
            </div>
          </div>
        </div>
      </div>`;
  } else if (prof.layout === 'quad') {
    const [s1, l1, t1] = prof.b1, [s2, l2, t2] = prof.b2, [s3, l3, t3] = prof.b3, [s4, l4, t4] = prof.b4;
    deck.innerHTML = `
      <div class="controls-deck-inner">
        <div class="deck-wing deck-left">
          <div class="dpad" aria-label="Directional pad">
            <span></span><button data-scan="16" aria-label="Up">▲</button><span></span>
            <button data-scan="14" aria-label="Left">◀</button>
            <button data-scan="167" class="dpad-ok" aria-label="OK">OK</button>
            <button data-scan="15" aria-label="Right">▶</button>
            <span></span><button data-scan="17" aria-label="Down">▼</button><span></span>
          </div>
        </div>
        <div class="deck-wing deck-right">
          <div class="action-grid" style="display:flex;flex-direction:column;gap:8px;">
            <div class="action-row primary-actions">
              <button data-scan="${s1}" class="big-action-btn btn-attack" title="${t1}">${l1}</button>
              <button data-scan="${s2}" class="big-action-btn btn-interact" title="${t2}">${l2}</button>
            </div>
            <div class="action-row primary-actions">
              <button data-scan="${s3}" class="big-action-btn btn-magic" title="${t3}">${l3}</button>
              <button data-scan="${s4}" class="big-action-btn" style="background:#26334d;color:#e2e8f0;border:1px solid rgba(255,255,255,0.14);" title="${t4}">${l4}</button>
            </div>
          </div>
        </div>
      </div>`;
  } else {
    const [s1, l1, t1] = prof.b1, [s2, l2, t2] = prof.b2;
    deck.innerHTML = `
      <div class="controls-deck-inner">
        <div class="deck-wing deck-left">
          <div class="dpad" aria-label="Directional pad">
            <span></span><button data-scan="16" aria-label="Up">▲</button><span></span>
            <button data-scan="14" aria-label="Left">◀</button>
            <button data-scan="167" class="dpad-ok" aria-label="OK">OK</button>
            <button data-scan="15" aria-label="Right">▶</button>
            <span></span><button data-scan="17" aria-label="Down">▼</button><span></span>
          </div>
        </div>
        <div class="deck-wing deck-right">
          <div class="action-grid" style="display:flex;gap:10px;align-items:center;">
            <button data-scan="${s1}" class="big-action-btn btn-attack" style="min-width:86px;min-height:66px;border-radius:14px;" title="${t1}">${l1}</button>
            <button data-scan="${s2}" class="big-action-btn btn-magic" style="min-width:86px;min-height:66px;border-radius:14px;" title="${t2}">${l2}</button>
          </div>
        </div>
      </div>`;
  }

  bindPointerButtons(deck);
  bindSlideDpads(deck);
}

function initLibrary() {
  const modal = $('library-modal');
  const backdrop = $('library-backdrop');
  const closeBtn = $('library-close');
  const openBtn = $('library-btn');
  const headerOpenBtn = $('header-library-btn');
  const hudOpenBtn = $('hud-library-btn');
  const searchInput = $('library-search');
  const genresContainer = $('library-genres');
  const grid = $('library-grid');
  const countEl = $('library-count');

  if (!modal || !grid) return;

  let activeGenre = 'all';
  let searchTerm = '';

  async function openLibrary() {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      } catch {}
    }
    modal.hidden = false;
    document.body.classList.add('modal-open');
    if (searchInput) {
      searchInput.value = '';
      searchTerm = '';
      const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
      if (!isTouch) setTimeout(() => searchInput.focus(), 100);
    }
    renderGrid();
  }

  function closeLibrary() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  if (openBtn) openBtn.onclick = openLibrary;
  if (headerOpenBtn) headerOpenBtn.onclick = openLibrary;
  if (hudOpenBtn) hudOpenBtn.onclick = openLibrary;
  if (closeBtn) closeBtn.onclick = closeLibrary;
  if (backdrop) backdrop.onclick = closeLibrary;

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) {
      closeLibrary();
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      searchTerm = e.target.value.toLowerCase().trim();
      renderGrid();
    });
  }

  if (genresContainer) {
    genresContainer.addEventListener('click', e => {
      const btn = e.target.closest('.genre-pill');
      if (!btn) return;
      genresContainer.querySelectorAll('.genre-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeGenre = btn.dataset.genre || 'all';
      renderGrid();
    });
  }

  function renderGrid() {
    const filtered = CATALOG.filter(g => {
      const gl = (g.genre + ' ' + (g.controls?.type || '')).toLowerCase();
      if (activeGenre === '3d' && !g.is3D) return false;
      if (activeGenre === 'pinball' && !gl.includes('pinball')) return false;
      if (activeGenre === 'fps' && !gl.includes('fps') && !gl.includes('shooter') && !gl.includes('stealth')) return false;
      if (activeGenre === 'racing' && !gl.includes('racing') && !gl.includes('rally') && !gl.includes('kart')) return false;
      if (activeGenre === 'platformer' && !gl.includes('platformer') && !gl.includes('arcade') && !gl.includes('puzzle') && !gl.includes('tilt')) return false;
      if (activeGenre === 'sports' && !gl.includes('sports') && !gl.includes('skate') && !gl.includes('tennis') && !gl.includes('football') && !gl.includes('wwe')) return false;
      if (activeGenre === 'rpg' && !gl.includes('rpg') && !gl.includes('strategy') && !gl.includes('tactics') && !gl.includes('board')) return false;
      if (activeGenre === 'action' && !gl.includes('action') && !gl.includes('fighter') && !gl.includes('tank3d') && !gl.includes('stealth')) return false;

      if (searchTerm) {
        const hay = (g.title + ' ' + g.genre + ' ' + (g.developer || '') + ' ' + (g.year || '')).toLowerCase();
        if (!hay.includes(searchTerm)) return false;
      }
      return true;
    });

    if (countEl) countEl.textContent = `${filtered.length} Games`;

    grid.innerHTML = filtered.map(g => {
      const isCurrent = currentGame && currentGame.id === g.id;
      return `
        <div class="game-card ${isCurrent ? 'current-game' : ''}" onclick="selectGame('${g.id}')">
          <div class="game-card-boxart-wrap">
            <img src="covers/${g.id}.jpg" alt="${g.title} Nokia N-Gage Box Art" loading="lazy" onerror="this.src='cover.jpg'">
            ${g.is3D ? '<span class="boxart-3d-pill">3D</span>' : ''}
          </div>
          <div class="game-card-details" style="padding: 12px 14px 6px;">
            <div class="game-card-header">
              <span class="game-genre-badge">${g.genre}</span>
              <span class="game-size-badge">${g.sizeMb} MB</span>
            </div>
            <h3 class="game-card-title">${g.title}</h3>
            <p class="game-card-meta">${g.developer || 'Nokia'} · ${g.year || '2004'}</p>
            <p class="game-card-controls">🎮 ${g.hasMouseLook ? '3D Mouse Look + WASD' : (g.controls?.type === 'pinball' ? 'Flippers & Plunger' : (g.controls?.type === 'racing' ? 'Steering & Pedals' : 'Dedicated Controls'))}</p>
          </div>
          <div class="game-card-footer" style="padding: 0 14px 14px;">
            ${isCurrent ? '<span class="current-badge">✓ Playing Now</span>' : '<button class="play-btn">Play Game ▶</button>'}
          </div>
        </div>
      `;
    }).join('');
  }

  // Pre-render the grid so cards are ready instantly
  renderGrid();
}

window.selectGame = function(gameId) {
  if (currentGame && currentGame.id === gameId && running) {
    const modal = $('library-modal');
    if (modal) modal.hidden = true;
    document.body.classList.remove('modal-open');
    return;
  }
  localStorage.setItem('ngage-selected-game', gameId);
  const url = new URL(window.location.href);
  url.searchParams.set('game', gameId);
  url.searchParams.set('autostart', '1');
  window.location.href = url.toString();
};

function startBoot() {
  if (booting || running) return;
  unlockAudio();
  if ($('start')) {
    $('start').hidden = true;
    $('start').disabled = true;
  }
  boot().catch(fail);
}

async function boot() {
  if (booting || running) return;
  booting = true;

  if (window.location.protocol === 'file:') {
    booting = false;
    throw new Error('Please double-click "Launch N-Gage Arcade" in your N-Gage Arcade folder instead of opening index.html directly.');
  }

  if (!crossOriginIsolated || typeof SharedArrayBuffer === 'undefined') {
    progress(10, 'Activating security context for emulator…');
    const retries = Number(sessionStorage.getItem('ngage-coi-retries') || '0');
    if ('serviceWorker' in navigator && retries < 2) {
      sessionStorage.setItem('ngage-coi-retries', String(retries + 1));
      if (navigator.serviceWorker.controller) {
        booting = false;
        window.location.reload();
        return;
      }
      try {
        await navigator.serviceWorker.register('coi-serviceworker.js').catch(() => {});
        await Promise.race([
          navigator.serviceWorker.ready,
          new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 2500))
        ]);
        booting = false;
        window.location.reload();
        return;
      } catch (e) {
        booting = false;
        window.location.reload();
        return;
      }
    }
    booting = false;
    throw new Error('Browser security isolation (SharedArrayBuffer) could not be enabled. Make sure you opened http://localhost:8792 via Launch N-Gage Arcade (not a raw file:// path or Private Browsing window).');
  }
  sessionStorage.removeItem('ngage-coi-retries');

  if (!window.WebAssembly || !window.DecompressionStream) {
    throw new Error('This browser does not support the required emulator features.');
  }

  progress(5, 'Loading emulator…');
  await loadScript();

  const factory = window.createEKA2L1Module || globalThis.createEKA2L1Module || (typeof createEKA2L1Module !== 'undefined' ? createEKA2L1Module : null) || window.EKA2L1;
  if (typeof factory !== 'function') throw new Error('The emulator module failed to initialize. Reload to retry.');

  mod = await factory({
    canvas: $('canvas'),
    noInitialRun: true,
    locateFile: name => name + '?v=32',
    print: log,
    printErr: log,
    onAbort: why => fail(new Error(String(why)))
  });

  if (window.__ekAudio && typeof window.__ekAudio.ensureReady === 'function') {
    await window.__ekAudio.ensureReady();
  }

  call('wasm_set_jit', null, ['number'], [acceleration]);
  fsCaseCache = new Map();
  mod.FS.mkdirTree(SAVE_ROOT);
  mod.FS.mount(mod.FS.filesystems.IDBFS, {}, SAVE_ROOT);
  
  progress(25, 'Restoring local saves…');
  await sync(true);

  // Local Desktop Edition: probe native disk save API (/api/saves/<gameId>)
  if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') {
    try {
      const diskResp = await fetch(`/api/saves/${encodeURIComponent(currentGame.id)}`, { cache: 'no-store' });
      if (diskResp.ok && (diskResp.headers.get('content-type') || '').includes('application/json')) {
        window.__NGAGE_LOCAL_DISK_SAVES = true;
        if ($('save-storage-desc')) {
          $('save-storage-desc').textContent = 'Local Desktop Mode Active: Progress is automatically saved directly to your saves/ folder on disk and mirrored in IndexedDB.';
        }
        const diskData = await diskResp.json();
        if (!imported && saveFiles().length === 0 && Array.isArray(diskData?.files) && diskData.files.length > 0) {
          for (const file of diskData.files) {
            const fullPath = SAVE_ROOT + '/' + file.path.replace(/^\/+/, '');
            mod.FS.mkdirTree(fullPath.slice(0, fullPath.lastIndexOf('/')));
            mod.FS.writeFile(fullPath, Uint8Array.from(atob(file.data), c => c.charCodeAt(0)));
          }
          await sync();
          log(`Restored ${diskData.files.length} save file(s) from local disk.`);
        }
      }
    } catch (e) {}
  }

  // 1. Download & Extract N-Gage System ROM
  progress(35, 'Loading N-Gage System ROM…');
  const sysResp = await fetch('system.zip.gz?v=32');
  if (!sysResp.ok || !sysResp.body) throw new Error('The N-Gage system ROM download failed. Reload to retry.');
  extract(new Uint8Array(await new Response(sysResp.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), true);

  // 2. Download & Extract Selected Game Package
  progress(55, `Loading ${currentGame.title}…`);
  const gameResp = await fetch(currentGame.package + '?v=32');
  if (!gameResp.ok || !gameResp.body) throw new Error(`Game data download failed for ${currentGame.title}. Reload to retry.`);
  extract(new Uint8Array(await new Response(gameResp.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), false);

  if (imported) {
    if (saveFiles().length) exportSaves('-before-import');
    const appDir = currentGame.appDir || 'system/apps/6R51';
    for (const file of imported) {
      const path = SAVE_ROOT + '/' + appDir + '/' + file.path.split('/').pop();
      mod.FS.mkdirTree(path.slice(0, path.lastIndexOf('/')));
      mod.FS.writeFile(path, Uint8Array.from(atob(file.data), c => c.charCodeAt(0)));
    }
    await sync();
    if ($('message')) $('message').textContent = 'Saves imported.';
  }

  // Link preloaded /fonts, /miscs/compat, /patch, /resources into /eka2l1 working directory
  for (const [src, dst] of [['/fonts', '/eka2l1/fonts'], ['/miscs/compat', '/eka2l1/compat'], ['/patch', '/eka2l1/patch'], ['/resources', '/eka2l1/resources']]) {
    try {
      if (mod.FS.analyzePath(src).exists && !mod.FS.analyzePath(dst).exists) {
        mod.FS.symlink(src, dst);
      }
    } catch (e) {}
  }

  mod.FS.writeFile('/eka2l1/config.yml', 'cpu: dyncom\ndevice: 0\nlanguage: 1\nenable-nearest-neighbor-filter: true\n');
  progress(75, 'Starting N-Gage…');

  try {
    mod.callMain([]);
  } catch (e) {
    if (e !== 'unwind' && e?.name !== 'ExitStatus') throw e;
  }

  call('wasm_set_jit', null, ['number'], [acceleration]);
  const init = call('wasm_init_with_rom', 'number', ['string', 'string'], ['', '']);
  if (init !== 0) throw new Error('N-Gage initialization failed (' + init + ').');

  call('wasm_set_screen_rotation', null, ['number'], [0]);
  const launch = call('wasm_launch_app', 'number', ['number'], [currentGame.uid]);
  if (launch !== 0) throw new Error(`${currentGame.title} could not be launched (${launch}).`);

  running = true;
  booting = false;
  document.querySelectorAll('[data-scan]').forEach(button => { button.disabled = false; });
  if ($('mouselook')) $('mouselook').disabled = !currentGame.hasMouseLook;
  if ($('pause')) $('pause').disabled = false;
  if ($('sound')) $('sound').disabled = false;
  if ($('export')) $('export').disabled = false;
  if ($('import')) $('import').disabled = true;
  if ($('overlay')) $('overlay').hidden = true;
  if ($('status')) $('status').textContent = 'Running';
  $('canvas').focus({preventScroll:true});

  await persist();
  setInterval(() => { if (running) void persist(); }, 15000);

  const startedAt = performance.now();
  const monitor = setInterval(() => {
    if (!running) { clearInterval(monitor); return; }
    const info = JSON.parse(call('wasm_last_app_exit', 'string') || '{}');
    const isCleanLauncherHandoff = (info.type === 0 && info.reason === 0) || info.category === 'None';
    if ((info.exited || info.category !== undefined) && !isCleanLauncherHandoff) {
      clearInterval(monitor);
      fail(new Error(`${currentGame.title} stopped unexpectedly. Reload to retry.`));
      return;
    }
    const fps = call('wasm_get_fps', 'number');
    const redraws = call('wasm_get_redraw_count', 'number');
    if ($('status')) {
      $('status').textContent = paused ? 'Paused' : redraws > 0 ? (fps > 0 ? `Running (${fps} FPS)` : 'Running') : 'Starting game…';
    }
  }, 1000);
}

if ($('start')) {
  $('start').onclick = () => startBoot();
}

function unlockAudio() {
  if (window.__ekAudio) {
    if (typeof window.__ekAudio.ensureCtx === 'function') {
      window.__ekAudio.ensureCtx();
    } else if (window.__ekAudio.ctx && window.__ekAudio.ctx.state === 'suspended') {
      window.__ekAudio.ctx.resume().catch(() => {});
    }
  }
}

['pointerdown', 'pointerup', 'click', 'keydown', 'touchstart', 'touchend'].forEach(type => {
  window.addEventListener(type, unlockAudio, { passive: true });
});

function setPaused(shouldPause) {
  if (!running || paused === shouldPause) return;
  paused = shouldPause;
  if (paused) {
    call('wasm_pause');
    releaseKeys();
    exitMouseLock();
    if ($('pause')) { $('pause').textContent = 'Resume'; $('pause').classList.add('active'); }
    if ($('hud-pause-btn')) { $('hud-pause-btn').textContent = '▶️'; $('hud-pause-btn').classList.add('active'); }
    if ($('status')) $('status').textContent = 'Paused';
    if ($('pause-overlay')) $('pause-overlay').hidden = false;
  } else {
    unlockAudio();
    call('wasm_resume');
    if ($('pause')) { $('pause').textContent = 'Pause'; $('pause').classList.remove('active'); }
    if ($('hud-pause-btn')) { $('hud-pause-btn').textContent = '⏸'; $('hud-pause-btn').classList.remove('active'); }
    if ($('status')) $('status').textContent = 'Running';
    if ($('pause-overlay')) $('pause-overlay').hidden = true;
    $('canvas')?.focus({preventScroll:true});
  }
}

if ($('pause-overlay')) {
  $('pause-overlay').onclick = () => {
    if (running && paused) setPaused(false);
  };
}

document.addEventListener('keydown', e => {
  if (e.key === 'p' || e.key === 'P') {
    if (running && !isMouseLocked()) {
      e.preventDefault();
      setPaused(!paused);
      return;
    }
  }
  if (running && paused) {
    setPaused(false);
  }
});

function keyDown(scan, source) {
  if (!running || paused) return;
  if (!pressed.has(source)) {
    pressed.set(source, scan);
    keyTimes.set(source, performance.now());
    clearTimeout(releaseTimers.get(source));
    releaseTimers.delete(source);
    log('Input down: ' + scan);
    call('wasm_send_key', null, ['number', 'number'], [scan, 1]);
  }
}

function keyUp(source, force = false) {
  if (!pressed.has(source)) return;
  const scan = pressed.get(source);
  const remaining = 90 - (performance.now() - keyTimes.get(source));
  if (!force && remaining > 0) {
    clearTimeout(releaseTimers.get(source));
    releaseTimers.set(source, setTimeout(() => keyUp(source, true), remaining));
    return;
  }
  clearTimeout(releaseTimers.get(source));
  releaseTimers.delete(source);
  pressed.delete(source);
  keyTimes.delete(source);
  log('Input up: ' + scan);
  if (![...pressed.values()].includes(scan)) call('wasm_send_key', null, ['number', 'number'], [scan, 0]);
}

function releaseKeys() {
  for (const source of [...pressed.keys()]) keyUp(source, true);
  document.querySelectorAll('.pressed').forEach(b => b.classList.remove('pressed'));
}

function getScanCodeForKeyEvent(e) {
  const k = e.key;
  // Universal N-Gage numeric keypad & softkeys
  if (k >= '0' && k <= '9') return 48 + (k.charCodeAt(0) - 48);
  if (k === '*') return 133;
  if (k === '#') return 127;
  if (k === 'Escape' || k === 'F1') return 164;
  if (k === 'F2') return 165;

  // Arrow keys ALWAYS map directly to authentic N-Gage D-Pad (never strafe)
  if (k === 'ArrowUp') return 16;
  if (k === 'ArrowDown') return 17;
  if (k === 'ArrowLeft') return 14;
  if (k === 'ArrowRight') return 15;

  const prof = getGameProfile(currentGame);
  // In 3D FPS games, A/D turn Left/Right (D-Pad 14/15) by default and only strafe (52/54) while Mouse Look is actively locked
  if (prof.mouseLockStrafeAD && isMouseLocked()) {
    const low = k.length === 1 ? k.toLowerCase() : '';
    if (e.code === 'KeyA' || low === 'a') return 52;
    if (e.code === 'KeyD' || low === 'd') return 54;
  }

  const map = prof.keys || {};
  if (e.code && map[e.code] !== undefined) return map[e.code];
  if (map[k] !== undefined) return map[k];
  if (k.length === 1 && map[k.toLowerCase()] !== undefined) return map[k.toLowerCase()];

  if (k === 'Enter') return 167;
  if (k === 'Backspace') return 165;
  return null;
}

window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.repeat) return;
  if (e.key === 'F12' || (e.metaKey && e.altKey && e.key === 'i')) return;

  const scan = getScanCodeForKeyEvent(e);
  if (scan !== null) {
    e.preventDefault();
    e.stopPropagation();
    unlockAudio();
    keyDown(scan, 'key:' + e.code);
    document.querySelectorAll(`[data-scan="${scan}"]`).forEach(b => b.classList.add('pressed'));
  }
}, { capture: true });

window.addEventListener('keyup', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  const source = 'key:' + e.code;
  const activeScan = pressed.has(source) ? pressed.get(source) : getScanCodeForKeyEvent(e);
  if (activeScan !== null && activeScan !== undefined) {
    e.preventDefault();
    e.stopPropagation();
    keyUp(source);
    document.querySelectorAll(`[data-scan="${activeScan}"]`).forEach(b => b.classList.remove('pressed'));
  }
}, { capture: true });

// ----------------------------------------------------
// FPS 3D Mouse Look & Pointer Lock System
// ----------------------------------------------------
let mouseAccumX = 0;
let mouseAccumY = 0;
let mouseAnimFrame = null;
let lastMouseLookTime = performance.now();
const THRESHOLD = 0.5;

function isMouseLocked() {
  const elem = document.pointerLockElement || document.mozPointerLockElement || document.webkitPointerLockElement;
  return elem === $('canvas');
}

function requestMouseLock() {
  if (!running || paused || !currentGame?.hasMouseLook) return;
  const canvas = $('canvas');
  if (!canvas) return;
  const req = canvas.requestPointerLock || canvas.mozRequestPointerLock || canvas.webkitRequestPointerLock;
  if (req) {
    try { req.call(canvas); } catch (e) { log('Pointer lock error: ' + e); }
  }
}

function exitMouseLock() {
  const exit = document.exitPointerLock || document.mozExitPointerLock || document.webkitExitPointerLock;
  if (exit) {
    try { exit.call(document); } catch (e) {}
  }
}

function updateMouseLockState() {
  const locked = isMouseLocked();
  if ($('mouselook')) {
    $('mouselook').classList.toggle('active', locked);
    $('mouselook').textContent = locked ? '🖱️ Free Mouse (Esc)' : '🖱️ Mouse Look';
  }
  if ($('mouse-crosshair')) $('mouse-crosshair').hidden = !locked;
  if ($('mouselook-badge')) $('mouselook-badge').hidden = !locked;

  if (!locked) {
    keyUp('mouse:turnLeft', true);
    keyUp('mouse:turnRight', true);
    keyUp('mouse:lookUp', true);
    keyUp('mouse:lookDown', true);
    keyUp('mouse:attack', true);
    keyUp('mouse:spell', true);
    keyUp('mouse:interact', true);
    document.querySelectorAll('.controls-deck .pressed, .quick-bar .pressed').forEach(b => b.classList.remove('pressed'));
    mouseAccumX = 0;
    mouseAccumY = 0;
    if (mouseAnimFrame) {
      cancelAnimationFrame(mouseAnimFrame);
      mouseAnimFrame = null;
    }
  } else {
    unlockAudio();
    lastMouseLookTime = performance.now();
    if (!mouseAnimFrame) {
      mouseAnimFrame = requestAnimationFrame(processMouseLook);
    }
  }
}

['pointerlockchange', 'mozpointerlockchange', 'webkitpointerlockchange'].forEach(evt => {
  document.addEventListener(evt, updateMouseLockState);
});

function getActiveLookScans() {
  if (!currentGame) return null;
  const prof = getGameProfile(currentGame);
  if (prof.lookScans) return prof.lookScans;
  if (currentGame.hasMouseLook) return { left: 14, right: 15, up: 50, down: 56 };
  if (currentGame.id === 'splintercellct') return { left: 52, right: 54, up: 50, down: 56 };
  return null;
}

function processMouseLook() {
  if (!isMouseLocked()) {
    mouseAnimFrame = null;
    return;
  }

  const now = performance.now();
  const dt = Math.min(0.05, Math.max(0.001, (now - lastMouseLookTime) / 1000));
  lastMouseLookTime = now;

  const cfg = LOOK_SPEED_PRESETS[currentLookSpeed] || LOOK_SPEED_PRESETS['2x'];
  const scans = getActiveLookScans() || { left: 14, right: 15, up: 50, down: 56 };
  const sLeft = scans.left;
  const sRight = scans.right;
  const sUp = scans.up;
  const sDown = scans.down;

  // Horizontal Turn / Aim
  if (sRight && mouseAccumX > THRESHOLD) {
    keyDown(sRight, 'mouse:turnRight');
    keyUp('mouse:turnLeft', true);
    document.querySelectorAll(`[data-scan="${sRight}"]`).forEach(b => b.classList.add('pressed'));
    if (sLeft) document.querySelectorAll(`[data-scan="${sLeft}"]`).forEach(b => b.classList.remove('pressed'));
    const drain = (cfg.drainBase + mouseAccumX * cfg.drainFactor) * dt;
    mouseAccumX = Math.max(0, mouseAccumX - drain);
  } else if (sLeft && mouseAccumX < -THRESHOLD) {
    keyDown(sLeft, 'mouse:turnLeft');
    keyUp('mouse:turnRight', true);
    document.querySelectorAll(`[data-scan="${sLeft}"]`).forEach(b => b.classList.add('pressed'));
    if (sRight) document.querySelectorAll(`[data-scan="${sRight}"]`).forEach(b => b.classList.remove('pressed'));
    const drain = (cfg.drainBase + (-mouseAccumX) * cfg.drainFactor) * dt;
    mouseAccumX = Math.min(0, mouseAccumX + drain);
  } else {
    keyUp('mouse:turnRight');
    keyUp('mouse:turnLeft');
    if (sLeft) document.querySelectorAll(`[data-scan="${sLeft}"]`).forEach(b => b.classList.remove('pressed'));
    if (sRight) document.querySelectorAll(`[data-scan="${sRight}"]`).forEach(b => b.classList.remove('pressed'));
    mouseAccumX = 0;
  }

  // Vertical Pitch / Aim (skipped automatically for horizontal-only FPS like Red Faction)
  if (sUp && mouseAccumY < -THRESHOLD) {
    keyDown(sUp, 'mouse:lookUp');
    keyUp('mouse:lookDown', true);
    document.querySelectorAll(`[data-scan="${sUp}"]`).forEach(b => b.classList.add('pressed'));
    if (sDown) document.querySelectorAll(`[data-scan="${sDown}"]`).forEach(b => b.classList.remove('pressed'));
    const drain = (cfg.drainBase + (-mouseAccumY) * cfg.drainFactor) * dt;
    mouseAccumY = Math.min(0, mouseAccumY + drain);
  } else if (sDown && mouseAccumY > THRESHOLD) {
    keyDown(sDown, 'mouse:lookDown');
    keyUp('mouse:lookUp', true);
    document.querySelectorAll(`[data-scan="${sDown}"]`).forEach(b => b.classList.add('pressed'));
    if (sUp) document.querySelectorAll(`[data-scan="${sUp}"]`).forEach(b => b.classList.remove('pressed'));
    const drain = (cfg.drainBase + mouseAccumY * cfg.drainFactor) * dt;
    mouseAccumY = Math.max(0, mouseAccumY - drain);
  } else {
    keyUp('mouse:lookUp');
    keyUp('mouse:lookDown');
    if (sUp) document.querySelectorAll(`[data-scan="${sUp}"]`).forEach(b => b.classList.remove('pressed'));
    if (sDown) document.querySelectorAll(`[data-scan="${sDown}"]`).forEach(b => b.classList.remove('pressed'));
    mouseAccumY = 0;
  }

  mouseAnimFrame = requestAnimationFrame(processMouseLook);
}

window.addEventListener('mousemove', e => {
  if (!isMouseLocked() || !running || paused) return;

  const dx = e.movementX || e.mozMovementX || e.webkitMovementX || 0;
  const dy = e.movementY || e.mozMovementY || e.webkitMovementY || 0;

  const cfg = LOOK_SPEED_PRESETS[currentLookSpeed] || LOOK_SPEED_PRESETS['2x'];
  const clampedX = Math.max(-250, Math.min(250, dx));
  const clampedY = Math.max(-200, Math.min(200, dy));

  mouseAccumX += clampedX * cfg.sens;
  mouseAccumY += clampedY * cfg.sens;
  mouseAccumX = Math.max(-cfg.maxCap, Math.min(cfg.maxCap, mouseAccumX));
  mouseAccumY = Math.max(-cfg.maxCap * 0.75, Math.min(cfg.maxCap * 0.75, mouseAccumY));
}, { passive: true });

window.addEventListener('mousedown', e => {
  if (!isMouseLocked() || !running || paused) return;
  unlockAudio();
  const prof = getGameProfile(currentGame);
  const pScan = prof.primary ? prof.primary[0] : 53;
  const sScan = prof.secondary ? prof.secondary[0] : 51;
  const tScan = prof.tertiary ? prof.tertiary[0] : 55;
  if (e.button === 0) {
    e.preventDefault();
    keyDown(pScan, 'mouse:attack');
    document.querySelectorAll(`[data-scan="${pScan}"]`).forEach(b => b.classList.add('pressed'));
  } else if (e.button === 2) {
    e.preventDefault();
    keyDown(tScan, 'mouse:spell');
    document.querySelectorAll(`[data-scan="${tScan}"]`).forEach(b => b.classList.add('pressed'));
  } else if (e.button === 1) {
    e.preventDefault();
    keyDown(sScan, 'mouse:interact');
    document.querySelectorAll(`[data-scan="${sScan}"]`).forEach(b => b.classList.add('pressed'));
  }
});

window.addEventListener('mouseup', e => {
  if (!isMouseLocked()) return;
  const prof = getGameProfile(currentGame);
  const pScan = prof.primary ? prof.primary[0] : 53;
  const sScan = prof.secondary ? prof.secondary[0] : 51;
  const tScan = prof.tertiary ? prof.tertiary[0] : 55;
  if (e.button === 0) {
    keyUp('mouse:attack');
    document.querySelectorAll(`[data-scan="${pScan}"]`).forEach(b => b.classList.remove('pressed'));
  } else if (e.button === 2) {
    keyUp('mouse:spell');
    document.querySelectorAll(`[data-scan="${tScan}"]`).forEach(b => b.classList.remove('pressed'));
  } else if (e.button === 1) {
    keyUp('mouse:interact');
    document.querySelectorAll(`[data-scan="${sScan}"]`).forEach(b => b.classList.remove('pressed'));
  }
});

window.addEventListener('contextmenu', e => {
  if (isMouseLocked()) e.preventDefault();
});

if ($('mouselook')) {
  $('mouselook').onclick = () => {
    if (isMouseLocked()) exitMouseLock();
    else requestMouseLock();
  };
}

function vibrateTap(ms = 8) {
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch {}
}

if ($('canvas')) {
  $('canvas').addEventListener('click', e => {
    if (!running || paused) return;
    if (e.pointerType === 'touch') return;
    if (currentGame?.hasMouseLook && !isMouseLocked()) {
      requestMouseLock();
    }
  });
}

// Touch-Drag 3D Aim / Camera Look on Canvas for Mobile FPS & 3D Stealth Games
(function initCanvasTouchControls() {
  const canvas = $('canvas');
  if (!canvas) return;
  let touchId = null;
  let lastX = 0, lastY = 0, totalMove = 0, touchDownAt = 0;
  let accumX = 0, accumY = 0, animId = null, lastStep = performance.now();

  function getTouchLookScans() {
    return getActiveLookScans();
  }

  function releaseTouchLook() {
    for (const dir of ['left', 'right', 'up', 'down']) keyUp('touchlook:' + dir, true);
    accumX = 0;
    accumY = 0;
    if (animId) {
      cancelAnimationFrame(animId);
      animId = null;
    }
  }

  function stepTouchLook() {
    const scans = getTouchLookScans();
    if (!scans || !running || paused) {
      releaseTouchLook();
      return;
    }
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - lastStep) / 1000));
    lastStep = now;
    const cfg = LOOK_SPEED_PRESETS[currentLookSpeed] || LOOK_SPEED_PRESETS['2x'];

    if (scans.right && accumX > THRESHOLD) {
      keyDown(scans.right, 'touchlook:right');
      keyUp('touchlook:left', true);
      accumX = Math.max(0, accumX - (cfg.drainBase + accumX * cfg.drainFactor) * dt);
    } else if (scans.left && accumX < -THRESHOLD) {
      keyDown(scans.left, 'touchlook:left');
      keyUp('touchlook:right', true);
      accumX = Math.min(0, accumX + (cfg.drainBase + (-accumX) * cfg.drainFactor) * dt);
    } else {
      keyUp('touchlook:right');
      keyUp('touchlook:left');
      accumX = 0;
    }

    if (scans.up && accumY < -THRESHOLD) {
      keyDown(scans.up, 'touchlook:up');
      keyUp('touchlook:down', true);
      accumY = Math.min(0, accumY + (cfg.drainBase + (-accumY) * cfg.drainFactor) * dt);
    } else if (scans.down && accumY > THRESHOLD) {
      keyDown(scans.down, 'touchlook:down');
      keyUp('touchlook:up', true);
      accumY = Math.max(0, accumY - (cfg.drainBase + accumY * cfg.drainFactor) * dt);
    } else {
      keyUp('touchlook:up');
      keyUp('touchlook:down');
      accumY = 0;
    }

    if (touchId !== null || Math.abs(accumX) > THRESHOLD || Math.abs(accumY) > THRESHOLD) {
      animId = requestAnimationFrame(stepTouchLook);
    } else {
      animId = null;
    }
  }

  canvas.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'touch' || !running || paused) return;
    unlockAudio();
    if ($('touchlook-hint')) $('touchlook-hint').hidden = true;
    if (currentGame?.id === 'virtuacop') {
      e.preventDefault();
      vibrateTap(10);
      keyDown(53, 'canvas:vcop:' + e.pointerId);
      setTimeout(() => keyUp('canvas:vcop:' + e.pointerId), 100);
      return;
    }
    const scans = getTouchLookScans();
    if (!scans || touchId !== null) return;
    e.preventDefault();
    touchId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    totalMove = 0;
    touchDownAt = performance.now();
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    lastStep = performance.now();
    if (!animId) animId = requestAnimationFrame(stepTouchLook);
  });

  canvas.addEventListener('pointermove', e => {
    if (e.pointerId !== touchId || !running || paused) return;
    e.preventDefault();
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    totalMove += Math.hypot(dx, dy);
    const cfg = LOOK_SPEED_PRESETS[currentLookSpeed] || LOOK_SPEED_PRESETS['2x'];
    accumX = Math.max(-cfg.maxCap, Math.min(cfg.maxCap, accumX + dx * cfg.sens * 1.45));
    accumY = Math.max(-cfg.maxCap * 0.75, Math.min(cfg.maxCap * 0.75, accumY + dy * cfg.sens * 1.35));
    if (!animId) {
      lastStep = performance.now();
      animId = requestAnimationFrame(stepTouchLook);
    }
  });

  const endTouch = e => {
    if (e.pointerId !== touchId) return;
    const quickTap = totalMove < 10 && (performance.now() - touchDownAt) < 220;
    touchId = null;
    if (quickTap && currentGame?.hasMouseLook) {
      const prof = getGameProfile(currentGame);
      const pScan = prof.primary ? prof.primary[0] : 53;
      vibrateTap(8);
      keyDown(pScan, 'canvas:tapfire');
      setTimeout(() => keyUp('canvas:tapfire'), 100);
    }
  };
  canvas.addEventListener('pointerup', endTouch);
  canvas.addEventListener('pointercancel', endTouch);
  canvas.addEventListener('lostpointercapture', endTouch);
})();

function bindPointerButtons(container = document) {
  container.querySelectorAll('[data-scan]').forEach(button => {
    if (button.closest('.dpad')) {
      button.disabled = !running;
      return;
    }
    if (button.dataset.bound) return;
    button.dataset.bound = 'true';
    button.disabled = !running;
    const scan = Number(button.dataset.scan);
    if (!scan) return;

    const activePointers = new Set();
    const press = (pointerId, pointerType) => {
      unlockAudio();
      if (pointerType === 'touch') vibrateTap(8);
      activePointers.add(pointerId);
      keyDown(scan, 'btn:' + scan + ':' + pointerId);
      button.classList.add('pressed');
    };
    const release = (pointerId) => {
      activePointers.delete(pointerId);
      keyUp('btn:' + scan + ':' + pointerId);
      if (activePointers.size === 0) button.classList.remove('pressed');
    };

    button.addEventListener('pointerdown', e => {
      e.preventDefault();
      try { button.setPointerCapture(e.pointerId); } catch {}
      press(e.pointerId, e.pointerType);
    });
    button.addEventListener('pointerup', e => { e.preventDefault(); unlockAudio(); release(e.pointerId); });
    button.addEventListener('pointercancel', e => { e.preventDefault(); release(e.pointerId); });
    button.addEventListener('lostpointercapture', e => release(e.pointerId));
    button.addEventListener('pointerleave', e => {
      if (!button.hasPointerCapture || !button.hasPointerCapture(e.pointerId)) release(e.pointerId);
    });
    button.addEventListener('contextmenu', e => e.preventDefault());
  });
}

// Ergonomic 8-Way Multi-Touch Slide D-Pad (supports smooth thumb sliding & diagonals)
function bindSlideDpads(container = document) {
  container.querySelectorAll('.dpad').forEach(dpad => {
    if (dpad.dataset.slideBound) return;
    dpad.dataset.slideBound = 'true';

    const btns = [...dpad.querySelectorAll('button[data-scan]')];
    btns.forEach(b => { b.disabled = !running; });
    if (btns.length < 5) return;
    const [upBtn, leftBtn, okBtn, rightBtn, downBtn] = btns;
    const dirMap = {
      up: { scan: Number(upBtn.dataset.scan), btn: upBtn },
      left: { scan: Number(leftBtn.dataset.scan), btn: leftBtn },
      ok: { scan: Number(okBtn.dataset.scan), btn: okBtn },
      right: { scan: Number(rightBtn.dataset.scan), btn: rightBtn },
      down: { scan: Number(downBtn.dataset.scan), btn: downBtn }
    };

    let activePid = null;
    let activeDirs = new Set();

    function applyDirs(nextDirs, isTouch) {
      for (const d of activeDirs) {
        if (!nextDirs.has(d)) {
          keyUp('dpad:' + d);
          dirMap[d].btn.classList.remove('pressed');
        }
      }
      for (const d of nextDirs) {
        if (!activeDirs.has(d)) {
          if (isTouch) vibrateTap(6);
          keyDown(dirMap[d].scan, 'dpad:' + d);
          dirMap[d].btn.classList.add('pressed');
        }
      }
      activeDirs = nextDirs;
    }

    function computeDirs(clientX, clientY, isInitialDown) {
      const rect = dpad.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (clientX - cx) / (rect.width / 2 || 1);
      const ny = (clientY - cy) / (rect.height / 2 || 1);
      const dist = Math.hypot(nx, ny);
      const next = new Set();

      if (dist < 0.28) {
        if (isInitialDown) next.add('ok');
        return next;
      }

      const cardinalOnly = currentGame && ['puyopop', 'puzzlebobble', 'snakes'].includes(currentGame.id);
      if (cardinalOnly) {
        if (Math.abs(nx) >= Math.abs(ny)) next.add(nx < 0 ? 'left' : 'right');
        else next.add(ny < 0 ? 'up' : 'down');
        return next;
      }

      const ux = nx / dist;
      const uy = ny / dist;
      // 8-way 45-degree sectors (sin(22.5°) = 0.3827)
      if (ux > 0.382) next.add('right');
      else if (ux < -0.382) next.add('left');
      if (uy > 0.382) next.add('down');
      else if (uy < -0.382) next.add('up');
      return next;
    }

    dpad.addEventListener('pointerdown', e => {
      if (activePid !== null) return;
      e.preventDefault();
      unlockAudio();
      activePid = e.pointerId;
      try { dpad.setPointerCapture(e.pointerId); } catch {}
      applyDirs(computeDirs(e.clientX, e.clientY, true), e.pointerType === 'touch');
    });

    dpad.addEventListener('pointermove', e => {
      if (e.pointerId !== activePid) return;
      e.preventDefault();
      // Preserve center OK press only if finger stays inside center button; otherwise slide smoothly into directions
      const next = computeDirs(e.clientX, e.clientY, activeDirs.has('ok'));
      applyDirs(next, e.pointerType === 'touch');
    });

    const clearPad = e => {
      if (e.pointerId !== activePid) return;
      unlockAudio();
      activePid = null;
      applyDirs(new Set(), false);
    };
    dpad.addEventListener('pointerup', clearPad);
    dpad.addEventListener('pointercancel', clearPad);
    dpad.addEventListener('lostpointercapture', clearPad);
    dpad.addEventListener('contextmenu', e => e.preventDefault());
  });
}

bindPointerButtons(document);
bindSlideDpads(document);

function toggleMute() {
  if (!running) return;
  muted = !muted;
  unlockAudio();
  call('wasm_set_volume', null, ['number'], [muted ? 0 : 100]);
  if ($('sound')) {
    $('sound').textContent = muted ? 'Unmute' : 'Mute';
    $('sound').setAttribute('aria-pressed', String(muted));
  }
  if ($('hud-sound-btn')) {
    $('hud-sound-btn').textContent = muted ? '🔇' : '🔊';
    $('hud-sound-btn').classList.toggle('active', muted);
  }
}

if ($('pause')) $('pause').onclick = () => setPaused(!paused);
if ($('hud-pause-btn')) $('hud-pause-btn').onclick = () => setPaused(!paused);
if ($('sound')) $('sound').onclick = toggleMute;
if ($('hud-sound-btn')) $('hud-sound-btn').onclick = toggleMute;

function setOverlayHud(enabled) {
  document.body.classList.toggle('overlay-hud', enabled);
  if (!enabled) document.body.classList.remove('mobile-fullscreen');
  if ($('overlay-toggle')) $('overlay-toggle').classList.toggle('active', enabled);
  if (!enabled && $('floating-numpad-popover')) $('floating-numpad-popover').hidden = true;
  window.scrollTo(0, 0);
  $('canvas')?.focus({preventScroll:true});
}

if ($('overlay-toggle')) {
  $('overlay-toggle').onclick = () => {
    setOverlayHud(!document.body.classList.contains('overlay-hud'));
  };
}

if ($('hud-exit-overlay-btn')) {
  $('hud-exit-overlay-btn').onclick = async () => {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      try {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      } catch {}
    }
    setOverlayHud(false);
  };
}

function toggleFloatingKeypad() {
  const pop = $('floating-numpad-popover');
  if (!pop) return;
  pop.hidden = !pop.hidden;
}

if ($('bezel-keypad-btn')) $('bezel-keypad-btn').onclick = toggleFloatingKeypad;
if ($('hud-keypad-btn')) $('hud-keypad-btn').onclick = toggleFloatingKeypad;
if ($('floating-numpad-close')) $('floating-numpad-close').onclick = () => {
  if ($('floating-numpad-popover')) $('floating-numpad-popover').hidden = true;
};

if ($('fullscreen')) {
  $('fullscreen').onclick = async () => {
    const card = $('player-card') || $('stage');
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
        setOverlayHud(false);
      } else if (card && (card.requestFullscreen || card.webkitRequestFullscreen)) {
        if (card.requestFullscreen) await card.requestFullscreen();
        else if (card.webkitRequestFullscreen) await card.webkitRequestFullscreen();
      } else {
        setOverlayHud(!document.body.classList.contains('overlay-hud'));
      }
      $('canvas')?.focus({preventScroll:true});
    } catch {
      setOverlayHud(!document.body.classList.contains('overlay-hud'));
    }
  };
}

if ($('export')) {
  $('export').onclick = () => {
    releaseKeys();
    exportSaves();
    void persist();
    if ($('message')) $('message').textContent = 'Save backup exported to your downloads.';
  };
}

// Window focus, sleep/wake, and visibility management
window.addEventListener('blur', releaseKeys);
window.addEventListener('focus', () => {
  unlockAudio();
  releaseKeys();
  if (running && paused) setPaused(false);
});
window.addEventListener('pageshow', () => {
  unlockAudio();
  releaseKeys();
  if (running && paused) setPaused(false);
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    releaseKeys();
    void persist();
  } else {
    unlockAudio();
    releaseKeys();
    if (running && paused) setPaused(false);
    $('canvas')?.focus({preventScroll:true});
  }
});
window.addEventListener('pagehide', () => { releaseKeys(); void persist(); });

let lastHeartbeat = performance.now();
setInterval(() => {
  const now = performance.now();
  const delta = now - lastHeartbeat;
  lastHeartbeat = now;
  if (delta > 3500) {
    log('System wake detected (sleep gap: ' + Math.round(delta / 1000) + 's)');
    unlockAudio();
    releaseKeys();
    if (running) setPaused(false);
  }
}, 1000);

if ($('diagnose')) {
  $('diagnose').onclick = () => { if (mod) call('wasm_debug_dump'); };
}

window.addEventListener('DOMContentLoaded', initDisplayOptions);
