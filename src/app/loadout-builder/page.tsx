import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { LoadoutBuilderClient } from "@/components/LoadoutBuilderClient";

export const metadata = pageMetadata("/loadout-builder", {
  title: "Ready or Not Loadout Builder & Randomizer (5-Officer S-Rank Planner)",
  description:
    "Plan a full 5-officer Ready or Not SWAT squad for S-Rank non-lethal runs or roll a one-click randomized challenge loadout with live synergy and safety checks.",
});

const PRESET_TABLE = [
  {
    name: "S-Rank Non-Lethal Meta",
    player: "Beanbag Shotgun + Optiwand + Gas Mask + CS Gas & Wedges",
    ai: "3x VPL-25 Pepperball + 1x M32A1 Flash Launcher",
    traits: "Pacifier, Negotiator, Intimidator, Armorer",
    bestFor: "Greased Palms, Valley of the Dolls, Hide and Seek, Leviathan",
  },
  {
    name: "Flashbang CQB Stack",
    player: "VPL-25 Pepperball + Optiwand + Anti-Flash Goggles",
    ai: "2x M32A1 Flash Launcher + 2x VPL-25 Pepperball",
    traits: "Riot Control, Pacifier, Negotiator, Armorer",
    bestFor: "Neon Tomb, Sins of the Father, Rust Belt, 3 Letter Triad",
  },
  {
    name: "Fast Active-Threat Push",
    player: "Beanbag Shotgun + Light Ceramic + Anti-Flash Goggles",
    ai: "4x VPL-25 Pepperball + Light Ceramic + Flashbangs",
    traits: "Negotiator, Intimidator, Riot Control, Morale Officer",
    bestFor: "Elephant, Relapse (timed defusal maps)",
  },
];

const LOADOUT_FAQS: readonly FaqItem[] = [
  {
    q: "Should I give AI officers the Beanbag Shotgun for S-Rank runs?",
    a: "Usually no. AI officers occasionally land Beanbag headshots, which can incapacitate a suspect and ruin your S-Rank. Equip AI officers with the VPL-25 Pepperball Rifle or M32A1 Flash Launcher instead, and keep the Beanbag Shotgun in your own hands.",
  },
  {
    q: "How does the Ready or Not Loadout Randomizer work?",
    a: "Click 'Randomize Challenge Loadout' to assign random primaries, armor, headgear, long tacticals, deployables, and AI traits across all 5 officers along with a bonus mission modifier for replayability.",
  },
  {
    q: "Is Heavy Ceramic better than Heavy Steel for S-Rank?",
    a: "Yes. Heavy Ceramic absorbs rifle rounds without spalling penalties and avoids the severe movement speed hit of Heavy Steel. Pairing Heavy Ceramic with an Armorer officer doubles plate durability.",
  },
];

export default function LoadoutBuilderPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          SWAT Squad Loadout Builder &amp; Loadout Randomizer
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Configure Judge and all four SWAT AI officers before deploying. The planner calculates an S-Rank Readiness Score in real time, flags accidental-lethality traps, and includes a one-click challenge randomizer. Pair your squad with our{" "}
          <Link href="/weapons-gear" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Non-Lethal Weapons &amp; Gear Comparison
          </Link>{" "}
          and{" "}
          <Link href="/officer-traits" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            12 Commander Mode Officer Traits Tier List
          </Link>
          .
        </p>
      </section>

      <LoadoutBuilderClient />

      {/* SSR Preset Reference Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Proven S-Rank Squad Loadout Presets
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Preset</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Player Setup</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>4x SWAT AI</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Officer Traits</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Best Maps</th>
              </tr>
            </thead>
            <tbody>
              {PRESET_TABLE.map((row) => (
                <tr key={row.name} className="border-b last:border-b-0" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>{row.name}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{row.player}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{row.ai}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-gold)" }}>{row.traits}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/loadout-builder" />
      <GuideFaq items={LOADOUT_FAQS} />
    </div>
  );
}
