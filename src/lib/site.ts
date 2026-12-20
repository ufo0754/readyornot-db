export const SITE_CONFIG = {
  name: "Ready or Not DB",
  gameName: "Ready or Not",
  fullName: "Ready or Not DB — S-Rank Checklist, Soft Objectives & Loadout Builder",
  url: "https://www.readyornotdb.com",
  description:
    "Track S-Rank progress and hidden soft objectives across 27 Base & Paid DLC Ready or Not missions (Base Game + Home Invasion, Dark Waters & Boiling Point), build non-lethal SWAT squad loadouts, and compare all 12 Commander Mode officer traits.",
  email: "hello@readyornotdb.com",
  themeKey: "ron_theme",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID ?? "",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "1144200",
  indexNowKey: "c8e3a1f74b2d9056e1a7c4f28b3d6902",
  sisterSites: [
    { name: "Dirt Town DB", url: "https://www.dirttowndb.com" },
    { name: "Defilade DB", url: "https://www.defiladedb.com" },
    { name: "DataCenter Tycoon DB", url: "https://www.datacentertycoondb.com" },
    { name: "Abyssal Lapidary DB", url: "https://www.abyssallapidarydb.com" },
    { name: "Galaxy Unwritten DB", url: "https://www.galaxyunwrittendb.com" },
  ],
} as const;
