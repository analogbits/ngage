'use strict';
const $ = id => document.getElementById(id);
const SAVE_ROOT = '/eka2l1/drives/c';
const acceleration = 0;
let mod, running = false, paused = false, muted = false, syncing, imported;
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
      "move": "WASD (Move / Strafe)",
      "look": "Mouse Look (Aim / Turn)",
      "shoot": "Left Click / Key 5 (Fire Weapon)",
      "reload": "R / Key 7 (Reload)",
      "interact": "E / Key 3 (Action / Use)",
      "weapon": "1 / 2 (Next / Prev Weapon)",
      "crouch": "C / Key 0 (Crouch / Jump)"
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
      "move": "WASD (Move & Strafe)",
      "look": "Mouse Look (Aim)",
      "shoot": "Left Click / Key 5 (Primary Fire)",
      "altfire": "Right Click / Key 7 (Alt Fire)",
      "jump": "Space / Key 0 (Jump)",
      "interact": "E / Key 3 (Use / Open Door)"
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
      "move": "WASD (Move & Strafe)",
      "look": "Mouse Look (Aim)",
      "shoot": "Left Click / Key 5 (Fire)",
      "reload": "R / Key 7 (Reload)",
      "interact": "E / Key 3 (Use)",
      "grenade": "G / Key 1 (Throw Grenade)"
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
    "hasMouseLook": false,
    "uid": 270521328,
    "appDir": "System/Apps/6RAT",
    "controls": {
      "type": "fps",
      "move": "WASD / Arrow Keys (Move & Turn)",
      "shoot": "Key 5 / Space (Fire Weapon)",
      "aim": "Key 7 / Shift (Sniper Zoom)",
      "squad": "Key 1 / Key 3 (Squad Commands)"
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
    script.src = 'eka2l1.js?v=26';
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
  const mouselookBadge = $('mouselook-badge');
  const crosshair = $('mouse-crosshair');
  if (mouselookBtn) {
    mouselookBtn.hidden = !game.hasMouseLook;
    mouselookBtn.disabled = !game.hasMouseLook;
  }
  if (!game.hasMouseLook) {
    if (mouselookBadge) mouselookBadge.hidden = true;
    if (crosshair) crosshair.hidden = true;
  }

  // Contextual guide cards
  const cType = game.controls?.type || 'fps';
  if ($('cheat-menu-card')) $('cheat-menu-card').hidden = (game.id !== 'shadowkey');
  if ($('pinball-guide-card')) $('pinball-guide-card').hidden = (cType !== 'pinball');
  if ($('racing-guide-card')) $('racing-guide-card').hidden = (cType !== 'racing');
  if ($('stealth-guide-card')) $('stealth-guide-card').hidden = (cType !== 'stealth');
  if ($('fighter-guide-card')) $('fighter-guide-card').hidden = (cType !== 'fighter');
  if ($('sports-guide-card')) $('sports-guide-card').hidden = (cType !== 'sports');
  if ($('tactics-guide-card')) $('tactics-guide-card').hidden = (cType !== 'tactics' && cType !== 'board');
  if ($('mouselook-guide-card')) $('mouselook-guide-card').hidden = !game.hasMouseLook;

  updateControlsTable(game);
  updateQuickBar(game);
  updateControlsDeck(game);
}

function updateControlsTable(game) {
  const tbody = $('key-table-body');
  if (!tbody) return;
  tbody.innerHTML = '';

  const rows = [];
  if (game.hasMouseLook) {
    rows.push(['3D Mouse Look', '<kbd>Mouse Move</kbd> <span style="font-size:10px;color:var(--gold);">(360° Aim & Turn · Esc to free)</span>']);
  }

  const cType = game.controls?.type || 'fps';
  if (cType === 'pinball') {
    rows.push(['Left Flipper', '<kbd>A</kbd> or <kbd>←</kbd> or <kbd>Left Shift</kbd> <span style="font-size:10px;color:var(--gold);">(Key 4)</span>']);
    rows.push(['Right Flipper', '<kbd>D</kbd> or <kbd>→</kbd> or <kbd>Right Shift</kbd> <span style="font-size:10px;color:var(--gold);">(Key 6)</span>']);
    rows.push(['Plunger / Launch', '<kbd>space</kbd> or <kbd>↓</kbd> or <kbd>S</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>']);
    rows.push(['Nudge Table', '<kbd>W</kbd> or <kbd>↑</kbd> <span style="font-size:10px;color:#8c97ad;">(Key 2)</span>']);
    rows.push(['Start / Confirm', '<kbd>return ↵</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5 / OK)</span>']);
    rows.push(['Menu / Pause', '<kbd>esc</kbd> or <kbd>Q</kbd> <span style="font-size:10px;color:#8c97ad;">(Left Softkey)</span>']);
  } else if (cType === 'racing') {
    rows.push(['Accelerate / Gas', '<kbd>W</kbd> or <kbd>↑</kbd> or <kbd>Key 5</kbd>']);
    rows.push(['Brake / Reverse', '<kbd>S</kbd> or <kbd>↓</kbd> or <kbd>Key 7</kbd>']);
    rows.push(['Steer Left / Right', '<kbd>A</kbd> <kbd>D</kbd> or <kbd>←</kbd> <kbd>→</kbd>']);
    rows.push(['Nitro Boost', '<kbd>space</kbd> or <kbd>Key 0</kbd>']);
    rows.push(['Handbrake / Drift', '<kbd>shift</kbd> or <kbd>Key 4</kbd>']);
    rows.push(['Change Camera', '<kbd>C</kbd> or <kbd>Key 1</kbd>']);
    rows.push(['Pause / Menu', '<kbd>esc</kbd> or <kbd>return ↵</kbd>']);
  } else if (cType === 'stealth') {
    rows.push(['Sneak & Move', '<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> or <kbd>Arrow Keys</kbd>']);
    rows.push(['Fire / Sticky Shocker', '<kbd>space</kbd> or <kbd>Key 5</kbd>']);
    rows.push(['Interact / Hack / Open', '<kbd>E</kbd> or <kbd>return ↵</kbd> <span style="font-size:10px;color:#68d391;">(Key 3)</span>']);
    rows.push(['Jump / Wall Climb', '<kbd>F</kbd> or <kbd>Key 7</kbd>']);
    rows.push(['Crouch / Stealth Mode', '<kbd>C</kbd> or <kbd>Key 0</kbd>']);
    rows.push(['Night Vision / Thermal', '<kbd>1</kbd> / <kbd>2</kbd> (Key 1 / Key 2)']);
    rows.push(['Weapons & Gadgets', '<kbd>tab ⇥</kbd> or <kbd>Key 9</kbd>']);
    rows.push(['Pause / Menu', '<kbd>esc</kbd> or <kbd>Q</kbd>']);
  } else if (cType === 'tank3d') {
    rows.push(['Walk / Drive', '<kbd>W</kbd> <kbd>S</kbd> or <kbd>↑</kbd> <kbd>↓</kbd>']);
    rows.push(['Rotate Left / Right', '<kbd>A</kbd> <kbd>D</kbd> or <kbd>←</kbd> <kbd>→</kbd>']);
    rows.push(['Action / Shoot', '<kbd>space</kbd> or <kbd>Key 5</kbd>']);
    rows.push(['Jump / Climb', '<kbd>E</kbd> or <kbd>Key 7</kbd>']);
    rows.push(['Draw / Holster Weapons', '<kbd>Q</kbd> or <kbd>Key 1</kbd>']);
    rows.push(['Roll / 180° Turn', '<kbd>C</kbd> or <kbd>Key 0</kbd>']);
  } else if (cType === 'fighter') {
    rows.push(['Movement & Jump', '<kbd>Arrow Keys</kbd> or <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>']);
    rows.push(['Light Punch (LP)', '<kbd>J</kbd> or <kbd>Key 4</kbd>']);
    rows.push(['Heavy Punch (HP)', '<kbd>K</kbd> or <kbd>Key 5</kbd>']);
    rows.push(['Light Kick (LK)', '<kbd>U</kbd> or <kbd>Key 7</kbd>']);
    rows.push(['Heavy Kick (HK)', '<kbd>I</kbd> or <kbd>Key 8</kbd>']);
    rows.push(['Guard / Evade / Special', '<kbd>space</kbd> or <kbd>Key 0</kbd>']);
  } else if (cType === 'sports') {
    rows.push(['Steer / Skate / Move', '<kbd>Arrow Keys</kbd> or <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>']);
    rows.push(['Ollie / Jump / Kick', '<kbd>space</kbd> or <kbd>Key 5</kbd>']);
    rows.push(['Flip Trick / Pass / Lob', '<kbd>J</kbd> or <kbd>Key 7</kbd>']);
    rows.push(['Grab Trick / Slide / Shoot', '<kbd>L</kbd> or <kbd>Key 9</kbd>']);
    rows.push(['Grind / Sprint / Special', '<kbd>K</kbd> or <kbd>Key 1</kbd>']);
  } else if (cType === 'tactics' || cType === 'board') {
    rows.push(['Move Cursor / Target', '<kbd>Arrow Keys</kbd> or <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>']);
    rows.push(['Select / Confirm / Attack', '<kbd>return ↵</kbd> or <kbd>space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>']);
    rows.push(['Cancel / Action Menu', '<kbd>esc</kbd> or <kbd>Q</kbd> <span style="font-size:10px;color:#caaeff;">(Key 7)</span>']);
    rows.push(['Next Unit / Character', '<kbd>tab ⇥</kbd> or <kbd>Key 1</kbd>']);
    rows.push(['Strategic Map / Overview', '<kbd>M</kbd> or <kbd>Key 9</kbd>']);
  } else if (cType === 'arcade' || cType === 'puzzle' || cType === 'tilt') {
    rows.push(['Move / Steer / Tilt', '<kbd>Arrow Keys</kbd> or <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>']);
    rows.push(['Jump / Action / Drop', '<kbd>space</kbd> or <kbd>Z</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>']);
    rows.push(['Spin Dash / Rotate / Special', '<kbd>return ↵</kbd> or <kbd>X</kbd> <span style="font-size:10px;color:#caaeff;">(Key 7)</span>']);
    rows.push(['Detonate / Item', '<kbd>E</kbd> or <kbd>C</kbd> <span style="font-size:10px;color:#68d391;">(Key 3)</span>']);
  } else {
    rows.push(['Attack / Primary Fire', '<kbd>Left Click</kbd> or <kbd>space</kbd> <span style="font-size:10px;color:var(--gold);">(Key 5)</span>']);
    rows.push(['Interact / Use / Open', '<kbd>E</kbd> or <kbd>return ↵</kbd> <span style="font-size:10px;color:#68d391;">(Key 3)</span>']);
    rows.push(['Magic / Alt Fire / Reload', '<kbd>Right Click</kbd> or <kbd>F</kbd> <span style="font-size:10px;color:#caaeff;">(Key 7)</span>']);
    rows.push(['Walk Forward / Back', '<kbd>W</kbd> <kbd>S</kbd> or <kbd>↑</kbd> <kbd>↓</kbd>']);
    rows.push(['Strafe Left / Right', '<kbd>A</kbd> <kbd>D</kbd> <span style="font-size:10px;color:#8c97ad;">(4 / 6)</span>']);
    rows.push(['Turn Left / Right', '<kbd>←</kbd> <kbd>→</kbd> or <kbd>J</kbd> / <kbd>L</kbd>']);
    rows.push(['Jump / Crouch', '<kbd>Z</kbd> (1) · <kbd>C</kbd> (9)']);
  }

  rows.push(['N-Gage Keypad (0–9, *, #)', '<kbd>0</kbd>–<kbd>9</kbd>, <kbd>*</kbd>, <kbd>#</kbd> or click vintage drawer below']);

  for (const [action, keys] of rows) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${action}</td><td>${keys}</td>`;
    tbody.appendChild(tr);
  }
}

function updateQuickBar(game) {
  const quickBar = $('quick-bar');
  if (!quickBar) return;

  const cType = game.controls?.type || 'fps';
  if (cType === 'pinball') {
    quickBar.innerHTML = `
      <button data-scan="14" class="quick-btn" title="Left Flipper (A / ←)">◀ L-Flipper</button>
      <button data-scan="15" class="quick-btn" title="Right Flipper (D / →)">▶ R-Flipper</button>
      <button data-scan="17" class="quick-btn" title="Plunger Launch (Space / ↓)">🚀 Plunger</button>
      <button data-scan="16" class="quick-btn" title="Nudge Table (W / ↑)">⚡ Nudge</button>
      <button data-scan="164" class="quick-btn" title="Pause Menu (Esc)">📜 Menu</button>
    `;
  } else if (cType === 'racing') {
    quickBar.innerHTML = `
      <button data-scan="16" class="quick-btn" title="Gas (W / ↑ / 5)">🏁 Gas</button>
      <button data-scan="17" class="quick-btn" title="Brake (S / ↓ / 7)">🛑 Brake</button>
      <button data-scan="48" class="quick-btn" title="Boost / Weapon (Space / 0)">💨 Boost</button>
      <button data-scan="49" class="quick-btn" title="Drift / Hop (Shift / 1)">🔄 Drift</button>
      <button data-scan="164" class="quick-btn" title="Menu (Esc)">📜 Menu</button>
    `;
  } else if (cType === 'sports') {
    quickBar.innerHTML = `
      <button data-scan="53" class="quick-btn" title="Ollie / Jump (Space / 5)">🛹 Ollie</button>
      <button data-scan="55" class="quick-btn" title="Flip Trick (J / 7)">🔄 Flip</button>
      <button data-scan="57" class="quick-btn" title="Grab Trick (L / 9)">✋ Grab</button>
      <button data-scan="49" class="quick-btn" title="Grind (K / 1)">🛹 Grind</button>
      <button data-scan="164" class="quick-btn" title="Menu (Esc)">📜 Menu</button>
    `;
  } else if (cType === 'arcade' || cType === 'puzzle') {
    quickBar.innerHTML = `
      <button data-scan="14" class="quick-btn" title="Move Left (← / A)">◀ Left</button>
      <button data-scan="15" class="quick-btn" title="Move Right (→ / D)">▶ Right</button>
      <button data-scan="53" class="quick-btn" title="Jump / Action (Space / 5)">🦘 Action</button>
      <button data-scan="55" class="quick-btn" title="Special / Spin Dash (Enter / 7)">⚡ Special</button>
      <button data-scan="164" class="quick-btn" title="Pause (Esc)">⏸️ Pause</button>
    `;
  } else {
    quickBar.innerHTML = `
      <button data-scan="164" class="quick-btn" title="System Menu (Esc / Q / F1)">📜 Menu</button>
      <button data-scan="127" class="quick-btn" title="Inventory & Stats (Tab / #)">🎒 Inv</button>
      <button data-scan="57" class="quick-btn" title="Map & Journal (M / 9)">🗺️ Map</button>
      <button data-scan="48" class="quick-btn" title="Swap Weapon / Spell (R / 0)">⚔️ Swap</button>
      <button data-scan="133" class="quick-btn" title="Potion / Consumable (T / *)">🧪 Potion</button>
    `;
  }

  bindPointerButtons(quickBar);
}

function updateControlsDeck(game) {
  const deck = $('deck-content');
  if (!deck) return;

  const cType = game.controls?.type || 'fps';
  if (cType === 'pinball') {
    deck.innerHTML = `
      <div class="flipper-deck">
        <button data-scan="52" class="flipper-btn flipper-left" title="Left Flipper (A / Left Shift / ←)">
          <span>◀ LEFT FLIPPER</span>
          <span class="flipper-sub">Key 4 · Shift · A · ◀</span>
        </button>
        <div class="flipper-center">
          <button data-scan="53" class="plunger-btn" title="Launch Ball / Plunger (Space / Enter / ↓)">
            🚀 LAUNCH BALL
          </button>
          <button data-scan="50" class="nudge-btn" title="Table Nudge (W / ↑)">
            ⬆ NUDGE TILT
          </button>
        </div>
        <button data-scan="54" class="flipper-btn flipper-right" title="Right Flipper (D / Right Shift / →)">
          <span>RIGHT FLIPPER ▶</span>
          <span class="flipper-sub">Key 6 · Shift · D · ▶</span>
        </button>
      </div>
    `;
  } else if (cType === 'racing') {
    deck.innerHTML = `
      <div class="racing-deck">
        <div class="deck-wing deck-left">
          <div class="dpad" aria-label="Steering D-Pad">
            <span></span>
            <button data-scan="16" aria-label="Throttle Up">▲</button>
            <span></span>
            <button data-scan="14" aria-label="Steer Left">◀</button>
            <button data-scan="167" class="dpad-ok" aria-label="Horn / Confirm">OK</button>
            <button data-scan="15" aria-label="Steer Right">▶</button>
            <span></span>
            <button data-scan="17" aria-label="Reverse">▼</button>
            <span></span>
          </div>
        </div>
        <div class="racing-pedals">
          <button data-scan="48" class="pedal-btn nitro-btn" title="Nitro Boost (Space / 0)">
            ⚡ NITRO
            <span style="font-size:9px;opacity:0.8;">Key 0 / Space</span>
          </button>
          <button data-scan="17" class="pedal-btn pedal-brake" title="Brake / Reverse (S / ↓ / 7)">
            🛑 BRAKE
            <span style="font-size:9px;opacity:0.8;">Key 7 / S</span>
          </button>
          <button data-scan="16" class="pedal-btn pedal-gas" title="Gas / Accelerate (W / ↑ / 5)">
            🏁 GAS
            <span style="font-size:9px;opacity:0.8;">Key 5 / W</span>
          </button>
        </div>
      </div>
    `;
  } else if (cType === 'sports') {
    deck.innerHTML = `
      <div class="controls-deck-inner" style="display:flex;justify-content:space-between;width:100%;align-items:center;">
        <div class="deck-wing deck-left">
          <div class="dpad" aria-label="Directional pad">
            <span></span>
            <button data-scan="16" aria-label="Up">▲</button>
            <span></span>
            <button data-scan="14" aria-label="Left">◀</button>
            <button data-scan="167" class="dpad-ok" aria-label="OK">OK</button>
            <button data-scan="15" aria-label="Right">▶</button>
            <span></span>
            <button data-scan="17" aria-label="Down">▼</button>
            <span></span>
          </div>
        </div>
        <div class="action-grid" style="display:flex;flex-direction:column;gap:8px;">
          <div class="action-row primary-actions">
            <button data-scan="53" class="big-action-btn btn-attack" title="Ollie / Jump / Action (Space / 5)">
              🛹 Ollie
            </button>
            <button data-scan="55" class="big-action-btn btn-interact" title="Flip Trick (J / 7)">
              🔄 Flip
            </button>
          </div>
          <div class="action-row primary-actions">
            <button data-scan="49" class="big-action-btn btn-magic" title="Grind Trick (K / 1)">
              ⚡ Grind
            </button>
            <button data-scan="57" class="big-action-btn" style="background:#2c3e50;color:#fff;" title="Grab Trick (L / 9)">
              ✋ Grab
            </button>
          </div>
        </div>
      </div>
    `;
  } else if (cType === 'arcade' || cType === 'puzzle') {
    deck.innerHTML = `
      <div class="controls-deck-inner" style="display:flex;justify-content:space-between;width:100%;align-items:center;">
        <div class="deck-wing deck-left">
          <div class="dpad" aria-label="Directional pad">
            <span></span>
            <button data-scan="16" aria-label="Up">▲</button>
            <span></span>
            <button data-scan="14" aria-label="Left">◀</button>
            <button data-scan="167" class="dpad-ok" aria-label="OK">OK</button>
            <button data-scan="15" aria-label="Right">▶</button>
            <span></span>
            <button data-scan="17" aria-label="Down">▼</button>
            <span></span>
          </div>
        </div>
        <div class="action-grid" style="display:flex;gap:12px;align-items:center;">
          <button data-scan="53" class="big-action-btn btn-attack" style="min-width:76px;min-height:76px;border-radius:50%;" title="Jump / Action / Drop (Space / 5)">
            🔘 Action
          </button>
          <button data-scan="55" class="big-action-btn btn-magic" style="min-width:76px;min-height:76px;border-radius:50%;" title="Rotate / Special (Enter / 7)">
            🔄 Rotate
          </button>
        </div>
      </div>
    `;
  } else {
    // Default 3D FPS / RPG Deck (Shadowkey, Ashen, Red Faction, Tomb Raider, etc.)
    deck.innerHTML = `
      <div class="controls-deck-inner" style="display:flex;justify-content:space-between;width:100%;align-items:flex-start;">
        <div class="deck-wing deck-left">
          <div class="dpad" aria-label="Directional pad">
            <span></span>
            <button data-scan="16" aria-label="Walk Forward / Up">▲</button>
            <span></span>
            <button data-scan="14" aria-label="Turn Left">◀</button>
            <button data-scan="167" class="dpad-ok" aria-label="Confirm / OK">OK</button>
            <button data-scan="15" aria-label="Turn Right">▶</button>
            <span></span>
            <button data-scan="17" aria-label="Walk Backward / Down">▼</button>
            <span></span>
          </div>
        </div>
        <div class="deck-wing deck-right">
          <div class="action-grid">
            <div class="action-row">
              <button data-scan="14" class="cam-btn" title="Turn Left (← / J / Mouse)">↺ Turn L</button>
              <button data-scan="15" class="cam-btn" title="Turn Right (→ / L / Mouse)">↻ Turn R</button>
            </div>
            <div class="action-row primary-actions">
              <button data-scan="53" class="big-action-btn btn-attack" title="Attack / Primary (Space / Left Click / 5)">
                ⚔️ Atk
              </button>
              <button data-scan="51" class="big-action-btn btn-interact" title="Interact / Use / Confirm (E / Enter / 3)">
                ✋ Use
              </button>
              <button data-scan="55" class="big-action-btn btn-magic" title="Spell / Alt Action (Right Click / F / 7)">
                ✨ Spell
              </button>
            </div>
            <div class="action-row">
              <button data-scan="50" class="cam-btn" title="Look Up (I / 2)">👁️ Look ▲</button>
              <button data-scan="56" class="cam-btn" title="Look Down (K / 8)">👁️ Look ▼</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  bindPointerButtons(deck);
}

function initLibrary() {
  const modal = $('library-modal');
  const backdrop = $('library-backdrop');
  const closeBtn = $('library-close');
  const openBtn = $('library-btn');
  const headerOpenBtn = $('header-library-btn');
  const searchInput = $('library-search');
  const genresContainer = $('library-genres');
  const grid = $('library-grid');
  const countEl = $('library-count');

  if (!modal || !grid) return;

  let activeGenre = 'all';
  let searchTerm = '';

  function openLibrary() {
    modal.hidden = false;
    document.body.classList.add('modal-open');
    if (searchInput) {
      searchInput.value = '';
      searchTerm = '';
      setTimeout(() => searchInput.focus(), 100);
    }
    renderGrid();
  }

  function closeLibrary() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
  }

  if (openBtn) openBtn.onclick = openLibrary;
  if (headerOpenBtn) headerOpenBtn.onclick = openLibrary;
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
  if (currentGame && currentGame.id === gameId) {
    const modal = $('library-modal');
    if (modal) modal.hidden = true;
    document.body.classList.remove('modal-open');
    return;
  }
  localStorage.setItem('ngage-selected-game', gameId);
  const url = new URL(window.location.href);
  url.searchParams.set('game', gameId);
  window.location.href = url.toString();
};

async function boot() {
  if (!crossOriginIsolated || typeof SharedArrayBuffer === 'undefined') {
    progress(10, 'Activating security context for emulator…');
    if ('serviceWorker' in navigator) {
      if (navigator.serviceWorker.controller) {
        window.location.reload();
        return;
      }
      try {
        await navigator.serviceWorker.ready;
        window.location.reload();
        return;
      } catch (e) {
        setTimeout(() => window.location.reload(), 1000);
        return;
      }
    }
    throw new Error('This browser could not enable the emulator. Open this page directly over HTTPS in a modern browser (Chrome, Edge, Safari, Firefox).');
  }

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
    locateFile: name => name,
    print: log,
    printErr: log,
    onAbort: why => fail(new Error(String(why)))
  });

  call('wasm_set_jit', null, ['number'], [acceleration]);
  fsCaseCache = new Map();
  mod.FS.mkdirTree(SAVE_ROOT);
  mod.FS.mount(mod.FS.filesystems.IDBFS, {}, SAVE_ROOT);
  
  progress(25, 'Restoring local saves…');
  await sync(true);

  // 1. Download & Extract N-Gage System ROM
  progress(35, 'Loading N-Gage System ROM…');
  const sysResp = await fetch('system.zip.gz?v=26');
  if (!sysResp.ok || !sysResp.body) throw new Error('The N-Gage system ROM download failed. Reload to retry.');
  extract(new Uint8Array(await new Response(sysResp.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), true);

  // 2. Download & Extract Selected Game Package
  progress(55, `Loading ${currentGame.title}…`);
  const gameResp = await fetch(currentGame.package + '?v=26');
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
  $('start').onclick = () => {
    unlockAudio();
    $('start').hidden = true;
    $('start').disabled = true;
    boot().catch(fail);
  };
}

function unlockAudio() {
  if (window.__ekAudio && window.__ekAudio.ctx && window.__ekAudio.ctx.state === 'suspended') {
    window.__ekAudio.ctx.resume().catch(() => {});
  }
}

['click', 'keydown', 'touchstart'].forEach(type => {
  window.addEventListener(type, () => unlockAudio(), { once: true, passive: true });
});

function setPaused(shouldPause) {
  if (!running || paused === shouldPause) return;
  paused = shouldPause;
  if (paused) {
    call('wasm_pause');
    releaseKeys();
    exitMouseLock();
    if ($('pause')) { $('pause').textContent = 'Resume'; $('pause').classList.add('active'); }
    if ($('status')) $('status').textContent = 'Paused';
    if ($('pause-overlay')) $('pause-overlay').hidden = false;
  } else {
    unlockAudio();
    call('wasm_resume');
    if ($('pause')) { $('pause').textContent = 'Pause'; $('pause').classList.remove('active'); }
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
  const cType = currentGame?.controls?.type || 'fps';

  // Numeric keypad keys (0-9, *, #) - universal across all games
  if (k >= '0' && k <= '9') return 48 + (k.charCodeAt(0) - 48);
  if (k === '*') return 133;
  if (k === '#') return 127;
  if (k === 'Escape' || k === 'F1') return 164; // Left softkey
  if (k === 'F2') return 165;                   // Right softkey

  if (cType === 'pinball') {
    if (k === 'a' || k === 'A' || k === 'ArrowLeft' || e.code === 'ShiftLeft' || k === 'z' || k === 'Z') return 52; // Key 4 (Left Flipper)
    if (k === 'd' || k === 'D' || k === 'ArrowRight' || e.code === 'ShiftRight' || k === '/' || k === 'x' || k === 'X') return 54; // Key 6 (Right Flipper)
    if (k === ' ' || k === 'ArrowDown' || k === 's' || k === 'S') return 53; // Key 5 (Launch Ball / Plunger)
    if (k === 'w' || k === 'W' || k === 'ArrowUp') return 50; // Key 2 (Nudge Table)
    if (k === 'Enter') return 167;
    if (k === 'q' || k === 'Q') return 164;
    return null;
  }

  if (cType === 'racing') {
    if (k === 'ArrowUp' || k === 'w' || k === 'W') return 16;
    if (k === 'ArrowDown' || k === 's' || k === 'S') return 17;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') return 14;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') return 15;
    if (k === ' ') return 48; // Nitro / Boost (Key 0)
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || k === 'Shift') return 52; // Handbrake (Key 4)
    if (k === 'c' || k === 'C') return 49; // Camera (Key 1)
    if (k === 'Enter') return 167;
    return null;
  }

  if (cType === 'stealth') {
    if (k === 'ArrowUp' || k === 'w' || k === 'W') return 16;
    if (k === 'ArrowDown' || k === 's' || k === 'S') return 17;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') return 14;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') return 15;
    if (k === ' ') return 53; // Fire / Attack (Key 5)
    if (k === 'e' || k === 'E' || k === 'Enter') return 51; // Use / Interact (Key 3)
    if (k === 'f' || k === 'F') return 55; // Jump / Climb (Key 7)
    if (k === 'c' || k === 'C') return 48; // Crouch / Sneak (Key 0)
    if (k === 'Tab') return 57; // Gadgets / Items (Key 9)
    if (k === 'q' || k === 'Q') return 164;
    return null;
  }

  if (cType === 'fighter') {
    if (k === 'ArrowUp' || k === 'w' || k === 'W') return 16;
    if (k === 'ArrowDown' || k === 's' || k === 'S') return 17;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') return 14;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') return 15;
    if (k === 'j' || k === 'J') return 52; // Light Punch (Key 4)
    if (k === 'k' || k === 'K') return 53; // Heavy Punch (Key 5)
    if (k === 'u' || k === 'U') return 55; // Kick (Key 7)
    if (k === 'i' || k === 'I') return 56; // Heavy Kick (Key 8)
    if (k === ' ' || e.code === 'ShiftLeft') return 48; // Guard / Evade (Key 0)
    if (k === 'Enter') return 167;
    return null;
  }

  if (cType === 'sports') {
    if (k === 'ArrowUp' || k === 'w' || k === 'W') return 16;
    if (k === 'ArrowDown' || k === 's' || k === 'S') return 17;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') return 14;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') return 15;
    if (k === ' ') return 53; // Ollie / Jump (Key 5)
    if (k === 'j' || k === 'J') return 55; // Flip (Key 7)
    if (k === 'l' || k === 'L') return 57; // Grab (Key 9)
    if (k === 'k' || k === 'K') return 49; // Grind (Key 1)
    if (e.code === 'ShiftLeft' || k === 'Shift') return 48; // Nollie (Key 0)
    if (k === 'Enter') return 167;
    return null;
  }

  if (cType === 'tactics' || cType === 'board') {
    if (k === 'ArrowUp' || k === 'w' || k === 'W') return 16;
    if (k === 'ArrowDown' || k === 's' || k === 'S') return 17;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') return 14;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') return 15;
    if (k === ' ' || k === 'Enter') return 53; // Select / Confirm (Key 5)
    if (k === 'q' || k === 'Q') return 55; // Cancel (Key 7)
    if (k === 'Tab') return 49; // Next Unit (Key 1)
    if (k === 'm' || k === 'M') return 57; // Map (Key 9)
    return null;
  }

  if (cType === 'arcade' || cType === 'puzzle' || cType === 'tilt') {
    if (k === 'ArrowUp' || k === 'w' || k === 'W') return 16;
    if (k === 'ArrowDown' || k === 's' || k === 'S') return 17;
    if (k === 'ArrowLeft' || k === 'a' || k === 'A') return 14;
    if (k === 'ArrowRight' || k === 'd' || k === 'D') return 15;
    if (k === ' ' || k === 'z' || k === 'Z') return 53; // Jump / Action (Key 5)
    if (k === 'Enter' || k === 'x' || k === 'X') return 55; // Spin Dash / Special (Key 7)
    if (k === 'e' || k === 'E' || k === 'c' || k === 'C') return 51; // Action 2 (Key 3)
    return null;
  }

  // Default FPS / Adventure mapping
  if (k === 'ArrowUp' || k === 'w' || k === 'W') return 16;
  if (k === 'ArrowDown' || k === 's' || k === 'S') return 17;
  if (k === 'a' || k === 'A') return 52; // Strafe Left (Key 4)
  if (k === 'd' || k === 'D') return 54; // Strafe Right (Key 6)
  if (k === 'ArrowLeft' || k === 'j' || k === 'J') return 14; // Turn Left
  if (k === 'ArrowRight' || k === 'l' || k === 'L') return 15; // Turn Right
  if (k === 'i' || k === 'I') return 50; // Look Up (Key 2)
  if (k === 'k' || k === 'K') return 56; // Look Down (Key 8)
  if (k === ' ') return 53; // Attack (Key 5)
  if (k === 'e' || k === 'E' || k === 'Enter') return 51; // Interact (Key 3)
  if (k === 'f' || k === 'F') return 55; // Spell (Key 7)
  if (k === 'z' || k === 'Z') return 49; // Jump (Key 1)
  if (k === 'c' || k === 'C' || k === 'Tab') return 127; // Inv (#)
  if (k === 'm' || k === 'M') return 57; // Map (9)
  if (k === 'r' || k === 'R') return 48; // Swap (0)
  if (k === 't' || k === 'T') return 133; // Potion (*)
  if (k === 'q' || k === 'Q') return 164; // Menu

  return null;
}

window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  if (e.repeat) return;
  if (e.key === 'F12' || (e.metaKey && e.altKey && e.key === 'i')) return;

  const scan = getScanCodeForKeyEvent(e);
  if (scan !== null) {
    e.preventDefault();
    unlockAudio();
    keyDown(scan, 'key:' + e.code);
    document.querySelectorAll(`[data-scan="${scan}"]`).forEach(b => b.classList.add('pressed'));
  }
});

window.addEventListener('keyup', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
  const scan = getScanCodeForKeyEvent(e);
  if (scan !== null) {
    e.preventDefault();
    keyUp('key:' + e.code);
    document.querySelectorAll(`[data-scan="${scan}"]`).forEach(b => b.classList.remove('pressed'));
  }
});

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
    document.querySelectorAll('[data-scan="50"], [data-scan="14"], [data-scan="15"], [data-scan="56"], [data-scan="53"], [data-scan="51"], [data-scan="55"]').forEach(b => b.classList.remove('pressed'));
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

function processMouseLook() {
  if (!isMouseLocked()) {
    mouseAnimFrame = null;
    return;
  }

  const now = performance.now();
  const dt = Math.min(0.05, Math.max(0.001, (now - lastMouseLookTime) / 1000));
  lastMouseLookTime = now;

  const cfg = LOOK_SPEED_PRESETS[currentLookSpeed] || LOOK_SPEED_PRESETS['2x'];

  // Turn Left (14) / Turn Right (15)
  if (mouseAccumX > THRESHOLD) {
    keyDown(15, 'mouse:turnRight');
    keyUp('mouse:turnLeft', true);
    document.querySelectorAll('[data-scan="15"]').forEach(b => b.classList.add('pressed'));
    document.querySelectorAll('[data-scan="14"]').forEach(b => b.classList.remove('pressed'));
    const drain = (cfg.drainBase + mouseAccumX * cfg.drainFactor) * dt;
    mouseAccumX -= drain;
    if (mouseAccumX < 0) mouseAccumX = 0;
  } else if (mouseAccumX < -THRESHOLD) {
    keyDown(14, 'mouse:turnLeft');
    keyUp('mouse:turnRight', true);
    document.querySelectorAll('[data-scan="14"]').forEach(b => b.classList.add('pressed'));
    document.querySelectorAll('[data-scan="15"]').forEach(b => b.classList.remove('pressed'));
    const drain = (cfg.drainBase + (-mouseAccumX) * cfg.drainFactor) * dt;
    mouseAccumX += drain;
    if (mouseAccumX > 0) mouseAccumX = 0;
  } else {
    keyUp('mouse:turnRight');
    keyUp('mouse:turnLeft');
    document.querySelectorAll('[data-scan="14"], [data-scan="15"]').forEach(b => b.classList.remove('pressed'));
    mouseAccumX = 0;
  }

  // Look Up (Key 2 / scan 50) / Look Down (Key 8 / scan 56)
  if (mouseAccumY < -THRESHOLD) {
    keyDown(50, 'mouse:lookUp');
    keyUp('mouse:lookDown', true);
    document.querySelectorAll('[data-scan="50"]').forEach(b => b.classList.add('pressed'));
    document.querySelectorAll('[data-scan="56"]').forEach(b => b.classList.remove('pressed'));
    const drain = (cfg.drainBase + (-mouseAccumY) * cfg.drainFactor) * dt;
    mouseAccumY += drain;
    if (mouseAccumY > 0) mouseAccumY = 0;
  } else if (mouseAccumY > THRESHOLD) {
    keyDown(56, 'mouse:lookDown');
    keyUp('mouse:lookUp', true);
    document.querySelectorAll('[data-scan="56"]').forEach(b => b.classList.add('pressed'));
    document.querySelectorAll('[data-scan="50"]').forEach(b => b.classList.remove('pressed'));
    const drain = (cfg.drainBase + mouseAccumY * cfg.drainFactor) * dt;
    mouseAccumY -= drain;
    if (mouseAccumY < 0) mouseAccumY = 0;
  } else {
    keyUp('mouse:lookUp');
    keyUp('mouse:lookDown');
    document.querySelectorAll('[data-scan="50"], [data-scan="56"]').forEach(b => b.classList.remove('pressed'));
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
  if (e.button === 0) {
    e.preventDefault();
    keyDown(53, 'mouse:attack');
    document.querySelectorAll('[data-scan="53"]').forEach(b => b.classList.add('pressed'));
  } else if (e.button === 2) {
    e.preventDefault();
    keyDown(55, 'mouse:spell');
    document.querySelectorAll('[data-scan="55"]').forEach(b => b.classList.add('pressed'));
  } else if (e.button === 1) {
    e.preventDefault();
    keyDown(51, 'mouse:interact');
    document.querySelectorAll('[data-scan="51"]').forEach(b => b.classList.add('pressed'));
  }
});

window.addEventListener('mouseup', e => {
  if (!isMouseLocked()) return;
  if (e.button === 0) {
    keyUp('mouse:attack');
    document.querySelectorAll('[data-scan="53"]').forEach(b => b.classList.remove('pressed'));
  } else if (e.button === 2) {
    keyUp('mouse:spell');
    document.querySelectorAll('[data-scan="55"]').forEach(b => b.classList.remove('pressed'));
  } else if (e.button === 1) {
    keyUp('mouse:interact');
    document.querySelectorAll('[data-scan="51"]').forEach(b => b.classList.remove('pressed'));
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

if ($('canvas')) {
  $('canvas').addEventListener('click', () => {
    if (!running || paused) return;
    if (currentGame?.hasMouseLook && !isMouseLocked()) {
      requestMouseLock();
    }
  });
}

function bindPointerButtons(container = document) {
  container.querySelectorAll('[data-scan]').forEach(button => {
    if (button.dataset.bound) return;
    button.dataset.bound = 'true';
    button.disabled = !running;
    const scan = Number(button.dataset.scan);
    if (!scan) return;

    const activePointers = new Set();
    const press = (pointerId) => {
      unlockAudio();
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
      press(e.pointerId);
    });
    button.addEventListener('pointerup', e => { e.preventDefault(); release(e.pointerId); });
    button.addEventListener('pointercancel', e => { e.preventDefault(); release(e.pointerId); });
    button.addEventListener('lostpointercapture', () => release(e.pointerId));
    button.addEventListener('pointerleave', e => {
      if (!button.hasPointerCapture || !button.hasPointerCapture(e.pointerId)) release(e.pointerId);
    });
    button.addEventListener('contextmenu', e => e.preventDefault());
  });
}

bindPointerButtons(document);

if ($('pause')) {
  $('pause').onclick = () => setPaused(!paused);
}

if ($('sound')) {
  $('sound').onclick = () => {
    muted = !muted;
    unlockAudio();
    call('wasm_set_volume', null, ['number'], [muted ? 0 : 100]);
    $('sound').textContent = muted ? 'Unmute' : 'Mute';
    $('sound').setAttribute('aria-pressed', String(muted));
  };
}

if ($('fullscreen')) {
  $('fullscreen').onclick = async () => {
    try {
      if (document.fullscreenElement || document.webkitFullscreenElement) {
        if (document.exitFullscreen) await document.exitFullscreen();
        else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
        document.body.classList.remove('mobile-fullscreen');
      } else if ($('stage') && ($('stage').requestFullscreen || $('stage').webkitRequestFullscreen)) {
        if ($('stage').requestFullscreen) await $('stage').requestFullscreen();
        else if ($('stage').webkitRequestFullscreen) await $('stage').webkitRequestFullscreen();
      } else {
        document.body.classList.toggle('mobile-fullscreen');
        window.scrollTo(0, 0);
      }
      $('canvas')?.focus({preventScroll:true});
    } catch {
      document.body.classList.toggle('mobile-fullscreen');
      window.scrollTo(0, 0);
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
