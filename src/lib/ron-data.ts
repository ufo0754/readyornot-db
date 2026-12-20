export type CampaignPack =
  | "Base Game"
  | "Home Invasion"
  | "Dark Waters"
  | "Boiling Point"
  | "The Fifth Gate"
  | "Los Sueños Stories";
export type DifficultyTier = "Low" | "Medium" | "High" | "Extreme";

export interface MissionEntry {
  id: string;
  number: number;
  name: string;
  location: string;
  pack: CampaignPack;
  difficulty: DifficultyTier;
  softObjectives: readonly string[];
  sRankTip: string;
}

export const MISSIONS: readonly MissionEntry[] = [
  // Base Game (18)
  {
    id: "thank-you-come-again",
    number: 1,
    name: "Thank You, Come Again",
    location: "4U Gas Station",
    pack: "Base Game",
    difficulty: "Low",
    softObjectives: ["Report the wounded veteran near the diner area"],
    sRankTip: "Wedge the rear storage doors before clearing the diner so suspects cannot flank behind your squad.",
  },
  {
    id: "23-megabytes-a-second",
    number: 2,
    name: "23 Megabytes A Second",
    location: "San Uriel Condominiums",
    pack: "Base Game",
    difficulty: "Low",
    softObjectives: [
      "Report the server farm on the 2nd floor",
      "Report the streamer's room evidence on the 3rd floor",
    ],
    sRankTip: "Clear the exterior courtyard carefully—suspects on upper walkways can fire downward through railings.",
  },
  {
    id: "twisted-nerve",
    number: 3,
    name: "Twisted Nerve",
    location: "213 Park Homes",
    pack: "Base Game",
    difficulty: "Medium",
    softObjectives: ["Report the drug setup upstairs in the first house"],
    sRankTip: "Bring plenty of wedges to seal the connecting tunnel and backyard doors between the two houses.",
  },
  {
    id: "the-spider",
    number: 4,
    name: "The Spider",
    location: "Brixley Talent Time",
    pack: "Base Game",
    difficulty: "Low",
    softObjectives: [],
    sRankTip: "Use CS Gas or Flashbangs on the central office bullpen; armored security guards respond quickly to pepperball fire.",
  },
  {
    id: "a-lethal-obsession",
    number: 5,
    name: "A Lethal Obsession",
    location: "Sullivan's Slope",
    pack: "Base Game",
    difficulty: "Medium",
    softObjectives: ["Report the hidden bunker / tunnel setup"],
    sRankTip: "Mirror every single exterior and interior door—this cabin is heavily wired with explosive door traps.",
  },
  {
    id: "ides-of-march",
    number: 6,
    name: "Ides of March",
    location: "Brisa Cove",
    pack: "Base Game",
    difficulty: "High",
    softObjectives: [],
    sRankTip: "Wedge the center hallway apartment doors one by one and watch for tripwires before breaching any suite.",
  },
  {
    id: "sinuous-trail",
    number: 7,
    name: "Sinuous Trail",
    location: "Mindjot Data Center",
    pack: "Base Game",
    difficulty: "High",
    softObjectives: [],
    sRankTip: "Enter through the roof or side server wing and wedge interior server aisles to stop guards from circling around.",
  },
  {
    id: "ends-of-the-earth",
    number: 8,
    name: "Ends of the Earth",
    location: "Kawayu Beach",
    pack: "Base Game",
    difficulty: "Low",
    softObjectives: ["Report the evidence item on the 2nd floor"],
    sRankTip: "Compact residential rooms make CS Gas and Pepperball rifles extremely consistent for fast surrenders.",
  },
  {
    id: "greased-palms",
    number: 9,
    name: "Greased Palms",
    location: "Los Sueños Postal Service",
    pack: "Base Game",
    difficulty: "Extreme",
    softObjectives: [
      "Report the van parked outside the postal building",
      "Follow the trail inside to report the scene",
    ],
    sRankTip: "Clear the front offices and exterior loading docks first before entering the main sorting warehouse; avoid long sightlines.",
  },
  {
    id: "valley-of-the-dolls",
    number: 10,
    name: "Valley of the Dolls",
    location: "Voll Health House",
    pack: "Base Game",
    difficulty: "High",
    softObjectives: [
      "Report the restricted materials in the 1st-floor room",
      "Report the restricted tapes in the basement",
    ],
    sRankTip: "Work top-down from the 3rd floor to the basement, wedging stairwell doors so courtyard guards cannot shoot up through the glass.",
  },
  {
    id: "elephant",
    number: 11,
    name: "Elephant",
    location: "Watt Community College",
    pack: "Base Game",
    difficulty: "High",
    softObjectives: [],
    sRankTip: "Speed is mandatory—push aggressively to neutralize active threats and defuse both timed devices before backtracking for cuffs and evidence.",
  },
  {
    id: "rust-belt",
    number: 12,
    name: "Rust Belt",
    location: "Costa Vino Border Reserve",
    pack: "Base Game",
    difficulty: "Medium",
    softObjectives: [
      "Report the access tunnel near the start / house",
      "Report the confiscated passports inside the ranch house",
    ],
    sRankTip: "Flashbangs outperform CS Gas in the narrow underground cavern bends where visibility drops quickly.",
  },
  {
    id: "sins-of-the-father",
    number: 13,
    name: "Sins of the Father",
    location: "Clemente Hotel",
    pack: "Base Game",
    difficulty: "High",
    softObjectives: [],
    sRankTip: "Mirror doors for traps, bring Anti-Flash Goggles, and let AI officers lead long hallway pushes with shields or flash launchers.",
  },
  {
    id: "neon-tomb",
    number: 14,
    name: "Neon Tomb",
    location: "Neon Nightclub",
    pack: "Base Game",
    difficulty: "Extreme",
    softObjectives: [],
    sRankTip: "Watch closely for high-risk vest suspects—stun them immediately from range with Beanbag chest shots or flash launchers before closing in.",
  },
  {
    id: "buy-cheap-buy-twice",
    number: 15,
    name: "Buy Cheap, Buy Twice",
    location: "Caesar's Car Dealership",
    pack: "Base Game",
    difficulty: "High",
    softObjectives: [
      "Report the weapons cache beside the Fragile crates",
      "Report the contraband records in the back office",
    ],
    sRankTip: "Clear the showroom perimeter first and wedge garage bay entries so suspects cannot cross-fire across the lot.",
  },
  {
    id: "carriers-of-the-vine",
    number: 16,
    name: "Carriers of the Vine",
    location: "Cherryesa Farm",
    pack: "Base Game",
    difficulty: "High",
    softObjectives: ["Report the conspiracy evidence in the back of the first house"],
    sRankTip: "Use the left-side wall path to bypass open courtyard sightlines and clear the chapel and tower systematically.",
  },
  {
    id: "relapse",
    number: 17,
    name: "Relapse",
    location: "Coastal Grove Medical Center",
    pack: "Base Game",
    difficulty: "Extreme",
    softObjectives: [],
    sRankTip: "Defuse the two timed devices across the hospital wings early, and pack extra wedges to lock off stairwells between floors.",
  },
  {
    id: "hide-and-seek",
    number: 18,
    name: "Hide and Seek",
    location: "Port Hokan",
    pack: "Base Game",
    difficulty: "Extreme",
    softObjectives: [
      "Report the yellow shipping container marked with a white spider (close the container doors afterward!)",
      "Report the secondary yellow shipping container marked with a white spider",
      "Report the warehouse laptops (station 1)",
      "Report the warehouse laptops (station 2)",
    ],
    sRankTip: "Use Heavy Ceramic armor with Armorer, clear the outer yard from cover, and ALWAYS close the spider-marked container doors after reporting.",
  },
  // Home Invasion DLC (3)
  {
    id: "dorms",
    number: 19,
    name: "Dorms",
    location: "Greenside",
    pack: "Home Invasion",
    difficulty: "Medium",
    softObjectives: ["Report the evidence in the 2nd-floor hallway-facing room"],
    sRankTip: "Suspects frequently roam between wings—wedge central corridor connectors and sweep one floor completely before climbing.",
  },
  {
    id: "narcos",
    number: 20,
    name: "Narcos",
    location: "Playa Vista Private Estates",
    pack: "Home Invasion",
    difficulty: "High",
    softObjectives: [
      "Report the documents / computer in the first house",
      "Report the scene inside the first house",
      "Report the secondary scene in the neighboring house to the left",
    ],
    sRankTip: "Use street cover and flashbangs when crossing yard gaps; suspects fire through fences and hedges.",
  },
  {
    id: "lawmaker",
    number: 21,
    name: "Lawmaker",
    location: "213 Park Suburbs",
    pack: "Home Invasion",
    difficulty: "Medium",
    softObjectives: [],
    sRankTip: "Large multi-story estate with long interior balconies—assign Red and Blue teams to cover opposing stairwells.",
  },
  // Dark Waters DLC (3)
  {
    id: "mirage-at-sea",
    number: 22,
    name: "Mirage at Sea",
    location: "Luxury Yacht",
    pack: "Dark Waters",
    difficulty: "High",
    softObjectives: [
      "Report the main office on the 3rd deck north",
      "Report the 2nd deck kitchen walk-in fridge / maintenance area",
    ],
    sRankTip: "Clear the upper decks methodically and watch for rapid civilian-threat escalation if you linger too long outside.",
  },
  {
    id: "leviathan",
    number: 23,
    name: "Leviathan",
    location: "Offshore Oil Rig",
    pack: "Dark Waters",
    difficulty: "Extreme",
    softObjectives: [
      "Activate the flashing red Rig Drill Shutdown button in the 3rd-deck control room",
    ],
    sRankTip: "Open catwalks favor rifle-equipped suspects; use flash launchers and smokes/gas to break sightlines between rig decks.",
  },
  {
    id: "3-letter-triad",
    number: 24,
    name: "3 Letter Triad",
    location: "Abandoned Island Resort",
    pack: "Dark Waters",
    difficulty: "Extreme",
    softObjectives: [],
    sRankTip: "Heavily armored, disciplined hostiles roam large interconnected halls—bring Armorer, Pacifier, and plenty of door wedges.",
  },
  // Boiling Point DLC (3)
  {
    id: "no-good-deed",
    number: 25,
    name: "No Good Deed",
    location: "Funtime Arcade",
    pack: "Boiling Point",
    difficulty: "High",
    softObjectives: [
      "Report the Chemical Weapons Cargo inside the Funtime Arcade area",
    ],
    sRankTip: "Wedge side hallways before clearing the main Funtime Arcade floor so roaming suspects cannot flank from the backrooms.",
  },
  {
    id: "all-gods-burn",
    number: 26,
    name: "All Gods Burn",
    location: "Downtown Bank",
    pack: "Boiling Point",
    difficulty: "Extreme",
    softObjectives: [
      "Defuse/report all 4 Bombs rigged around the bank (spawn locations can vary across runs — follow the red cables from the elevator shafts rather than assuming fixed floors every run)",
      "Report the Suspicious Laptop in the 2F Conference Room / Boardroom",
    ],
    sRankTip: "Do not assume fixed bomb floors — follow the red cables from the elevator shafts to locate and defuse all 4 bombs early, then sweep the 2F Conference Room / Boardroom for the laptop.",
  },
  {
    id: "a-new-america",
    number: 27,
    name: "A New America",
    location: "Civic Complex (3F Chambers)",
    pack: "Boiling Point",
    difficulty: "Extreme",
    softObjectives: [
      "Locate & activate the Radio Jammer on 3F (spawns in Room 2104 Press Room, Room 2108 Council Chamber, or Room 2110 Conference Room)",
    ],
    sRankTip: "Sweep Room 2104 (Press Room), Room 2108 (Council Chamber), and Room 2110 (Conference Room) on 3F for the Radio Jammer while wedging connecting corridors.",
  },
  // The Fifth Gate DLC (3)
  {
    id: "overdrive",
    number: 28,
    name: "Overdrive",
    location: "Chapter Clubhouse",
    pack: "The Fifth Gate",
    difficulty: "High",
    softObjectives: [
      "Report Illegal Weapons (random spawn: garage locker or 2F locker in the red-X room)",
      "Report Scene / Body (random spawn: stage or garage)",
      "Locate & Secure Chapter President",
    ],
    sRankTip: "Check both random spawn pairs (garage vs. 2F red-X locker for weapons, stage vs. garage for the scene) while wedging stairwells before pushing the upper floor.",
  },
  {
    id: "no-reservations",
    number: 29,
    name: "No Reservations",
    location: "Downtown Venue",
    pack: "The Fifth Gate",
    difficulty: "High",
    softObjectives: [
      "Report Weapons in the Basement Security Room (near the stairs, marked with a red X)",
    ],
    sRankTip: "Wedge kitchen and back-hallway connectors early, then clear down the stairs to report the Basement Security Room weapons cache marked with a red X.",
  },
  {
    id: "exodus",
    number: 30,
    name: "Exodus",
    location: "Shipping Depot",
    pack: "The Fifth Gate",
    difficulty: "Extreme",
    softObjectives: [
      "Report Shipping Manifest (random spawn: ground-level depot, 2F admin room, or 2F crates near office)",
      "Report both Hidden Caches inside the 2F Office",
    ],
    sRankTip: "Use flash launchers and wedges to break long depot sightlines, verify all three Shipping Manifest spawn spots, and double-check that both Hidden Caches inside the 2F Office are reported.",
  },
  // Los Sueños Stories — Free Update (2)
  {
    id: "hunger-strike",
    number: 31,
    name: "Hunger Strike",
    location: "Fast Food Restaurant",
    pack: "Los Sueños Stories",
    difficulty: "Medium",
    softObjectives: [
      "Report Suspect's Vehicle",
      "Report Potential Evidence (check shredder and work areas)",
    ],
    sRankTip: "Clear the exterior parking lot to report the Suspect's Vehicle first, then use CS Gas or Pepperball rifles inside the tight kitchen and office work areas.",
  },
  {
    id: "stolen-valor",
    number: 32,
    name: "Stolen Valor",
    location: "Apartment Complex",
    pack: "Los Sueños Stories",
    difficulty: "High",
    softObjectives: [
      "Report Hidden Weapon Storage / Caches",
    ],
    sRankTip: "Mirror doors for traps in the tight stairwells, report the Hidden Weapon Storage / Caches, and use SWAT AI 'Search and Secure' at the end to catch clipped knives or dropped weapons.",
  },
];

export type TraitTier = "S" | "A" | "B" | "C";

export interface OfficerTrait {
  id: string;
  name: string;
  tier: TraitTier;
  category: "S-Rank Core" | "Crowd Control" | "Breaching" | "Survivability" | "Morale & Support";
  effect: string;
  stacking: string;
  sRankNotes: string;
}

export const OFFICER_TRAITS: readonly OfficerTrait[] = [
  {
    id: "pacifier",
    name: "Pacifier",
    tier: "S",
    category: "S-Rank Core",
    effect: "Significantly boosts morale damage and surrender chance when using less-lethal weapons and tactical grenades.",
    stacking: "Stacks across multiple officers (diminishing returns past 2).",
    sRankNotes: "Best-in-slot for VPL-25 Pepperball and Beanbag squads. Turns stubborn armored suspects into fast surrenders.",
  },
  {
    id: "negotiator",
    name: "Negotiator",
    tier: "S",
    category: "S-Rank Core",
    effect: "Increases the probability that suspects immediately surrender when you yell for compliance.",
    stacking: "Stacks well; 1–2 Negotiators noticeably reduce prolonged firefights.",
    sRankNotes: "Pairs directly with Intimidator and Pacifier to end engagements before suspects raise their weapons.",
  },
  {
    id: "intimidator",
    name: "Intimidator",
    tier: "S",
    category: "S-Rank Core",
    effect: "Officer presence passively drains suspect morale and keeps surrendered suspects from hesitating.",
    stacking: "Stacks moderately; 1 Intimidator in the squad is ideal.",
    sRankNotes: "Helps prevent fake surrenders and reduces the number of pepperball hits needed per suspect.",
  },
  {
    id: "armorer",
    name: "Armorer",
    tier: "S",
    category: "Survivability",
    effect: "Doubles the durability of ceramic armor plates, ballistic helmets, and masks across the team.",
    stacking: "1 Armorer gives massive value; rarely need more than 1.",
    sRankNotes: "Essential on Extreme maps (Greased Palms, Hide and Seek, Leviathan, 3 Letter Triad) when using Heavy Ceramic.",
  },
  {
    id: "riot-control",
    name: "Riot Control",
    tier: "A",
    category: "Crowd Control",
    effect: "Extends the stun duration of Flashbangs, Stinger grenades, and CS Gas on affected suspects.",
    stacking: "Stacks; 1 officer is strong on CQB maps.",
    sRankNotes: "Gives you extra seconds to close distance and secure zip-ties before stunned suspects recover.",
  },
  {
    id: "morale-officer",
    name: "Morale Officer",
    tier: "A",
    category: "Morale & Support",
    effect: "Reduces squad stress gain from mission incidents and boosts mental recovery after arrests.",
    stacking: "1 officer helps sustain Commander Mode Ironman rosters.",
    sRankNotes: "Great for keeping your S-Rank squad in Content status without rotating officers into therapy.",
  },
  {
    id: "nutritionist",
    name: "Nutritionist",
    tier: "B",
    category: "Survivability",
    effect: "Increases maximum health pool for all officers in the deployed squad.",
    stacking: "Stacks slightly; useful secondary survival pick.",
    sRankNotes: "Good fallback if you do not have an Armorer unlocked yet, though Armorer protects ceramic plates better.",
  },
  {
    id: "paramedic",
    name: "Paramedic",
    tier: "B",
    category: "Survivability",
    effect: "Prevents an incapacitated officer from dying permanently in Commander Mode (once per mission).",
    stacking: "1 officer is sufficient as Ironman insurance.",
    sRankNotes: "Does not save an S-Rank run (incapacitation still deducts points), but protects veteran traits in Ironman.",
  },
  {
    id: "breacher",
    name: "Breacher",
    tier: "B",
    category: "Breaching",
    effect: "Increases stun radius and morale shock when breaching doors with C2 explosives.",
    stacking: "1 officer for C2-heavy door entries.",
    sRankNotes: "Be careful on S-Rank runs—C2 can incapacitate a suspect standing directly behind the door.",
  },
  {
    id: "kicker",
    name: "Kicker",
    tier: "C",
    category: "Breaching",
    effect: "Increases the chance to kick open locked doors on the first attempt without injuring legs.",
    stacking: "No need to stack.",
    sRankNotes: "Outclassed by Optiwand + lockpick/ram/breaching shotgun, and kicking triggers door traps.",
  },
  {
    id: "sbags",
    name: "S.B.A.G.S.",
    tier: "B",
    category: "Morale & Support",
    effect: "Reduces stress gained when squad members must neutralize armed suspects.",
    stacking: "1 officer for lethal runs.",
    sRankNotes: "Minimal value on pure non-lethal S-Rank runs where you arrest everyone alive.",
  },
  {
    id: "veteran",
    name: "Veteran",
    tier: "A",
    category: "Survivability",
    effect: "Improves AI officer accuracy, reaction speed, and weapon handling during gunfights.",
    stacking: "Stacks across AI officers.",
    sRankNotes: "Very strong on standard/lethal clears; slightly less impactful than Pacifier/Negotiator on pure S-Rank runs.",
  },
];

export interface WeaponOption {
  id: string;
  name: string;
  nonLethal: boolean;
  role: string;
  note: string;
}

export const PRIMARY_WEAPONS: readonly WeaponOption[] = [
  {
    id: "vpl-25",
    name: "VPL-25 Pepperball Rifle",
    nonLethal: true,
    role: "All-Round S-Rank Meta",
    note: "High magazine capacity, AoE pepper cloud, zero accidental headshot lethality.",
  },
  {
    id: "beanbag",
    name: "Beanbag Shotgun",
    nonLethal: true,
    role: "Instant Stun Stopper",
    note: "1–2 chest shots force immediate stun/surrender. Aim center mass—headshots can incapacitate!",
  },
  {
    id: "m32a1-flash",
    name: "M32A1 Flash Launcher",
    nonLethal: true,
    role: "Room-Wide AI Crowd Control",
    note: "Devastating room-clearing flash stun; top pick for AI squadmates on extreme maps.",
  },
  {
    id: "mk18",
    name: "MK18 (5.56mm Lethal)",
    nonLethal: false,
    role: "CQB Lethal Carbine",
    note: "Compact lethal rifle for standard clears or randomized challenge runs.",
  },
  {
    id: "sa-58",
    name: "SA-58 OSW (7.62mm Lethal)",
    nonLethal: false,
    role: "Heavy Armor Piercer",
    note: "High stopping power against armored hostiles; disqualifies pure non-lethal S-Rank.",
  },
  {
    id: "mp7",
    name: "MP7 (SMG Lethal)",
    nonLethal: false,
    role: "Fast Handling SMG",
    note: "Low recoil, quick ADS for tight hallways; lethal ammo.",
  },
];

export const ARMOR_OPTIONS = [
  "Heavy Ceramic (Full Coverage)",
  "Light Ceramic (Front/Back)",
  "Heavy Steel (High Weight)",
  "Stab Vest (Max Mobility)",
] as const;

export const HEADGEAR_OPTIONS = [
  "Gas Mask",
  "Anti-Flash Goggles",
  "Ballistic Face Mask",
  "NVGs (GPNVG)",
] as const;

export const LONG_TACTICAL_OPTIONS = [
  "Optiwand / Mirrorgun",
  "M320 Flash Launcher",
  "Ballistic Shield",
  "Battering Ram",
  "Breaching Shotgun",
] as const;

export const DEPLOYABLE_OPTIONS = [
  "Flashbangs + Door Wedges",
  "CS Gas + Door Wedges",
  "Stinger Grenades + Wedges",
  "C2 Explosives + Flashbangs",
] as const;
