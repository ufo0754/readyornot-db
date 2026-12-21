import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { MISSIONS } from "@/lib/ron-data";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/s-rank-guide", {
  title: "Ready or Not S-Rank Guide — Scoring Rules, Penalties & Map Tiers",
  description:
    "Master Ready or Not S-Rank scoring: 35-point live arrests, unauthorized use-of-force traps, evidence bagging rules, and S-Rank difficulty tiers across all 32 official maps.",
});

const SCORING_RULES = [
  { metric: "Suspect Arrested Alive (Cuffed)", points: "+35 pts", note: "Mandatory for every suspect on the map to earn S-Rank." },
  { metric: "Suspect Incapacitated / Neutralized", points: "+5 pts", note: "Loses 30 points per suspect—automatically caps you at A+." },
  { metric: "Civilian Rescued & Restrained", points: "+35 pts", note: "All civilians must be secured unharmed." },
  { metric: "Dropped Weapon / Evidence Bagged", points: "+5 pts", note: "Every dropped firearm or knife must be bagged before ending." },
  { metric: "Hidden Soft Objective Reported", points: "+50 to +100 pts", note: "Unlisted on the tablet until found; required on 23 of 32 official maps." },
  { metric: "Officer Survived (No Incapacitation)", points: "Full Bonus", note: "Any incapacitated or killed officer prevents S-Rank." },
  { metric: "Unauthorized Use of Force / Friendly Fire", points: "-50 to -150 pts", note: "Single penalty instantly blocks S-Rank." },
];

const SRANK_FAQS: readonly FaqItem[] = [
  {
    q: "Can you get an S-Rank if a suspect is incapacitated by a Beanbag Shotgun?",
    a: "No. Even though the Beanbag Shotgun is a less-lethal weapon, a direct headshot can incapacitate a suspect, reducing their score from 35 points to 5 points and blocking S-Rank. Always aim center mass.",
  },
  {
    q: "What triggers an Unauthorized Use of Force penalty?",
    a: "Firing at a suspect who has already begun surrendering, shooting a civilian, or opening fire before shouting for compliance when a suspect has not raised their weapon toward your squad.",
  },
  {
    q: "How do I find the last dropped weapon on a huge map?",
    a: "Enable 'Highlight Weapons' in Accessibility settings so dropped firearms glow subtly on the floor, and use the 'Search and Secure' command once Bring Order to Chaos is complete so SWAT AI automatically sweeps and bags missed evidence.",
  },
  {
    q: "What do you unlock for S-Rank in Ready or Not?",
    a: "Clearing missions with an S-Rank unlocks exclusive cosmetics including tattoos (such as Duality, Carrier, and Fan Service), watches and bracelets (like the Flair Nite Watch for the A New America S-Rank good ending), alternative/secret ending rewards (such as the Devil tattoo and broken handcuffs), and category completion achievements.",
  },
  {
    q: "How do you beat Ironman Mode without losing officers?",
    a: "Run a strict non-lethal meta (Beanbag Shotgun center mass, TRPL pepperball pistol, M32A1 Flash Launcher, and Door Wedges), rotate stressed officers off the active roster to prevent breakdowns and negative traits, and keep manual save backups before high-risk maps like Greased Palms and Carriers of the Vine.",
  },
];

export default function SRankGuidePage() {
  const byTier = (tier: "Extreme" | "High" | "Medium" | "Low") =>
    MISSIONS.filter((m) => m.difficulty === tier);

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Ready or Not S-Rank Guide: Scoring Rules &amp; Penalty Traps
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          An S-Rank requires a flawless 100% score—every suspect arrested alive, every civilian safe, every dropped weapon bagged, and every hidden soft objective reported. Track your clears on the{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            32-Mission S-Rank Checklist
          </Link>{" "}
          and build a compliant squad in the{" "}
          <Link href="/loadout-builder" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Loadout Builder
          </Link>
          .
        </p>
      </section>

      {/* Scoring Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          S-Rank Point Breakdown
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[580px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Scoring Event</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Points</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>S-Rank Impact</th>
              </tr>
            </thead>
            <tbody>
              {SCORING_RULES.map((r) => (
                <tr key={r.metric} className="border-b last:border-b-0" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-3 py-2.5 font-medium" style={{ color: "var(--ap-text)" }}>{r.metric}</td>
                  <td className="px-3 py-2.5 font-mono font-semibold" style={{ color: "var(--ap-gold)" }}>{r.points}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Unauthorized Force Traps */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          5 Common Traps That Ruin S-Rank Runs
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            {
              title: "1. Beanbag Shotgun Headshots",
              body: "Beanbags knock out suspects in 1–2 torso hits, but a headshot can incapacitate them. Aim strictly for center mass and never issue Beanbags to SWAT AI.",
            },
            {
              title: "2. C2 Door Breaches",
              body: "Detonating C2 while a suspect or civilian stands right behind the door can incapacitate them. Stick to Optiwand + Lockpick/Ram + Flashbang or CS Gas.",
            },
            {
              title: "3. Over-Firing During Surrender Animations",
              body: "Once a suspect starts dropping their weapon, stop firing immediately. Extra shots during the kneel animation trigger Unauthorized Use of Force.",
            },
            {
              title: "4. Forgetting Hide and Seek Container Doors",
              body: "On Port Hokan, reporting the spider-marked yellow shipping container is only half the step—you must also close the container doors afterward or the objective stays incomplete.",
            },
            {
              title: "5. Unbagged Secondary Weapons",
              body: "Suspects who draw a pistol after dropping a primary rifle leave two weapons on the floor. Always command AI to Search and Secure after Bring Order to Chaos.",
            },
            {
              title: "6. Sidearm Auto-Switching on AI",
              body: "Remove all lethal pistol ammo from SWAT AI loadouts (set secondary mags to 0) so AI officers never switch to a lethal sidearm while reloading pepperballs.",
            },
          ].map((trap) => (
            <div
              key={trap.title}
              className="space-y-1.5 rounded-xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>{trap.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{trap.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Difficulty Tiers */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          All 32 Official Maps Ranked by S-Rank Difficulty
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Tackle Low and Medium maps first to unlock{" "}
          <Link href="/officer-traits" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Pacifier, Negotiator, Intimidator, and Armorer
          </Link>{" "}
          before attempting Extreme maps like Greased Palms or Leviathan.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {(["Extreme", "High", "Medium", "Low"] as const).map((tier) => (
            <div
              key={tier}
              className="space-y-2 rounded-xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ap-gold)" }}>
                {tier} Difficulty ({byTier(tier).length} Maps)
              </h3>
              <ul className="space-y-1 text-xs" style={{ color: "var(--ap-muted)" }}>
                {byTier(tier).map((m) => (
                  <li key={m.id}>
                    <strong style={{ color: "var(--ap-text)" }}>{m.name}</strong> ({m.location} · {m.pack})
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* S-Rank Cosmetics & Unlocks */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          S-Rank Cosmetics &amp; Unlocks (Tattoos &amp; Watches)
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Earning an S-Rank is more than a leaderboard badge—each flawless clear unlocks permanent customization items for your SWAT officer, plus completion achievements tied to clearing full mission categories at S-Rank.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            {
              title: "Signature S-Rank Tattoos",
              body: "Flawless mission clears unlock unique sleeve and arm tattoos—including Duality, Carrier, and Fan Service—so you can display your toughest S-Rank completions directly on your operator.",
            },
            {
              title: "Watches, Bracelets & Ending Unlocks",
              body: "Specific S-Rank and ending routes award wristwear cosmetics such as the Flair Nite Watch on the A New America S-Rank good ending, while alternative or secret endings unlock distinct cosmetics like the Devil tattoo and broken handcuffs.",
            },
            {
              title: "Category Completion Achievements",
              body: "Clearing every mission in the base campaign or a full DLC bracket with S-Rank contributes toward prestige completion achievements and reinforces mastery of every map's hidden soft objectives.",
            },
            {
              title: "Track Your Unlocks Per Map",
              body: "Pair your cosmetic grind with the S-Rank Checklist to ensure no hidden soft objective or secondary weapon slips through on multi-floor layouts before extracting.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="space-y-1.5 rounded-xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>{item.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Ironman Mode Survival & S-Rank Tips */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Ironman Mode Survival &amp; S-Rank Tips
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Ironman Mode turns Commander Mode into a single-life campaign where mistakes carry permanent consequences. Combine strict less-lethal discipline with careful roster management to reach the prestigious watch rewards intact.
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            {
              title: "Permadeath & Save-Wipe Stakes",
              body: "In Ironman Mode, AI officers who die are permanently gone, and dying yourself wipes the entire campaign save—so every breach must prioritize survival over speed.",
            },
            {
              title: "Prestigious Ironman Watch Rewards",
              body: "Completing the campaign under Ironman rules unlocks the coveted Fallen Officers Watch and Ruined Watch cosmetics—widely regarded as Ready or Not's toughest proof of mastery.",
            },
            {
              title: "Strict Non-Lethal Meta",
              body: "Anchor your loadout with the Beanbag Shotgun (torso shots only), TRPL pepperball sidearm, M32A1 Flash Launcher, and Door Wedges to seal flanks before entering open sightlines.",
            },
            {
              title: "Officer Stress Rotation",
              body: "Monitor squad morale after every mission and rotate stressed or anxious officers into therapy early. Preventing mental breakdowns avoids losing key passive traits mid-campaign.",
            },
            {
              title: "Manual Save-Backup Awareness",
              body: "Before launching notorious campaign killers like Greased Palms or Carriers of the Vine, many players keep aware of their local save directory so a freak crash or AI glitch does not erase hours of progress.",
            },
            {
              title: "Trait-First Squad Building",
              body: "Build a reliable defensive core using Armorer, Pacifier, Negotiator, and Intimidator from the Officer Traits guide so suspects surrender faster with fewer returned shots.",
            },
          ].map((tip) => (
            <div
              key={tip.title}
              className="space-y-1.5 rounded-xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ap-gold)" }}>{tip.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{tip.body}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideContext path="/s-rank-guide" />
      <GuideFaq items={SRANK_FAQS} />
    </div>
  );
}
