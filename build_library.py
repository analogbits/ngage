import os, sys, json, struct, zipfile, gzip, io, time

backup_dir = '/Users/michaelfitzgerald/Documents/Backup/Michael/N-Gage Games Backup/ngagecrackedgamescollection/N-Gage cracked games collection'
scratch_dir = '/Users/michaelfitzgerald/.gemini/antigravity/scratch/ngage'
games_out_dir = os.path.join(scratch_dir, 'games')
os.makedirs(games_out_dir, exist_ok=True)

GAMES_DEF = [
    {
        'id': 'shadowkey',
        'title': 'The Elder Scrolls Travels: Shadowkey',
        'folder': 'The Elder Scrolls Travels - Shadowkey',
        'genre': 'RPG / FPS',
        'year': '2004',
        'developer': 'Vir2L Studios / Bethesda',
        'is3D': True,
        'hasMouseLook': True,
        'uid': 270521334,
        'appDir': 'system/apps/6R51',
        'controls': {
            'type': 'fps',
            'move': 'WASD (Move / Strafe)',
            'look': 'Mouse Look (Turn / Pitch)',
            'attack': 'Left Click / Key 5 (Attack)',
            'magic': 'Right Click / Key 7 (Cast Spell)',
            'interact': 'E / Key 3 (Interact)',
            'jump': 'Space / Key 0 (Jump)',
            'crouch': 'C / Key 9 (Crouch)',
            'map': 'M / Key 1 (Map)',
            'journal': 'J / # (Journal)'
        }
    },
    {
        'id': 'milehighpinball',
        'title': 'Mile High Pinball',
        'folder': 'Mile High Pinball',
        'genre': 'Pinball',
        'year': '2005',
        'developer': 'Bonus.com / Ideaworks3D',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521370,
        'appDir': 'System/Apps/6r80',
        'controls': {
            'type': 'pinball',
            'flippers': 'A / D or ← / → (Left & Right Flippers)',
            'plunger': 'Space or ↓ (Pull Plunger / Launch)',
            'nudge': 'W or ↑ (Nudge Table)',
            'pause': 'Enter / SoftKey (Pause / Menu)'
        }
    },
    {
        'id': 'ashen',
        'title': 'Ashen',
        'folder': 'Ashen',
        'genre': 'FPS',
        'year': '2004',
        'developer': 'Torus Games',
        'is3D': True,
        'hasMouseLook': True,
        'uid': 270521321,
        'appDir': 'System/Apps/6R21',
        'controls': {
            'type': 'fps',
            'move': 'WASD (Move / Strafe)',
            'look': 'Mouse Look (Aim / Turn)',
            'shoot': 'Left Click / Key 5 (Fire Weapon)',
            'reload': 'R / Key 7 (Reload)',
            'interact': 'E / Key 3 (Action / Use)',
            'weapon': '1 / 2 (Next / Prev Weapon)',
            'crouch': 'C / Key 0 (Crouch / Jump)'
        }
    },
    {
        'id': 'tombraider',
        'title': 'Tomb Raider',
        'folder': 'Tomb Raider',
        'genre': '3D Action',
        'year': '2003',
        'developer': 'Core Design / Eidos',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270516125,
        'appDir': 'system/apps/tombraider',
        'controls': {
            'type': 'tank3d',
            'move': 'Arrow Keys / WASD (Move & Turn)',
            'action': 'Key 5 / Space (Action / Shoot)',
            'jump': 'Key 7 / E (Jump)',
            'weapons': 'Key 1 / Q (Draw / Holster Weapons)',
            'roll': 'Key 0 / C (Roll / 180 Turn)',
            'step': 'Shift (Walk / Sidestep)'
        }
    },
    {
        'id': 'tonyhawk',
        'title': "Tony Hawk's Pro Skater",
        'folder': "Tony Hawk's Pro Skater",
        'genre': '3D Sports',
        'year': '2003',
        'developer': 'Ideaworks3D / Activision',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270516123,
        'appDir': 'System/Apps/TONYHAWK',
        'controls': {
            'type': 'sports',
            'steer': 'Arrow Keys / WASD (Steer & Turn)',
            'ollie': 'Key 5 / Space (Ollie / Jump)',
            'flip': 'Key 7 / J (Flip Tricks)',
            'grab': 'Key 9 / L (Grab Tricks)',
            'grind': 'Key 1 / K (Grind / Lip Tricks)',
            'nollie': 'Key 0 / Shift (Nollie / Switch)'
        }
    },
    {
        'id': 'sonicn',
        'title': 'SonicN',
        'folder': 'SonicN',
        'genre': 'Platformer',
        'year': '2003',
        'developer': 'Sonic Team / Sega',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270514306,
        'appDir': 'System/Apps/SONICN',
        'controls': {
            'type': 'arcade',
            'move': 'Arrow Keys / A / D (Run Left & Right)',
            'crouch': 'Down / S (Duck / Spin Dash Prep)',
            'jump': 'Space / Key 5 / Key 7 (Jump & Spin Dash)',
            'pause': 'Enter / SoftKey (Pause)'
        }
    },
    {
        'id': 'crashnitrokart',
        'title': 'Crash Nitro Kart',
        'folder': 'Crash Nitro Kart',
        'genre': '3D Racing',
        'year': '2004',
        'developer': 'Vicarious Visions',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521329,
        'appDir': 'System/Apps/6RAC',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right (Steer)',
            'gas': 'Up / Key 5 (Accelerate)',
            'brake': 'Down / Key 7 (Brake / Reverse)',
            'weapon': 'Space / Key 0 (Use Weapon / Power-up)',
            'drift': 'Shift / Key 1 (Hop / Power Slide)'
        }
    },
    {
        'id': 'redfaction',
        'title': 'Red Faction',
        'folder': 'Red Faction',
        'genre': 'FPS',
        'year': '2003',
        'developer': 'Monkeystone Games / THQ',
        'is3D': True,
        'hasMouseLook': True,
        'uid': 270521296,
        'appDir': 'System/Apps/6R09',
        'controls': {
            'type': 'fps',
            'move': 'WASD (Move & Strafe)',
            'look': 'Mouse Look (Aim)',
            'shoot': 'Left Click / Key 5 (Primary Fire)',
            'altfire': 'Right Click / Key 7 (Alt Fire)',
            'jump': 'Space / Key 0 (Jump)',
            'interact': 'E / Key 3 (Use / Open Door)'
        }
    },
    {
        'id': 'callofduty',
        'title': 'Call of Duty',
        'folder': 'Call Of Duty',
        'genre': 'FPS',
        'year': '2004',
        'developer': 'Omega Software / Activision',
        'is3D': True,
        'hasMouseLook': True,
        'uid': 270521333,
        'appDir': 'System/Apps/6R48',
        'controls': {
            'type': 'fps',
            'move': 'WASD (Move & Strafe)',
            'look': 'Mouse Look (Aim)',
            'shoot': 'Left Click / Key 5 (Fire)',
            'reload': 'R / Key 7 (Reload)',
            'interact': 'E / Key 3 (Use)',
            'grenade': 'G / Key 1 (Throw Grenade)'
        }
    },
    {
        'id': 'splintercellct',
        'title': 'Splinter Cell: Chaos Theory',
        'folder': 'Splinter Cell - Chaos Theory',
        'genre': '3D Stealth Action',
        'year': '2005',
        'developer': 'Gameloft / Ubisoft',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521361,
        'appDir': 'System/Apps/6R73',
        'controls': {
            'type': 'stealth',
            'move': 'Arrow Keys / WASD (Sneak / Move)',
            'action': 'Key 5 / Space (Attack / Interact)',
            'jump': 'Key 7 / E (Jump / Climb)',
            'gadgets': 'Key 1 / Q (Select Gadget / Goggles)',
            'crouch': 'Key 0 / C (Crouch / Stealth)'
        }
    },
    {
        'id': 'splintercell',
        'title': 'Splinter Cell: Team Stealth Action',
        'folder': 'Splinter Cell - Team Stealth Action',
        'genre': 'Stealth Action',
        'year': '2003',
        'developer': 'Gameloft',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270524875,
        'appDir': 'System/Apps/splintercell',
        'controls': {
            'type': 'stealth',
            'move': 'Arrow Keys (Move & Crouch)',
            'action': 'Key 5 / Space (Shoot / Attack)',
            'jump': 'Key 7 / E (Jump)',
            'gadget': 'Key 1 / Q (Select Weapon)'
        }
    },
    {
        'id': 'rayman3',
        'title': 'Rayman 3',
        'folder': 'Rayman 3',
        'genre': 'Platformer',
        'year': '2003',
        'developer': 'Gameloft / Ubisoft',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270524874,
        'appDir': 'System/Apps/RAYMAN3',
        'controls': {
            'type': 'arcade',
            'move': 'Arrow Keys / A / D (Run & Duck)',
            'jump': 'Space / Key 5 (Jump / Helicopter Hair)',
            'fist': 'Key 7 / Enter (Throw Fist)'
        }
    },
    {
        'id': 'pandemonium',
        'title': 'Pandemonium!',
        'folder': 'Pandemonium',
        'genre': '2.5D Platformer',
        'year': '2003',
        'developer': 'Toys for Bob / Eidos',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270516124,
        'appDir': 'System/APPS/pandemonium',
        'controls': {
            'type': 'arcade',
            'move': 'Arrow Keys / A / D (Run Left & Right)',
            'jump': 'Space / Key 5 (Jump)',
            'magic': 'Key 7 / Enter (Special Attack)'
        }
    },
    {
        'id': 'supermonkeyball',
        'title': 'Super Monkey Ball',
        'folder': 'Super Monkey Ball',
        'genre': '3D Arcade',
        'year': '2003',
        'developer': 'Amusement Vision / Sega',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270514307,
        'appDir': 'System/Apps/SUPERMONKEYBALL',
        'controls': {
            'type': 'tilt',
            'tilt': 'Arrow Keys / WASD (Tilt Board / Roll Ball)',
            'camera': 'Key 5 / Key 7 (Camera Zoom)',
            'pause': 'Enter / SoftKey (Pause)'
        }
    },
    {
        'id': 'asphalt',
        'title': 'Asphalt Urban GT',
        'folder': 'Asphalt',
        'genre': '3D Racing',
        'year': '2004',
        'developer': 'Gameloft',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521340,
        'appDir': 'System/Apps/6r67',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right / A / D (Steer)',
            'gas': 'Up / W / Key 5 (Accelerate)',
            'brake': 'Down / S / Key 7 (Brake / Reverse)',
            'nitro': 'Space / Key 0 (Nitro Boost)'
        }
    },
    {
        'id': 'asphalt2',
        'title': 'Asphalt Urban GT 2',
        'folder': 'Asphalt Urban GT 2',
        'genre': '3D Racing',
        'year': '2005',
        'developer': 'Gameloft',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521389,
        'appDir': 'System/Apps/6RBC',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right / A / D (Steer)',
            'gas': 'Up / W / Key 5 (Accelerate)',
            'brake': 'Down / S / Key 7 (Brake / Reverse)',
            'nitro': 'Space / Key 0 (Nitro Boost)'
        }
    },
    {
        'id': 'colinmcrae',
        'title': 'Colin McRae Rally 2005',
        'folder': 'Colin McRae Rally 2005',
        'genre': '3D Racing',
        'year': '2005',
        'developer': 'Ideaworks3D / Codemasters',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521349,
        'appDir': 'System/Apps/6r66_1',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right (Steer)',
            'gas': 'Up / Key 5 (Accelerate)',
            'brake': 'Down / Key 7 (Brake)',
            'handbrake': 'Space / Key 0 (Handbrake Drift)',
            'gear': 'Key 1 / Key 3 (Gear Shift)'
        }
    },
    {
        'id': 'segarally',
        'title': 'Sega Rally Championship',
        'folder': 'Sega Rally',
        'genre': '3D Racing',
        'year': '2004',
        'developer': 'Sega',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521299,
        'appDir': 'System/Apps/6R12',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right (Steer)',
            'gas': 'Up / Key 5 (Accelerate)',
            'brake': 'Down / Key 7 (Brake)',
            'drift': 'Space / Key 0 (Handbrake Drift)'
        }
    },
    {
        'id': 'ssx',
        'title': 'SSX Out of Bounds',
        'folder': 'SSX Out Of Bounds',
        'genre': '3D Sports',
        'year': '2005',
        'developer': 'Exient / EA Sports',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521346,
        'appDir': 'System/Apps/6r65',
        'controls': {
            'type': 'sports',
            'steer': 'Left / Right (Carve / Turn)',
            'crouch': 'Down / Key 7 (Pre-wind Jump)',
            'jump': 'Space / Key 5 (Jump / Boost)',
            'tricks': 'Key 1 / Key 3 / Key 9 (Grab / Uber Tricks)'
        }
    },
    {
        'id': 'systemrush',
        'title': 'System Rush',
        'folder': 'System Rush',
        'genre': '3D Racing',
        'year': '2005',
        'developer': 'Ideaworks3D / Nokia',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521355,
        'appDir': 'System/Apps/6R63',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right / A / D (Steer)',
            'thrust': 'Up / W / Key 5 (Thrust)',
            'brake': 'Down / S / Key 7 (Airbrake)',
            'boost': 'Space / Key 0 (Fire Boost / Shield)'
        }
    },
    {
        'id': 'glimmerati',
        'title': 'Glimmerati',
        'folder': 'Glimmerati',
        'genre': '3D Racing',
        'year': '2005',
        'developer': 'Bugbear Entertainment',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521350,
        'appDir': 'System/Apps/6R37',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right (Steer)',
            'gas': 'Up / Key 5 (Gas)',
            'brake': 'Down / Key 7 (Reverse / Brake)',
            'handbrake': 'Space / Key 0 (Handbrake Slide)'
        }
    },
    {
        'id': 'theone',
        'title': 'THE ONE',
        'folder': 'THE ONE',
        'genre': '3D Fighting',
        'year': '2005',
        'developer': 'Digital Legends',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521353,
        'appDir': 'system/Apps/6R58',
        'controls': {
            'type': 'fighter',
            'move': 'Arrow Keys / WASD (Move & Evade)',
            'punch': 'Key 5 / J (Punch)',
            'kick': 'Key 7 / K (Kick)',
            'block': 'Key 0 / Space (Block / Guard)',
            'special': 'Key 1 / L (Signature Combo)'
        }
    },
    {
        'id': 'ghostrecon',
        'title': 'Ghost Recon: Jungle Storm',
        'folder': 'Ghost Recon Jungle Storm',
        'genre': 'Tactical Shooter',
        'year': '2004',
        'developer': 'Gameloft / Ubisoft',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521328,
        'appDir': 'System/Apps/6RAT',
        'controls': {
            'type': 'fps',
            'move': 'WASD / Arrow Keys (Move & Turn)',
            'shoot': 'Key 5 / Space (Fire Weapon)',
            'aim': 'Key 7 / Shift (Sniper Zoom)',
            'squad': 'Key 1 / Key 3 (Squad Commands)'
        }
    },
    {
        'id': 'alienfront',
        'title': 'Alien Front',
        'folder': 'Alien Front',
        'genre': '3D Action',
        'year': '2004',
        'developer': 'Sega',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521311,
        'appDir': 'System/Apps/AF',
        'controls': {
            'type': 'tank3d',
            'move': 'Arrow Keys / WASD (Tank Drive & Rotate)',
            'fire': 'Key 5 / Space (Main Cannon)',
            'special': 'Key 7 / Enter (Special Weapon)'
        }
    },
    {
        'id': 'virtuacop',
        'title': 'Virtua Cop',
        'folder': 'Virtua Cop',
        'genre': '3D Shooter',
        'year': '2004',
        'developer': 'Sega',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270540742,
        'appDir': 'System/Apps/VCop',
        'controls': {
            'type': 'shooter',
            'aim': 'Arrow Keys / WASD (Move Crosshair)',
            'shoot': 'Key 5 / Space / Left Click (Shoot Target)',
            'reload': 'Key 7 / R (Reload Gun)'
        }
    },
    {
        'id': 'virtuatennis',
        'title': 'Virtua Tennis',
        'folder': 'Virtua Tennis',
        'genre': '3D Sports',
        'year': '2003',
        'developer': 'Hitmaker / Sega',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270514308,
        'appDir': 'System/Apps/VirtuaTennis',
        'controls': {
            'type': 'sports',
            'move': 'Arrow Keys / WASD (Move Player)',
            'topspin': 'Key 5 / Space (Topspin / Serve)',
            'slice': 'Key 7 / J (Slice / Lob)'
        }
    },
    {
        'id': 'spiderman2',
        'title': 'Spider-Man 2',
        'folder': 'Spider-Man 2',
        'genre': '3D Action',
        'year': '2004',
        'developer': 'Activision',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521318,
        'appDir': 'System/Apps/6R43',
        'controls': {
            'type': 'action',
            'move': 'Arrow Keys / WASD (Move & Crawl)',
            'jump': 'Key 5 / Space (Jump / Web-Swing)',
            'punch': 'Key 7 / J (Punch / Kick)',
            'web': 'Key 1 / K (Web Shooter)'
        }
    },
    {
        'id': 'pocketkingdom',
        'title': 'Pocket Kingdom: Own the World',
        'folder': 'Pocket Kingdom -Own the World',
        'genre': 'RPG / Strategy',
        'year': '2004',
        'developer': 'Sega',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270521309,
        'appDir': 'system/apps/6RAH',
        'controls': {
            'type': 'rpg',
            'cursor': 'Arrow Keys / WASD (Cursor & Navigation)',
            'select': 'Key 5 / Enter (Select / Confirm)',
            'cancel': 'Key 7 / Esc (Cancel / Back)',
            'menu': 'SoftKeys (Kingdom Management)'
        }
    },
    {
        'id': 'pathwaytoglory',
        'title': 'Pathway to Glory',
        'folder': 'Pathway To Glory',
        'genre': 'Tactical Strategy',
        'year': '2004',
        'developer': 'RedLynx / Nokia',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521336,
        'appDir': 'System/Apps/6RAJ',
        'controls': {
            'type': 'tactics',
            'cursor': 'Arrow Keys / WASD (Pan Camera & Aim)',
            'action': 'Key 5 / Space (Select Unit / Action)',
            'mode': 'Key 7 / Enter (Switch Movement/Aim)',
            'inventory': 'Key 1 / Key 3 (Weapons & Items)'
        }
    },
    {
        'id': 'highseize',
        'title': 'High Seize',
        'folder': 'High Seize',
        'genre': 'Tactical Strategy',
        'year': '2005',
        'developer': 'RedLynx / Nokia',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521352,
        'appDir': 'System/Apps/6R36',
        'controls': {
            'type': 'tactics',
            'cursor': 'Arrow Keys / WASD (Map Navigation)',
            'confirm': 'Key 5 / Space (Select / Move Ship)',
            'fire': 'Key 7 / Enter (Fire Cannons / Attack)'
        }
    },
    {
        'id': 'wormsworldparty',
        'title': 'Worms World Party',
        'folder': 'Worms World Party',
        'genre': 'Turn-Based Strategy',
        'year': '2005',
        'developer': 'Team17 / THQ',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270521331,
        'appDir': 'System/Apps/6r39',
        'controls': {
            'type': 'tactics',
            'move': 'Arrow Keys (Walk & Aim Weapon)',
            'jump': 'Key 5 / Enter (Jump Worm)',
            'fire': 'Space / Key 0 (Hold for Weapon Power)',
            'weapons': 'Key 7 / W (Weapons Arsenal Menu)'
        }
    },
    {
        'id': 'bomberman',
        'title': 'BomberMan',
        'folder': 'BomberMan',
        'genre': 'Arcade',
        'year': '2004',
        'developer': 'Hudson Soft',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270521301,
        'appDir': 'system/apps/6R29',
        'controls': {
            'type': 'arcade',
            'move': 'Arrow Keys / WASD (Move Bomber)',
            'bomb': 'Space / Key 5 (Plant Bomb)',
            'detonate': 'Key 7 / Enter (Remote Detonate)'
        }
    },
    {
        'id': 'kingoffighters',
        'title': 'The King of Fighters Extreme',
        'folder': 'King Of Fighters',
        'genre': 'Fighting',
        'year': '2005',
        'developer': 'SNK Playmore',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270521337,
        'appDir': 'System/apps/6R33',
        'controls': {
            'type': 'fighter',
            'move': 'Arrow Keys / WASD (Move & Jump)',
            'lightpunch': 'Key 5 / J (Light Punch)',
            'heavypunch': 'Key 1 / U (Heavy Punch)',
            'lightkick': 'Key 7 / K (Light Kick)',
            'heavykick': 'Key 3 / I (Heavy Kick)'
        }
    },
    {
        'id': 'wweaftershock',
        'title': 'WWE Aftershock',
        'folder': 'WWE Aftershock',
        'genre': '3D Sports',
        'year': '2005',
        'developer': 'Exient / THQ',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521332,
        'appDir': 'System/Apps/6RAA',
        'controls': {
            'type': 'sports',
            'move': 'Arrow Keys / WASD (Ring Movement)',
            'strike': 'Key 5 / J (Strike / Punch)',
            'grapple': 'Key 7 / K (Grapple / Slam)',
            'run': 'Key 1 / Space (Irish Whip / Run)'
        }
    },
    {
        'id': 'fifa2005',
        'title': 'FIFA Football 2005',
        'folder': 'FIFA 2005',
        'genre': '3D Sports',
        'year': '2004',
        'developer': 'EA Sports',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521347,
        'appDir': 'SYSTEM/Apps/6R53',
        'controls': {
            'type': 'sports',
            'move': 'Arrow Keys / WASD (Run & Dribble)',
            'pass': 'Key 5 / Space (Short Pass / Tackle)',
            'shoot': 'Key 7 / Enter (Shoot on Goal / Slide)',
            'sprint': 'Key 1 / Shift (Sprint)'
        }
    },
    {
        'id': 'motogp',
        'title': 'MotoGP',
        'folder': 'MotoGP',
        'genre': '3D Racing',
        'year': '2003',
        'developer': 'THQ',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270513566,
        'appDir': 'system/apps/MotoGP',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right (Lean Bike)',
            'gas': 'Up / Key 5 (Full Throttle)',
            'brake': 'Down / Key 7 (Front & Rear Brake)'
        }
    },
    {
        'id': 'stuntcar',
        'title': 'Stuntcar Extreme',
        'folder': 'Stuntcar Extreme',
        'genre': '3D Racing',
        'year': '2004',
        'developer': 'Fathammer',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270504097,
        'appDir': 'system/apps/SCE',
        'controls': {
            'type': 'racing',
            'steer': 'Left / Right (Steer)',
            'gas': 'Up / Key 5 (Gas)',
            'brake': 'Down / Key 7 (Brake / Reverse)',
            'nitro': 'Space / Key 0 (Nitro Turbo)'
        }
    },
    {
        'id': 'snakes',
        'title': 'Snakes',
        'folder': 'Snakes',
        'genre': '3D Arcade',
        'year': '2005',
        'developer': 'Iomo / Nokia',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521335,
        'appDir': 'System/Apps/6R45',
        'controls': {
            'type': 'arcade',
            'steer': 'Arrow Keys / WASD (Turn Snake 3D)',
            'boost': 'Space / Key 5 (Speed Boost)'
        }
    },
    {
        'id': 'requiemofhell',
        'title': 'Requiem of Hell',
        'folder': 'Requiem Of Hell',
        'genre': '3D Action RPG',
        'year': '2004',
        'developer': 'Digital-Red / Nokia',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521303,
        'appDir': 'System/Apps/6r23',
        'controls': {
            'type': 'rpg',
            'move': 'Arrow Keys / WASD (Run in 8 directions)',
            'attack': 'Key 5 / Space (Melee Attack)',
            'magic': 'Key 7 / Enter (Cast Spell)',
            'dodge': 'Key 0 / Shift (Evade / Roll)'
        }
    },
    {
        'id': 'rifts',
        'title': 'Rifts: Promise of Power',
        'folder': 'Rifts - Promise Of Power',
        'genre': 'RPG / Strategy',
        'year': '2005',
        'developer': 'Backbone Entertainment',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521330,
        'appDir': 'System/Apps/6r49',
        'controls': {
            'type': 'tactics',
            'cursor': 'Arrow Keys / WASD (Tactical Grid)',
            'select': 'Key 5 / Space (Action / Attack)',
            'skills': 'Key 7 / Enter (Abilities / Spells)'
        }
    },
    {
        'id': 'theroots',
        'title': 'The Roots: Gates of Chaos',
        'folder': 'The Root - Gates Of Chaos',
        'genre': '3D Action RPG',
        'year': '2005',
        'developer': 'Tannhauser Gate',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521343,
        'appDir': 'System/Apps/6R55',
        'controls': {
            'type': 'rpg',
            'move': 'Arrow Keys / WASD (Move Character)',
            'attack': 'Key 5 / Space (Slash / Strike)',
            'magic': 'Key 7 / Enter (Magic Spell)',
            'potion': 'Key 1 / Key 3 (Heal / Items)'
        }
    },
    {
        'id': 'warhammer',
        'title': 'Warhammer 40,000: Glory in Death',
        'folder': 'Warhammer 40,000',
        'genre': 'Turn-Based Strategy',
        'year': '2006',
        'developer': 'Razorback Developments / THQ',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270521383,
        'appDir': 'System/Apps/6R92',
        'controls': {
            'type': 'tactics',
            'cursor': 'Arrow Keys / WASD (Grid Move)',
            'select': 'Key 5 / Space (Select / Attack)',
            'endturn': 'Key 7 / Enter (End Phase)'
        }
    },
    {
        'id': 'xmen',
        'title': 'X-Men Legends',
        'folder': 'X-Men Legends',
        'genre': '3D Action RPG',
        'year': '2005',
        'developer': 'Barking Lizards / Activision',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521342,
        'appDir': 'System/Apps/6R54',
        'controls': {
            'type': 'rpg',
            'move': 'Arrow Keys / WASD (Squad Movement)',
            'attack': 'Key 5 / Space (Punch / Strike)',
            'mutant': 'Key 7 / Enter (Mutant Power)',
            'switch': 'Key 1 / Key 3 (Switch Hero)'
        }
    },
    {
        'id': 'xmen2',
        'title': 'X-Men Legends II: Rise of Apocalypse',
        'folder': 'X-Men Legends II',
        'genre': '3D Action RPG',
        'year': '2005',
        'developer': 'Barking Lizards / Activision',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521385,
        'appDir': 'System/Apps/6R94',
        'controls': {
            'type': 'rpg',
            'move': 'Arrow Keys / WASD (Squad Movement)',
            'attack': 'Key 5 / Space (Punch / Strike)',
            'mutant': 'Key 7 / Enter (Mutant Power)',
            'switch': 'Key 1 / Key 3 (Switch Hero)'
        }
    },
    {
        'id': 'xanadu',
        'title': 'Xanadu Next',
        'folder': 'Xanadu',
        'genre': 'Action RPG',
        'year': '2005',
        'developer': 'Nihon Falcom / Nokia',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521338,
        'appDir': 'System/Apps/6R56',
        'controls': {
            'type': 'rpg',
            'move': 'Arrow Keys / WASD (Dungeon Exploration)',
            'attack': 'Key 5 / Space (Sword Strike)',
            'spell': 'Key 7 / Enter (Guardian Spell)',
            'potion': 'Key 0 / Shift (Quick Potion)'
        }
    },
    {
        'id': 'civilization',
        'title': 'Civilization',
        'folder': 'Civilization',
        'genre': 'Turn-Based Strategy',
        'year': '2006',
        'developer': 'Grip Entertainment / Atari',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270521386,
        'appDir': 'System/Apps/6R69',
        'controls': {
            'type': 'tactics',
            'cursor': 'Arrow Keys / WASD (Navigate Map)',
            'select': 'Key 5 / Space (Move Unit / Select City)',
            'menu': 'Key 7 / Enter (Civilization Advisor)'
        }
    },
    {
        'id': 'catan',
        'title': 'Catan: The First Island',
        'folder': 'Catan',
        'genre': 'Board Game',
        'year': '2005',
        'developer': 'Gameloft / Capcom',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270521339,
        'appDir': 'System/Apps/6R46',
        'controls': {
            'type': 'board',
            'cursor': 'Arrow Keys (Board Hex Navigation)',
            'roll': 'Key 5 / Space (Roll Dice / Build)',
            'trade': 'Key 7 / Enter (Trade Resources)'
        }
    },
    {
        'id': 'operationshadow',
        'title': 'OPERATION SHADOW',
        'folder': 'OPERATION SHADOW',
        'genre': 'Tactical Action',
        'year': '2004',
        'developer': 'Torus Games / Nokia',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521302,
        'appDir': 'system/apps/6R22',
        'controls': {
            'type': 'action',
            'move': 'Arrow Keys / WASD (Drive & Steer)',
            'fire': 'Key 5 / Space (Main Gun)',
            'missile': 'Key 7 / Enter (Heavy Rockets)'
        }
    },
    {
        'id': 'payload',
        'title': 'Payload',
        'folder': 'Payload',
        'genre': '3D Tactical Combat',
        'year': '2005',
        'developer': 'Torus Games',
        'is3D': True,
        'hasMouseLook': False,
        'uid': 270521425,
        'appDir': 'system/Apps/6R64',
        'controls': {
            'type': 'action',
            'move': 'Arrow Keys / WASD (Hovercraft Control)',
            'fire': 'Key 5 / Space (Blaster)',
            'payload': 'Key 7 / Enter (Drop Cargo / EMP)'
        }
    },
    {
        'id': 'puyopop',
        'title': 'Puyo Pop',
        'folder': 'Puyo Pop',
        'genre': 'Puzzle',
        'year': '2003',
        'developer': 'Sonic Team / Sega',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270514309,
        'appDir': 'System/APPS/Puyo',
        'controls': {
            'type': 'puzzle',
            'move': 'Arrow Keys (Move & Soft Drop)',
            'rotLeft': 'Key 5 / Z / Space (Rotate Left)',
            'rotRight': 'Key 7 / X / Enter (Rotate Right)'
        }
    },
    {
        'id': 'puzzlebobble',
        'title': 'Puzzle Bobble VS',
        'folder': 'Puzzle Bobble',
        'genre': 'Puzzle',
        'year': '2003',
        'developer': 'Taito',
        'is3D': False,
        'hasMouseLook': False,
        'uid': 270514891,
        'appDir': 'System/Apps/PuzzleBobbleVS',
        'controls': {
            'type': 'puzzle',
            'aim': 'Left / Right (Aim Pointer)',
            'shoot': 'Space / Key 5 / Key 7 (Fire Bubble)'
        }
    }
]

print(f'Starting packaging for {len(GAMES_DEF)} games...')
catalog_final = []

for i, g in enumerate(GAMES_DEF):
    folder_path = os.path.join(backup_dir, g['folder'])
    if not os.path.exists(folder_path):
        print(f"[{i+1}/{len(GAMES_DEF)}] ERROR: Not found: {folder_path}")
        continue
    
    t0 = time.time()
    zip_buf = io.BytesIO()
    file_count = 0
    with zipfile.ZipFile(zip_buf, 'w', zipfile.ZIP_STORED) as zf:
        # Special check for BomberMan subfolder
        base_scan = folder_path
        if g['id'] == 'bomberman':
            sub = os.path.join(folder_path, 'Bomber Man')
            if os.path.exists(sub):
                base_scan = sub
        elif g['id'] == 'kingoffighters':
            sub = os.path.join(folder_path, 'System')
            if os.path.exists(sub):
                base_scan = folder_path
                
        for root, dirs, files in os.walk(base_scan):
            for f in files:
                if f.startswith('.'): continue
                full_f = os.path.join(root, f)
                rel_f = os.path.relpath(full_f, base_scan)
                
                parts = rel_f.split(os.sep)
                sys_idx = -1
                for idx, part in enumerate(parts):
                    if part.lower() == 'system':
                        sys_idx = idx
                        break
                
                if sys_idx != -1:
                    arcname = 'drives/e/' + '/'.join(parts[sys_idx:])
                    with open(full_f, 'rb') as fp:
                        zf.writestr(arcname, fp.read())
                    file_count += 1
                elif f.lower() in ('game.id', 'ngagegamestarter.txt', 'nokia.dat'):
                    with open(full_f, 'rb') as fp:
                        zf.writestr('drives/e/' + f, fp.read())
                    file_count += 1

    raw_zip = zip_buf.getvalue()
    gz_buf = io.BytesIO()
    with gzip.GzipFile(fileobj=gz_buf, mode='wb', compresslevel=9) as gz:
        gz.write(raw_zip)
    final_gz = gz_buf.getvalue()
    
    out_file = os.path.join(games_out_dir, f"{g['id']}.zip.gz")
    with open(out_file, 'wb') as fp:
        fp.write(final_gz)
        
    size_mb = len(final_gz) / (1024 * 1024)
    dt = time.time() - t0
    print(f"[{i+1}/{len(GAMES_DEF)}] Packaged {g['title']}: {size_mb:.2f} MB ({file_count} files in {dt:.1f}s)")
    
    item = dict(g)
    del item['folder']
    item['package'] = f"games/{g['id']}.zip.gz"
    item['sizeMb'] = round(size_mb, 1)
    catalog_final.append(item)

# Write games.json
json_path = os.path.join(scratch_dir, 'games.json')
with open(json_path, 'w', encoding='utf-8') as fp:
    json.dump({'games': catalog_final}, fp, indent=2)

print(f"\nALL DONE! Wrote {len(catalog_final)} games to {json_path}")
