import Link from "next/link";
import { ArrowRight, ShieldCheck, Sliders } from "lucide-react";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";
import { MISSIONS } from "@/lib/ron-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";
import { MissionChecklistClient } from "@/components/MissionChecklistClient";

export const metadata = pageMetadata("/", {
  title: SITE_CONFIG.fullName,
  description: SITE_CONFIG.description,
});

const HOME_FAQS: readonly FaqItem[] = [
  {
    q: "Which missions are included in this Ready or Not checklist?",
    a: "This checklist tracks all 32 official missions: 18 in the Base Game, 3 in Home Invasion (Dorms, Narcos, Lawmaker), 3 in Dark Waters (Mirage at Sea, Leviathan, 3 Letter Triad), 3 in Boiling Point (No Good Deed, All Gods Burn, A New America), 3 in The Fifth Gate (Overdrive, No Reservations, Exodus), and 2 in the free Los Sueños Stories update (Hunger Strike, Stolen Valor).",
  },
  {
    q: "Does this S-Rank checklist save my progress?",
    a: "Yes. Every S-Rank mission checkbox and hidden soft objective checkmark is stored automatically in your browser's localStorage under the key ron_srank_v1—no account required.",
  },
  {
    q: "Why did I get an A+ instead of an S-Rank with zero penalties?",
    a: "The two most common causes are missing a hidden soft objective (23 of the 32 official maps have them) or incapacitating a suspect instead of arresting them alive (5 points vs. 35 points). Also double-check that every dropped weapon was bagged.",
  },
  {
    q: "Which maps have the most hidden soft objectives?",
    a: "Hide and Seek (Port Hokan) has 4 soft objectives—including two spider-marked yellow shipping containers whose doors you must close after reporting—followed by Narcos (Home Invasion) and Overdrive (The Fifth Gate) with 3 soft objectives each, plus All Gods Burn (Boiling Point) with 4 rigged bank bombs and the 2F Boardroom laptop.",
  },
];

export default function HomePage() {
  const toolSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${SITE_CONFIG.url}/#tool`,
    name: "Ready or Not 32-Mission S-Rank & Soft Objectives Checklist",
    url: `${SITE_CONFIG.url}/`,
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(toolSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
          <ShieldCheck className="h-4 w-4" />
          <span>32 Official Missions · 18 Base + 4 Paid DLCs + 2 Free Los Sueños Stories</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: "var(--ap-text)" }}>
          Ready or Not S-Rank Checklist &amp; Soft Objectives Tracker
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed sm:text-base" style={{ color: "var(--ap-muted)" }}>
          Check off all 32 official missions (18 Base Game + Home Invasion, Dark Waters, Boiling Point, The Fifth Gate &amp; 2 Free Los Sueños Stories) and hidden soft objectives as you grind S-Ranks in Commander Mode or Co-op. Need a full 5-officer non-lethal squad setup or a fun challenge roll? Jump straight into our{" "}
          <Link href="/loadout-builder" className="font-medium underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            SWAT Loadout Builder &amp; Randomizer
          </Link>
          .
        </p>

        {/* Quick Action Strip */}
        <div className="flex flex-wrap gap-2.5 pt-1">
          <Link
            href="/loadout-builder"
            className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: "var(--ap-accent)" }}
          >
            <Sliders className="h-4 w-4" />
            Open Loadout Builder &amp; Randomizer
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href="/s-rank-guide"
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:opacity-85"
            style={{
              borderColor: "var(--ap-border)",
              backgroundColor: "var(--ap-surface)",
              color: "var(--ap-text)",
            }}
          >
            S-Rank Scoring Rules
          </Link>
          <Link
            href="/officer-traits"
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:opacity-85"
            style={{
              borderColor: "var(--ap-border)",
              backgroundColor: "var(--ap-surface)",
              color: "var(--ap-text)",
            }}
          >
            12 Officer Traits Tier List
          </Link>
          <Link
            href="/crossplay-console-updates"
            className="inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition hover:opacity-85"
            style={{
              borderColor: "var(--ap-border)",
              backgroundColor: "var(--ap-surface)",
              color: "var(--ap-text)",
            }}
          >
            Crossplay &amp; 2026 Updates
          </Link>
        </div>
      </section>

      {/* Interactive Checklist */}
      <MissionChecklistClient />

      {/* SSR Plain-HTML Reference Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          All 32 Official Ready or Not Missions — Quick Reference Table
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Use this index to verify mission order, DLC packs, free Los Sueños Stories maps, S-Rank difficulty, and soft objective counts across all 32 operations. For detailed room-by-room callouts, see the{" "}
          <Link href="/soft-objectives" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Soft Objectives Master Guide
          </Link>{" "}
          and our{" "}
          <Link href="/dlc-missions" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            DLC &amp; Los Sueños Stories Missions Guide
          </Link>
          .
        </p>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[640px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>#</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Mission</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Location</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Pack</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Difficulty</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Soft Objs</th>
              </tr>
            </thead>
            <tbody>
              {MISSIONS.map((m) => (
                <tr key={m.id} className="border-b last:border-b-0" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-3 py-2 font-mono" style={{ color: "var(--ap-muted)" }}>{m.number}</td>
                  <td className="px-3 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{m.name}</td>
                  <td className="px-3 py-2" style={{ color: "var(--ap-muted)" }}>{m.location}</td>
                  <td className="px-3 py-2" style={{ color: "var(--ap-muted)" }}>{m.pack}</td>
                  <td className="px-3 py-2 font-medium" style={{ color: "var(--ap-text)" }}>{m.difficulty}</td>
                  <td className="px-3 py-2" style={{ color: m.softObjectives.length > 0 ? "var(--ap-gold)" : "var(--ap-muted)" }}>
                    {m.softObjectives.length > 0 ? `${m.softObjectives.length}` : "None"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/" />
      <GuideFaq items={HOME_FAQS} />
    </div>
  );
}
