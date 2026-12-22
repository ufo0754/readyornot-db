import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { MISSIONS } from "@/lib/ron-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/dlc-missions", {
  title: "Ready or Not DLC Missions Guide — All 4 Paid DLCs & Los Sueños Stories",
  description:
    "Tactical strategies and hidden soft objectives for all four Ready or Not paid DLC expansions (Home Invasion, Dark Waters, Boiling Point, The Fifth Gate) plus the free Los Sueños Stories update (Hunger Strike, Stolen Valor).",
});

const DLC_FAQS: readonly FaqItem[] = [
  {
    q: "Which DLC and free update missions have hidden soft objectives?",
    a: "Twelve of the 14 post-launch missions have hidden soft objectives: Dorms (1) and Narcos (3) in Home Invasion; Mirage at Sea (2) and Leviathan (1) in Dark Waters; No Good Deed (1), All Gods Burn (2 soft objective groups), and A New America (1) in Boiling Point; Overdrive (3), No Reservations (1), and Exodus (2) in The Fifth Gate; plus Hunger Strike (2) and Stolen Valor (1) in the free Los Sueños Stories update. Only Lawmaker and 3 Letter Triad have none.",
  },
  {
    q: "Where are The Fifth Gate DLC soft objectives?",
    a: "In Overdrive, report Illegal Weapons (random spawn: garage locker or 2F locker in the red-X room), report the Scene / Body (random spawn: stage or garage), and locate & secure the Chapter President. In No Reservations, report Weapons in the Basement Security Room near the stairs (marked with a red X). In Exodus, report the Shipping Manifest (ground-level depot, 2F admin room, or 2F crates near office) and report both Hidden Caches inside the 2F Office.",
  },
  {
    q: "Where are the Boiling Point DLC soft objectives?",
    a: "In No Good Deed, report the Chemical Weapons Cargo inside the Funtime Arcade area. In All Gods Burn, follow the red cables from the elevator shafts (bomb spawn locations can vary across runs) to defuse/report all 4 Bombs, and report the Suspicious Laptop in the 2F Conference Room / Boardroom. In A New America, locate and activate the Radio Jammer on 3F (spawns in Room 2104 Press Room, Room 2108 Council Chamber, or Room 2110 Conference Room).",
  },
  {
    q: "Do all co-op players need to own the paid DLC packs to play DLC maps?",
    a: "Only the lobby host needs to own Home Invasion, Dark Waters, Boiling Point, or The Fifth Gate to launch those paid DLC missions in multiplayer co-op—friends without the DLC can join the host's lobby. Los Sueños Stories (Hunger Strike and Stolen Valor) is a free update for all players.",
  },
];

export default function DlcMissionsPage() {
  const homeInvasion = MISSIONS.filter((m) => m.pack === "Home Invasion");
  const darkWaters = MISSIONS.filter((m) => m.pack === "Dark Waters");
  const boilingPoint = MISSIONS.filter((m) => m.pack === "Boiling Point");
  const theFifthGate = MISSIONS.filter((m) => m.pack === "The Fifth Gate");
  const losSuenosStories = MISSIONS.filter((m) => m.pack === "Los Sueños Stories");

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Ready or Not DLC Missions Guide — All 4 Paid DLCs &amp; Los Sueños Stories
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Ready or Not&apos;s four paid DLC expansions (Home Invasion, Dark Waters, Boiling Point, and The Fifth Gate) plus the free Los Sueños Stories update add 14 post-launch operations alongside the 18 base missions. Track all 32 official clears on our{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            32-Mission S-Rank Checklist
          </Link>{" "}
          or review every unlisted report prompt in the{" "}
          <Link href="/soft-objectives" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Soft Objectives Master Table
          </Link>
          . Following the 2027 spin-off reveal? Read our{" "}
          <Link href="/warrants-spinoff" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Warrants: A Ready or Not Story Guide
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

      {/* Boiling Point */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
              DLC 3: Boiling Point (3 Missions · 4 Soft Objective Entries)
            </h2>
            <a
              href="https://store.steampowered.com/app/4224910/Ready_or_Not_Boiling_Point/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium underline underline-offset-2"
              style={{ color: "var(--ap-accent)" }}
            >
              Boiling Point on Steam →
            </a>
          </div>
          <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
            Three escalating crisis operations featuring chemical cargo containment, multi-floor bank bomb defusal, and 3F radio-jammer sweeps. All three missions include mandatory hidden soft objectives for S-Rank.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {boilingPoint.map((m) => (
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

      {/* The Fifth Gate */}
      <section className="space-y-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
              DLC 4: The Fifth Gate (3 Missions · 6 Soft Objectives)
            </h2>
            <a
              href="https://store.steampowered.com/app/5354180/Ready_or_Not_The_Fifth_Gate/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium underline underline-offset-2"
              style={{ color: "var(--ap-accent)" }}
            >
              The Fifth Gate on Steam →
            </a>
          </div>
          <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
            Released December 3, 2026 ($9.99) alongside RoN v1.6. Adds Overdrive, No Reservations, and Exodus—all three missions feature mandatory hidden soft objectives, including randomized weapon/evidence spawns that must be checked before extracting.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {theFifthGate.map((m) => (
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
                  <ul className="list-disc space-y-1 pl-4" style={{ color: "var(--ap-text)" }}>
                    {m.softObjectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="border-t pt-2.5 text-xs leading-relaxed" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <strong style={{ color: "var(--ap-text)" }}>Strategy:</strong> {m.sRankTip}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Los Sueños Stories (Free Update) */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
            Los Sueños Stories (Free Update — 2 Missions · 3 Soft Objectives)
          </h2>
          <p className="text-sm" style={{ color: "var(--ap-muted)" }}>
            Free content update included for all Ready or Not owners across PC, PS5, and Xbox Series X|S. Adds Hunger Strike and Stolen Valor, both of which include hidden soft objectives required for an S-Rank clear.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {losSuenosStories.map((m) => (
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
                  <ul className="list-disc space-y-1 pl-4" style={{ color: "var(--ap-text)" }}>
                    {m.softObjectives.map((obj) => (
                      <li key={obj}>{obj}</li>
                    ))}
                  </ul>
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
