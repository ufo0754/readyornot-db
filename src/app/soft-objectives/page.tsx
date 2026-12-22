import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { MISSIONS } from "@/lib/ron-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/soft-objectives", {
  title: "Ready or Not Soft Objectives — All 32 Official Mission Locations",
  description:
    "Verified hidden soft objectives across all 32 official Ready or Not missions (18 Base Game + Home Invasion, Dark Waters, Boiling Point, The Fifth Gate & 2 Free Los Sueños Stories) so you never miss an S-Rank.",
});

const SOFT_OBJ_FAQS: readonly FaqItem[] = [
  {
    q: "How many Ready or Not missions have hidden soft objectives?",
    a: "23 of the 32 official missions have hidden soft objectives (11 in the Base Game, 2 in Home Invasion, 2 in Dark Waters, 3 in Boiling Point, 3 in The Fifth Gate, and 2 in Los Sueños Stories). The remaining 9 maps have none.",
  },
  {
    q: "Do soft objectives appear on the mission briefing tablet?",
    a: "No. Soft objectives are intentionally unlisted until you walk up to them and press the report key (F by default). Once reported, TOC confirms them and awards the bonus points.",
  },
  {
    q: "Why didn't the Hide and Seek shipping container soft objective count?",
    a: "On Hide and Seek (Port Hokan), after opening and reporting the yellow shipping container marked with a white spider, you must close the container doors again to finalize the objective.",
  },
];

export default function SoftObjectivesPage() {
  const withSoft = MISSIONS.filter((m) => m.softObjectives.length > 0);
  const withoutSoft = MISSIONS.filter((m) => m.softObjectives.length === 0);

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Ready or Not Soft Objectives — All 32 Official Missions
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Missing a single unlisted soft objective will cap a flawless run at A+. Use this verified reference covering the Base Game, all four paid DLC expansions (Home Invasion, Dark Waters, Boiling Point, and The Fifth Gate), and the free Los Sueños Stories update before pressing Page Up to end a mission, or check them off live on the{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Interactive 32-Mission S-Rank Checklist
          </Link>
          . Need full scoring rules? Read our{" "}
          <Link href="/s-rank-guide" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            S-Rank Scoring Guide
          </Link>
          .
        </p>
      </section>

      {/* Master Soft Objectives Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          {withSoft.length} Missions With Hidden Soft Objectives
        </h2>
        <div className="objective-table overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[660px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Mission</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Location &amp; Pack</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Count</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Exact Soft Objective Locations</th>
              </tr>
            </thead>
            <tbody>
              {withSoft.map((m) => (
                <tr key={m.id} className="border-b last:border-b-0 align-top" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>
                    #{m.number} {m.name}
                  </td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>
                    {m.location} ({m.pack})
                  </td>
                  <td className="px-3 py-2.5 font-mono font-semibold" style={{ color: "var(--ap-gold)" }}>
                    {m.softObjectives.length}
                  </td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-text)" }}>
                    <ul className="list-disc space-y-1 pl-4">
                      {m.softObjectives.map((obj) => (
                        <li key={obj}>{obj}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Maps With Zero Soft Objectives */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          9 Missions With No Soft Objectives
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          You do not need to hunt for hidden report prompts on these 9 maps—focus purely on primary objectives, live arrests, and bagging dropped weapons. For DLC routing, see our{" "}
          <Link href="/dlc-missions" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            DLC Missions Guide
          </Link>
          .
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {withoutSoft.map((m) => (
            <div
              key={m.id}
              className="rounded-xl border p-3 text-xs"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <div className="font-semibold" style={{ color: "var(--ap-text)" }}>
                #{m.number} {m.name}
              </div>
              <div style={{ color: "var(--ap-muted)" }}>
                {m.location} · {m.pack}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The Fifth Gate DLC (v1.6) Spawn Breakdown */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          The Fifth Gate DLC (v1.6) — Random Spawn Quick Reference
        </h2>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Community-verified spawn points for the three missions added in RoN v1.6 (Dec 3, 2026). Hold your tablet/multi-tool button during sweeps to confirm every &ldquo;Report to TOC&rdquo; prompt clears before extracting.
        </p>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[540px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Mission</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Count</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Where to Check (Including Random Spawns)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>Overdrive</td>
                <td className="px-3 py-2.5 font-mono font-semibold" style={{ color: "var(--ap-gold)" }}>3</td>
                <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>
                  <strong style={{ color: "var(--ap-text)" }}>Illegal Weapons:</strong> garage locker or 2F red-X locker. <strong style={{ color: "var(--ap-text)" }}>Dead Body:</strong> stage or garage. <strong style={{ color: "var(--ap-text)" }}>Chapter President:</strong> biker with long beard, bandana &amp; sunglasses—take alive for S-Rank.
                </td>
              </tr>
              <tr className="border-b" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>No Reservations</td>
                <td className="px-3 py-2.5 font-mono font-semibold" style={{ color: "var(--ap-gold)" }}>1</td>
                <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>
                  <strong style={{ color: "var(--ap-text)" }}>Weapons:</strong> basement security room near the stairs (often marked with a red X).
                </td>
              </tr>
              <tr>
                <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>Exodus</td>
                <td className="px-3 py-2.5 font-mono font-semibold" style={{ color: "var(--ap-gold)" }}>2</td>
                <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>
                  <strong style={{ color: "var(--ap-text)" }}>Shipping Manifest:</strong> ground depot, 2F admin room, or crates near 2F office. <strong style={{ color: "var(--ap-text)" }}>Hidden Cache:</strong> locate and report <strong>both</strong> caches inside the 2F office.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <GuideContext path="/soft-objectives" />
      <GuideFaq items={SOFT_OBJ_FAQS} />
    </div>
  );
}
