import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { MISSIONS } from "@/lib/ron-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/soft-objectives", {
  title: "Ready or Not Soft Objectives — 27 Base & Paid DLC Mission Locations",
  description:
    "Verified hidden soft objectives across 27 Base & Paid DLC Ready or Not missions (Base Game + Home Invasion, Dark Waters & Boiling Point) so you never miss an S-Rank.",
});

const SOFT_OBJ_FAQS: readonly FaqItem[] = [
  {
    q: "How many tracked Ready or Not missions have hidden soft objectives?",
    a: "18 of the 27 Base & Paid DLC missions have hidden soft objectives (11 in the Base Game, 2 in Home Invasion, 2 in Dark Waters, and 3 in Boiling Point). The remaining 9 tracked maps have none.",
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
          Ready or Not Soft Objectives — 27 Base &amp; Paid DLC Missions
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Missing a single unlisted soft objective will cap a flawless run at A+. Use this verified reference covering the Base Game plus Home Invasion, Dark Waters, and Boiling Point before pressing Page Up to end a mission, or check them off live on the{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Interactive 27-Mission S-Rank Checklist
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
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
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

      <GuideContext path="/soft-objectives" />
      <GuideFaq items={SOFT_OBJ_FAQS} />
    </div>
  );
}
