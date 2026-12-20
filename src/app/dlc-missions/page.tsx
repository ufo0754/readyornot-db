import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { MISSIONS } from "@/lib/ron-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/dlc-missions", {
  title: "Ready or Not DLC Missions Guide — Home Invasion & Dark Waters S-Rank",
  description:
    "Complete tactical strategies and hidden soft objectives for Ready or Not Home Invasion (Dorms, Narcos, Lawmaker) and Dark Waters (Mirage at Sea, Leviathan, 3 Letter Triad).",
});

const DLC_FAQS: readonly FaqItem[] = [
  {
    q: "Which DLC missions have hidden soft objectives?",
    a: "Four of the six DLC missions have soft objectives: Dorms (1) and Narcos (3) in Home Invasion, plus Mirage at Sea (2) and Leviathan (1) in Dark Waters. Lawmaker and 3 Letter Triad have none.",
  },
  {
    q: "Where is the Leviathan soft objective on the oil rig?",
    a: "Head to the 3rd-deck control room and interact with the flashing red Rig Drill Shutdown button. Report/activate it before calling in mission completion.",
  },
  {
    q: "Do all co-op players need to own Home Invasion or Dark Waters to play DLC maps?",
    a: "Only the lobby host needs to own the DLC packs to launch Home Invasion or Dark Waters missions in multiplayer co-op—friends without the DLC can join the host's lobby.",
  },
];

export default function DlcMissionsPage() {
  const homeInvasion = MISSIONS.filter((m) => m.pack === "Home Invasion");
  const darkWaters = MISSIONS.filter((m) => m.pack === "Dark Waters");

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Home Invasion &amp; Dark Waters DLC Missions Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Both Ready or Not DLC expansions introduce distinct tactical challenges—tight storm-damaged urban neighborhoods in Home Invasion and open maritime decks in Dark Waters. Track all 6 DLC clears on our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            24-Map S-Rank Checklist
          </Link>{" "}
          or review every unlisted report prompt in the{" "}
          <Link href="/soft-objectives" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Soft Objectives Master Table
          </Link>
          .
        </p>
      </section>

      {/* Home Invasion */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
            DLC 1: Home Invasion (3 Missions · 4 Soft Objectives)
          </h2>
          <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
            Focused on residential CQB, multi-house yards, and roaming suspects. Door wedges and CS Gas dominate Dorms and Lawmaker, while Narcos demands careful street-side cover.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {homeInvasion.map((m) => (
            <article
              key={m.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
                    #{m.number} {m.name}
                  </h3>
                  <span className="text-[11px] font-semibold" style={{ color: "var(--ap-gold)" }}>
                    {m.difficulty}
                  </span>
                </div>
                <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
                  Location: {m.location}
                </p>
                <div className="space-y-1 text-xs">
                  <div className="font-semibold" style={{ color: "var(--ap-accent)" }}>
                    Soft Objectives ({m.softObjectives.length})
                  </div>
                  {m.softObjectives.length > 0 ? (
                    <ul className="list-disc space-y-1 pl-4" style={{ color: "var(--ap-text)" }}>
                      {m.softObjectives.map((obj) => (
                        <li key={obj}>{obj}</li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ color: "var(--ap-muted)" }}>None on this map.</p>
                  )}
                </div>
              </div>
              <p className="border-t pt-2.5 text-xs leading-relaxed" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <strong style={{ color: "var(--ap-text)" }}>Strategy:</strong> {m.sRankTip}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Dark Waters */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
            DLC 2: Dark Waters (3 Missions · 3 Soft Objectives)
          </h2>
          <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
            Maritime high-threat operations with armored suspects and long deck sightlines. Bring Heavy Ceramic armor with{" "}
            <Link href="/officer-traits" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
              Armorer and Pacifier
            </Link>{" "}
            plus M32A1 Flash Launchers on AI squadmates.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {darkWaters.map((m) => (
            <article
              key={m.id}
              className="flex flex-col justify-between gap-3 rounded-2xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
                    #{m.number} {m.name}
                  </h3>
                  <span className="text-[11px] font-semibold" style={{ color: "var(--ap-gold)" }}>
                    {m.difficulty}
                  </span>
                </div>
                <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
                  Location: {m.location}
                </p>
                <div className="space-y-1 text-xs">
                  <div className="font-semibold" style={{ color: "var(--ap-accent)" }}>
                    Soft Objectives ({m.softObjectives.length})
                  </div>
                  {m.softObjectives.length > 0 ? (
                    <ul className="list-disc space-y-1 pl-4" style={{ color: "var(--ap-text)" }}>
                      {m.softObjectives.map((obj) => (
                        <li key={obj}>{obj}</li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ color: "var(--ap-muted)" }}>None on this map.</p>
                  )}
                </div>
              </div>
              <p className="border-t pt-2.5 text-xs leading-relaxed" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <strong style={{ color: "var(--ap-text)" }}>Strategy:</strong> {m.sRankTip}
              </p>
            </article>
          ))}
        </div>
      </section>

      <GuideContext path="/dlc-missions" />
      <GuideFaq items={DLC_FAQS} />
    </div>
  );
}
