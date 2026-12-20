import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { OFFICER_TRAITS } from "@/lib/ron-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/officer-traits", {
  title: "Ready or Not Officer Traits Tier List (All 12 Commander Mode Traits)",
  description:
    "Complete tier list and stacking guide for all 12 Ready or Not Commander Mode officer traits, including S-Rank core Pacifier, Negotiator, Intimidator, and Armorer.",
});

const TRAIT_FAQS: readonly FaqItem[] = [
  {
    q: "What are the best 4 officer traits for S-Rank runs?",
    a: "Pacifier, Negotiator, Intimidator, and Armorer form the strongest 4-officer S-Rank squad. If you prefer heavy Flashbang or CS Gas clearing, you can swap Intimidator for Riot Control.",
  },
  {
    q: "How do you unlock an officer's trait in Commander Mode?",
    a: "Bring the officer on 2–3 successful missions without letting them become incapacitated or stressed out. Once unlocked, their passive trait applies automatically whenever they deploy in your 4-officer AI squad.",
  },
  {
    q: "Do Commander Mode officer traits stack?",
    a: "Most morale and crowd-control traits (Pacifier, Negotiator, Riot Control) stack with diminishing returns—running 2 Pacifiers or 2 Negotiators works well, while Armorer and Morale Officer usually only need 1 slot.",
  },
];

export default function OfficerTraitsPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          All 12 Commander Mode Officer Traits — Tier List &amp; Synergies
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          In Commander Mode, every AI officer brings a passive trait that reshapes suspect morale, stun timers, and armor durability. Test trait combinations directly in our{" "}
          <Link href="/loadout-builder" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            SWAT Squad Loadout Builder
          </Link>{" "}
          or check how traits pair with less-lethal primaries in our{" "}
          <Link href="/weapons-gear" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Non-Lethal Weapons &amp; Gear Guide
          </Link>
          .
        </p>
      </section>

      {/* Top S-Rank Core Callout */}
      <section className="grid gap-3 md:grid-cols-2">
        <div
          className="space-y-2 rounded-2xl border p-4"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-accent)" }}
        >
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-accent)" }}>
            Best All-Purpose S-Rank Roster (4 AI Slots)
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <strong style={{ color: "var(--ap-text)" }}>Pacifier + Negotiator + Intimidator + Armorer</strong>. This quartet maximizes less-lethal morale damage and yell-to-surrender probability while doubling Heavy Ceramic durability for long firefights on Extreme maps.
          </p>
        </div>
        <div
          className="space-y-2 rounded-2xl border p-4"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-gold)" }}
        >
          <h2 className="text-sm font-semibold" style={{ color: "var(--ap-gold)" }}>
            Best CQB Stun-Lock Roster (Gas / Flash Heavy)
          </h2>
          <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
            <strong style={{ color: "var(--ap-text)" }}>Pacifier + Riot Control + Negotiator + Armorer</strong>. Extending Flashbang, Stinger, and CS Gas stun windows gives your team extra seconds to cuff multiple suspects in tight rooms.
          </p>
        </div>
      </section>

      {/* Complete 12-Trait Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Complete 12 Officer Traits Reference Table
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[680px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Trait</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Tier</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Role</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Effect</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>S-Rank Notes &amp; Stacking</th>
              </tr>
            </thead>
            <tbody>
              {OFFICER_TRAITS.map((t) => (
                <tr key={t.id} className="border-b last:border-b-0 align-top" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>{t.name}</td>
                  <td className="px-3 py-2.5 font-mono font-bold" style={{ color: t.tier === "S" ? "var(--ap-gold)" : "var(--ap-accent)" }}>
                    {t.tier}
                  </td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{t.category}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-text)" }}>{t.effect}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    <div>{t.sRankNotes}</div>
                    <div className="mt-1 text-[11px] opacity-80">{t.stacking}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/officer-traits" />
      <GuideFaq items={TRAIT_FAQS} />
    </div>
  );
}
