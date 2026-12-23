export const SITE_CONFIG = {
  name: "Ready or Not DB",
  gameName: "Ready or Not",
  fullName: "Ready or Not DB — S-Rank Checklist, Soft Objectives & Loadout Builder",
  url: "https://www.readyornotdb.com",
  description:
    "Track S-Rank progress and hidden soft objectives across all 32 official Ready or Not missions (18 Base Game + 4 Paid DLCs: Home Invasion, Dark Waters, Boiling Point, The Fifth Gate + 2 Free Los Sueños Stories), build non-lethal SWAT squad loadouts, and compare all 12 Commander Mode officer traits.",
  email: "hello@readyornotdb.com",
  themeKey: "ron_theme",
  clarityProjectId: process.env.NEXT_PUBLIC_CLARITY_ID || "zxmg5127p8",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS ?? "")
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean) as readonly string[],
  steamAppId: "1144200",
  indexNowKey: "c8e3a1f74b2d9056e1a7c4f28b3d6902",
  sisterSites: [
    { name: "Defilade DB", url: "https://www.defiladedb.com" },
  ],
} as const;
