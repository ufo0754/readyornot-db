export const reviewedOn = "2026-12-20";

export const guides = {
  "/": {
    label: "S-Rank checklist",
    answer:
      "Track S-Rank completion and hidden soft objectives across 27 Base & Paid DLC Ready or Not missions (18 Base Game, 3 Home Invasion, 3 Dark Waters, and 3 Boiling Point). Progress saves automatically in your browser.",
    sources: [
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
      ["Official Steam News Hub", "https://store.steampowered.com/news/app/1144200"],
    ],
  },
  "/loadout-builder": {
    label: "Loadout builder & randomizer",
    answer:
      "Configure a full 5-officer SWAT squad for S-Rank non-lethal clears or roll a randomized challenge loadout. The planner checks weapon lethality, headgear compatibility, and Commander Mode officer trait synergies.",
    sources: [
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
      ["Official Steam News Hub", "https://store.steampowered.com/news/app/1144200"],
    ],
  },
  "/s-rank-guide": {
    label: "S-Rank scoring guide",
    answer:
      "Earning an S-Rank in Ready or Not requires 100% of maximum points: arrest every suspect alive (35 pts each instead of 5 pts for incapacitated), rescue all civilians, bag every dropped weapon, report all hidden soft objectives, and finish with zero officer casualties or penalties.",
    sources: [
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
      ["Official Steam News Hub", "https://store.steampowered.com/news/app/1144200"],
    ],
  },
  "/soft-objectives": {
    label: "Soft objectives master list",
    answer:
      "Eighteen of the 27 tracked Base & Paid DLC Ready or Not missions hide unmarked soft objectives that award bonus points required for an S-Rank. Reporting every soft objective is mandatory before calling in mission completion.",
    sources: [
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
      ["Official Steam News Hub", "https://store.steampowered.com/news/app/1144200"],
    ],
  },
  "/officer-traits": {
    label: "Commander Mode officer traits",
    answer:
      "Commander Mode features 12 unlockable officer traits. For S-Rank non-lethal runs, Pacifier, Negotiator, Intimidator, and Armorer form the strongest 4-officer passive core, while Riot Control adds extra crowd-control uptime.",
    sources: [
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
      ["Official Steam News Hub", "https://store.steampowered.com/news/app/1144200"],
    ],
  },
  "/dlc-missions": {
    label: "DLC missions guide",
    answer:
      "Home Invasion adds 3 urban crisis maps (Dorms, Narcos, Lawmaker) with 4 soft objectives, Dark Waters adds 3 maritime operations (Mirage at Sea, Leviathan, 3 Letter Triad) with 3 soft objectives, and Boiling Point adds 3 high-stakes operations (No Good Deed, All Gods Burn, A New America) with 4 soft objective entries.",
    sources: [
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
      [
        "Ready or Not: Boiling Point DLC (Steam App 4224910)",
        "https://store.steampowered.com/app/4224910/Ready_or_Not_Boiling_Point/",
      ],
      ["Official Steam News Hub", "https://store.steampowered.com/news/app/1144200"],
    ],
  },
  "/weapons-gear": {
    label: "Non-lethal weapons & gear",
    answer:
      "The Beanbag Shotgun, VPL-25 Pepperball Rifle, and M32A1 Flash Launcher anchor S-Rank runs. Pair them with Heavy Ceramic armor, Gas Masks or Anti-Flash Goggles, Door Wedges to lock flanks, and an Optiwand to check traps and room layouts.",
    sources: [
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
      ["Official Steam News Hub", "https://store.steampowered.com/news/app/1144200"],
    ],
  },
  "/mods-fixes": {
    label: "Mods, co-op fixes & FPS",
    answer:
      "Fix shader stutter by switching between DX11 and DX12, clearing the Unreal Engine shader cache after major updates, and matching mod checksums across all co-op lobby members before launching.",
    sources: [
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
      ["Official Steam News Hub", "https://store.steampowered.com/news/app/1144200"],
    ],
  },
  "/crossplay-console-updates": {
    label: "Console crossplay & 2026 updates",
    answer:
      "Ready or Not supports full crossplay across PC (Steam/Epic), PS5, and Xbox Series X|S via Epic Online Services (EOS) without requiring an Epic account for basic matchmaking. PC hosts must disable all active mods so console players are not locked out by mismatch errors, while Los Sueños Stories, RoN v1.6 'The Fifth Gate' (v1.6.1), and the Warrants story announcement define the 2026 roadmap.",
    sources: [
      [
        "Warrants: A Ready or Not Story (Dec 11, 2026)",
        "https://store.steampowered.com/news/app/1144200/view/671762173709516944",
      ],
      [
        "RoN v1.6 'The Fifth Gate' / v1.6.1 (Dec 3, 2026)",
        "https://store.steampowered.com/news/app/1144200/view/717922801603839713",
      ],
      ["Steam Store (App 1144200)", "https://store.steampowered.com/app/1144200/"],
    ],
  },
} as const;
