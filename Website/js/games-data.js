/* ============================================================
   GameBox — shared games data
   Single source of truth for the downloads catalog & detail pages.
   To add a game: append an object below. That's it — both pages
   update automatically.
   ============================================================ */

window.GAMES_DATA = [
    {
        id: 'GTA_V', name: 'GTA V', genre: 'Open World', icon: 'fa-city', color: '#06b6d4', image: 'img/Gta v.webp',
        year: 2013, size: '95 GB', rating: 9.5,
        desc: 'Grand Theft Auto V — a sprawling open-world epic following three criminals across the sun-soaked city of Los Santos. Heists, chaos, and endless freedom.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1189', ps4: 'https://dlpsgame.com/grand-theft-auto-v-ps4-download-free', xbox: 'https://dlxbgame.com/grand-theft-auto-v-jtag-rgh' }
    },
    {
        id: 'GTA_SA', name: 'GTA San Andreas', genre: 'Open World', icon: 'fa-road', color: '#34d399',
        year: 2004, size: '4 GB', rating: 9.4,
        desc: 'Return to the iconic San Andreas as CJ. A genre-defining open-world classic packed with missions, vehicles, and 90s West Coast vibes.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1296', ps4: 'https://dlpsgame.com/grand-theft-auto-san-andreas-ps4-download-free', xbox: 'https://dlxbgame.com/grand-theft-auto-san-andreas-hd-jtag-rgh' }
    },
    {
        id: 'GTA_IV', name: 'GTA IV', genre: 'Open World', icon: 'fa-bridge', color: '#3b82f6',
        year: 2008, size: '32 GB', rating: 9.0,
        desc: 'Niko Bellic arrives in Liberty City chasing the American Dream. A gritty, story-driven take on the GTA formula in a living metropolis.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/760', ps4: 'https://dlpsgame.com/grand-theft-auto-4-the-complete-edition-iso', xbox: 'https://dlxbgame.com/grand-theft-auto-iv-complete-edition-jtag-rgh' }
    },
    {
        id: 'RED_DEAD_REDEMPTION_2', name: 'Red Dead Redemption 2', genre: 'Open World', icon: 'fa-horse', color: '#f59e0b',
        year: 2018, size: '150 GB', rating: 9.7,
        desc: 'America, 1899. Outlaw Arthur Morgan rides with the Van der Linde gang in a breathtaking, cinematic Wild West odyssey.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1322', ps4: 'https://dlpsgame.com/red-dead-redemption-2-ps4-pkg', xbox: 'https://dlxbgame.com/red-dead-redemption-game-of-the-year-edition-region-free-xgd2-iso' }
    },
    {
        id: 'WATCH_DOGS', name: 'Watch Dogs', genre: 'Open World', icon: 'fa-mobile-screen', color: '#06b6d4',
        year: 2014, size: '25 GB', rating: 7.5,
        desc: 'Hack Chicago as vigilante Aiden Pearce. Control the city\'s infrastructure, evade the law, and deliver your own brand of justice.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1652', ps4: 'https://dlpsgame.com/watch-dogs-complete-edition-ps4-download-free', xbox: 'https://dlxbgame.com/watch-dogs-jtag-rgh' }
    },
    {
        id: 'PES_2021', name: 'PES 2021', genre: 'Sports', icon: 'fa-futbol', color: '#34d399',
        year: 2020, size: '50 GB', rating: 8.3,
        desc: 'eFootball PES 2021 Season Update — refined, satisfying football with realistic player mechanics and signature Fox Engine gameplay.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1313', ps4: 'https://dlpsgame.com/efootball-pes-2021-season-update-ps4-pkg', xbox: '#' }
    },
    {
        id: 'PES_2019', name: 'PES 2019', genre: 'Sports', icon: 'fa-futbol', color: '#06b6d4',
        year: 2018, size: '40 GB', rating: 8.1,
        desc: 'Pro Evolution Soccer 2019 — myClub upgrades, visible fatigue, and new licenses make this a deep, tactical football sim.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1119', ps4: 'https://dlpsgame.com/pro-evolution-soccer-2019-pes-2019-ps4-pkg', xbox: '#' }
    },
    {
        id: 'PES_2018', name: 'PES 2018', genre: 'Sports', icon: 'fa-futbol', color: '#3b82f6',
        year: 2017, size: '30 GB', rating: 8.0,
        desc: 'Pro Evolution Soccer 2018 — a masterclass in fluid football gameplay with reworked set pieces and co-op online play.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1000', ps4: 'https://dlpsgame.com/pro-evolution-soccer-2018-pes-2018-ps4-download-free', xbox: 'https://dlxbgame.com/pro-evolution-soccer-2018-pes-2018-complex-pal-iso' }
    },
    {
        id: 'FC_23', name: 'FC 23', genre: 'Sports', icon: 'fa-futbol', color: '#34d399',
        year: 2022, size: '100 GB', rating: 7.8,
        desc: 'EA Sports FC 23 — HyperMotion2 technology and both men\'s and women\'s football bring the world\'s game to life.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1613', ps4: 'https://dlpsgame.com/fifa-23-ps4-pkg', xbox: 'https://dlxbgame.com/fifa-21-mod-jtag-rgh' }
    },
    {
        id: 'FC_19', name: 'FC 19', genre: 'Sports', icon: 'fa-futbol', color: '#06b6d4',
        year: 2018, size: '50 GB', rating: 7.6,
        desc: 'FIFA 19 — the UEFA Champions League arrives, with 50/50 battles and the Active Touch system redefining ball control.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1121', ps4: 'https://dlpsgame.com/fifa-19-ps4-pkg', xbox: 'https://dlxbgame.com/fifa-19-pal-ntsc-iso' }
    },
    {
        id: 'GRID', name: 'GRID', genre: 'Racing', icon: 'fa-car-side', color: '#3b82f6',
        year: 2019, size: '100 GB', rating: 8.0,
        desc: 'GRID (2019) — intense, aggressive wheel-to-wheel racing where every rival has a personality and every crash has consequences.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1204', ps4: 'https://dlpsgame.com/grid-ps4-pkg', xbox: 'https://dlxbgame.com/grid-2-iso-region-free' }
    },
    {
        id: 'FORZA_HORIZON', name: 'Forza Horizon', genre: 'Racing', icon: 'fa-flag-checkered', color: '#34d399',
        year: 2012, size: '110 GB', rating: 9.0,
        desc: 'Forza Horizon — an open-world racing festival. Hundreds of cars, a gorgeous landscape, and a soundtrack that never quits.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1091', ps4: 'https://dlpsgame.com/need-for-speed-rivals-ps4-download-free', xbox: 'https://dlxbgame.com/forza-horizon-2-iso-region-free' }
    },
    {
        id: 'ASSETTO_CORSA', name: 'Assetto Corsa', genre: 'Racing', icon: 'fa-gauge-high', color: '#06b6d4',
        year: 2014, size: '60 GB', rating: 8.5,
        desc: 'Assetto Corsa — laser-focused racing simulation with legendary mod support and a tire model praised by sim racers worldwide.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1384', ps4: 'https://dlpsgame.com/motogp-23', xbox: 'https://dlxbgame.com/mxgp-the-official-motocross-video-game-jtag-rgh' }
    },
    {
        id: 'EURO_TRUCK_SIMULATOR_2', name: 'Euro Truck Simulator 2', genre: 'Simulation', icon: 'fa-truck', color: '#34d399',
        year: 2012, size: '20 GB', rating: 9.0,
        desc: 'Build your trucking empire across Europe. Relaxing, oddly meditative, and endlessly expandable with a huge mod scene.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1586', ps4: 'https://dlpsgame.com/need-for-speed-hot-pursuit-remastered-ps4-pkg', xbox: 'https://dlxbgame.com/farming-simulator-2013-pal-iso' }
    },
    {
        id: 'WWE_2K22', name: 'WWE 2K22', genre: 'Fighting', icon: 'fa-hand-fist', color: '#ec4899',
        year: 2022, size: '60 GB', rating: 7.9,
        desc: 'WWE 2K22 rebuilt from the ground up. New controls, a redesigned engine, and a stacked roster of wrestling superstars.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1703', ps4: 'https://dlpsgame.com/wwe-2k25-ps4-pkg', xbox: 'https://dlxbgame.com/wwe-2k17-iso-region-free-full' }
    },
    {
        id: 'TEKKEN_8', name: 'Tekken 8', genre: 'Fighting', icon: 'fa-fire', color: '#f59e0b',
        year: 2024, size: '100 GB', rating: 9.0,
        desc: 'Tekken 8 — the King of Iron Fist Tournament rages on with jaw-dropping visuals, the new Heat System, and aggressive combat.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1654', ps4: 'https://dlpsgame.com/tekken-6-ps4-pkg', xbox: 'https://dlxbgame.com/tekken-6-region-free-iso' }
    },
    {
        id: 'ASSASSINS_CREED_NEXUS', name: 'Assassin\'s Creed Nexus', genre: 'Action', icon: 'fa-user-ninja', color: '#06b6d4',
        year: 2023, size: '80 GB', rating: 8.0,
        desc: 'Live the life of an Assassin in VR — parkour, stealth, and combat across iconic historical eras from the franchise.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1113', ps4: 'https://dlpsgame.com/assassins-creed-syndicate-ps4-download-free', xbox: 'https://dlxbgame.com/assassins-creed-rogue-region-free-xgd3-iso' }
    },
    {
        id: 'HITMAN_3', name: 'Hitman 3', genre: 'Action', icon: 'fa-user-secret', color: '#3b82f6',
        year: 2021, size: '70 GB', rating: 8.5,
        desc: 'Agent 47 returns. Become a master of disguise, plan ingenious assassinations, and exploit detailed sandbox levels.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1342', ps4: 'https://dlpsgame.com/hitman-absolution-ps3-iso', xbox: 'https://dlxbgame.com/hitman-hd-trilogy-iso-region-free' }
    },
    {
        id: 'GOD_OF_WAR', name: 'God of War', genre: 'Action', icon: 'fa-hammer', color: '#f59e0b',
        year: 2018, size: '70 GB', rating: 9.5,
        desc: 'Kratos retreats to the Norse wilds with his son Atreus. A visceral, emotionally charged reinvention of a legend.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1670', ps4: 'https://dlpsgame.com/god-of-war-ragnarok-ps4-pkg', xbox: 'https://dlxbgame.com/resident-evil-hd-remaster-xbla-arcade-jtag-rgh' }
    },
    {
        id: 'THE_LAST_OF_US', name: 'The Last of Us', genre: 'Action', icon: 'fa-virus', color: '#34d399',
        year: 2013, size: '80 GB', rating: 9.5,
        desc: 'A cinematic survival tale of Joel and Ellie crossing a post-pandemic America. Storytelling that defined a generation.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1712', ps4: 'https://dlpsgame.com/the-last-of-us-part-2-ps4-pkg', xbox: 'https://dlxbgame.com/metro-last-light-jtag-rgh' }
    },
    {
        id: 'WITCHER_3', name: 'The Witcher 3: Wild Hunt', genre: 'RPG', icon: 'fa-dragon', color: '#ec4899',
        year: 2015, size: '50 GB', rating: 9.8,
        desc: 'Geralt of Rivia hunts his adopted daughter across a war-torn continent. The benchmark for modern open-world RPGs.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/774', ps4: 'https://dlpsgame.com/the-witcher-3-wild-hunt-complete-edition-ps4-download-free', xbox: 'https://dlxbgame.com/the-witcher-2-assassins-of-kings%e2%80%8b-enhanced-edition-region-free-iso' }
    },
    {
        id: 'ELDEN_RING', name: 'Elden Ring', genre: 'RPG', icon: 'fa-ring', color: '#f59e0b',
        year: 2022, size: '60 GB', rating: 9.6,
        desc: 'FromSoftware\'s open-world masterpiece. Rise as a Tarnished and seek the Elden Ring in the vast, brutal Lands Between.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1488', ps4: 'https://dlpsgame.com/elden-ring-shadow-of-the-erdtree-ps4-pkg', xbox: 'https://dlxbgame.com/dragon-age-origins-ultimate-edition-%e2%80%8biso-region-free' }
    },
    {
        id: 'MONSTER_HUNTER_WORLD', name: 'Monster Hunter World', genre: 'RPG', icon: 'fa-dragon', color: '#06b6d4',
        year: 2018, size: '75 GB', rating: 9.0,
        desc: 'Track, hunt, and craft from enormous beasts in a lush living ecosystem. The most accessible Monster Hunter yet.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1126', ps4: 'https://dlpsgame.com/monster-hunter-world-iceborne-master-edition-ps4-pkg', xbox: 'https://dlxbgame.com/monster-hunter-frontier-online-ntsc-jiso' }
    },
    {
        id: 'HALF_LIFE_ALYX', name: 'Half-Life: Alyx', genre: 'Shooter', icon: 'fa-vr-cardboard', color: '#3b82f6',
        year: 2020, size: '67 GB', rating: 9.3,
        desc: 'Valve\'s VR flagship. As Alyx Vance, fight the Combine between Half-Life and Half-Life 2 in a genre-defining experience.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1257', ps4: 'https://dlpsgame.com/half-life-ps4-pkg', xbox: 'https://dlxbgame.com/half-life-2-the-orange-box-jtag-rgh' }
    },
    {
        id: 'OVERWATCH_2016', name: 'Overwatch', genre: 'Shooter', icon: 'fa-crosshairs', color: '#f59e0b',
        year: 2016, size: '50 GB', rating: 8.5,
        desc: 'Blizzard\'s vibrant hero shooter. A colorful roster of heroes, objective-based maps, and teamplay that started a genre trend.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1114', ps4: 'https://dlpsgame.com/overwatch-origins-edition-ps4-download-free', xbox: 'https://dlxbgame.com/sniper-elite-3-ultimate-edition-region-free-xgd3' }
    },
    {
        id: 'FORTNITE', name: 'Fortnite', genre: 'Shooter', icon: 'fa-shield', color: '#34d399',
        year: 2017, size: '40 GB', rating: 8.4,
        desc: 'The battle royale phenomenon. Build, shoot, and outlast 99 players — plus concerts, crossovers, and constant updates.',
        platforms: { pc: 'https://www.techspot.com/downloads/downloadnowfile/7086/?evp=0a05f1ae6f7859f3c08004d937840740&file=9307', ps4: 'https://dlpsgame.com/fortnite-ps4-pkg', xbox: 'https://dlxbgame.com/minecraft-story-mode-season-two-the-telltale-series-pal-ntsc-u-iso' }
    },
    {
        id: 'FAR_CRY', name: 'Far Cry 6', genre: 'Shooter', icon: 'fa-bomb', color: '#ec4899',
        year: 2021, size: '85 GB', rating: 7.7,
        desc: 'Liberate the tropical nation of Yara from a ruthless dictator. Explosive open-world FPS chaos with guerrilla gadgets.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1078', ps4: 'https://dlpsgame.com/far-cry-6-collectors-edition-ps4-pkg', xbox: 'https://dlxbgame.com/far-cry-4-complex-region-free-xgd3-iso' }
    },
    {
        id: 'METRO_EXODUS', name: 'Metro Exodus', genre: 'Shooter', icon: 'fa-train-subway', color: '#3b82f6',
        year: 2019, size: '70 GB', rating: 8.5,
        desc: 'Flee the ruins of Moscow aboard the Aurora. A story-driven FPS blending survival, stealth, and stunning post-apocalyptic vistas.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1141', ps4: 'https://dlpsgame.com/metro-exodus-gold-edition-ps4-pkg', xbox: 'https://dlxbgame.com/nba-2k18-region-free-iso-complex' }
    },
    {
        id: 'MINECRAFT', name: 'Minecraft', genre: 'Sandbox', icon: 'fa-cube', color: '#34d399',
        year: 2011, size: '1 GB', rating: 9.3,
        desc: 'The best-selling game of all time. Mine, craft, and build anything you can imagine across infinite blocky worlds.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1607', ps4: 'https://dlpsgame.com/minecraft-legends-ps4-pkg', xbox: 'https://dlxbgame.com/minecraft-xbox-360-edition-region-free-iso' }
    },
    {
        id: 'TETRIS_EFFECT_ENHANCE', name: 'Tetris Effect: Connected', genre: 'Puzzle', icon: 'fa-shapes', color: '#06b6d4',
        year: 2018, size: '5 GB', rating: 8.8,
        desc: 'The legendary puzzler reimagined as a mesmerizing audiovisual journey. Connected adds cooperative and competitive modes.',
        platforms: { pc: 'https://www.wifi4games.com/pc_games/d/1726', ps4: 'https://dlpsgame.com/watch-dogs-2-gold-edition-ps4-pkg', xbox: 'https://dlxbgame.com/batman-the-telltale-series-xbla-arcade-jatg-rgh' }
    }
];

window.GAMES_DATA.forEach(game => {
    if (!game.image) {
        game.image = `img/${game.id.toLowerCase()}.jpg`;
    }
});

/* Platform metadata (shared by catalog + detail pages) */
window.PLATFORMS = [
    { key: 'pc',   name: 'PC',    icon: 'fa-brands fa-windows' },
    { key: 'ps4',  name: 'PS4',   icon: 'fa-brands fa-playstation' },
    { key: 'xbox', name: 'Xbox',  icon: 'fa-brands fa-xbox' }
];
