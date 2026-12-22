import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/weapons-gear", {
  title: "Ready or Not Non-Lethal Weapons & Gear Guide (Beanbag vs VPL-25 vs M32A1)",
  description:
    "Compare the Beanbag Shotgun, VPL-25 Pepperball Rifle, M32A1 Flash Launcher, Heavy Ceramic armor, Gas Masks, Door Wedges, and Optiwand for S-Rank SWAT loadouts.",
});

const WEAPON_COMPARISON = [
  {
    name: "Beanbag Shotgun",
    bestUser: "Player Only",
    stunSpeed: "Instant (1–2 torso shots)",
    ammo: "Pump-action shells",
    risk: "Headshots can incapacitate suspects and break S-Rank.",
    verdict: "Highest instant stopping power in player hands; aim strictly center mass.",
  },
  {
    name: "VPL-25 Pepperball Rifle",
    bestUser: "Player & SWAT AI",
    stunSpeed: "Fast (3–5 hits + AoE cloud)",
    ammo: "High-capacity mag",
    risk: "Zero accidental lethality; slightly slower against gas-masked hostiles.",
    verdict: "Safest all-round S-Rank rifle, especially paired with Pacifier.",
  },
  {
    name: "M32A1 Flash Launcher",
    bestUser: "SWAT AI / Breacher",
    stunSpeed: "Instant room-wide stun",
    ammo: "6-round rotary cylinder",
    risk: "Requires Anti-Flash Goggles on squadmates to prevent self-blinding.",
    verdict: "Unmatched room clearing for AI officers on Extreme and Dark Waters maps.",
  },
  {
    name: "TRPL Pepperball Pistol (Secondary)",
    bestUser: "Player & SWAT AI",
    stunSpeed: "Fast (3–4 torso hits + pepper cloud)",
    ammo: "Compact pepperball mag",
    risk: "Short effective range; ineffective against gas-masked suspects.",
    verdict: "Top less-lethal sidearm from Los Sueños Stories—keeps your S-Rank safe when your primary runs dry.",
  },
];

const GEAR_FAQS: readonly FaqItem[] = [
  {
    q: "Should I pick CS Gas or Flashbangs for S-Rank runs?",
    a: "CS Gas excels in small-to-medium residential rooms (Ends of the Earth, Twisted Nerve, Dorms) when your entire squad wears Gas Masks. Flashbangs are faster and safer on large open maps or dark tunnels (Greased Palms, Rust Belt, Leviathan) paired with Anti-Flash Goggles.",
  },
  {
    q: "Why are Door Wedges considered mandatory on high-difficulty maps?",
    a: "SWAT AI and suspects actively flank through unlocked side doors. Wedging behind you turns chaotic multi-entry maps like Ides of March, Sinuous Trail, and Relapse into controlled one-way hallways.",
  },
  {
    q: "Is the Optiwand worth giving up a Ballistic Shield or M320?",
    a: "Yes for the squad lead. The Optiwand reveals explosive door tripwires, suspect positions, and hostages before you ever touch the doorknob. Let your AI officers carry M320s, Shields, and Rams.",
  },
];

export default function WeaponsGearPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Non-Lethal Weapons, Armor &amp; Tactical Gear Comparison
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Choosing the right less-lethal primary and utility kit separates effortless S-Ranks from frustrating restarts. Once you pick your favorites below, assemble your 5-officer squad in the{" "}
          <Link href="/loadout-builder" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            SWAT Loadout Builder
          </Link>{" "}
          and double-check{" "}
          <Link href="/s-rank-guide" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            S-Rank Scoring &amp; Penalty Rules
          </Link>
          .
        </p>
      </section>

      {/* Primary Comparison Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Beanbag Shotgun vs. VPL-25 Pepperball vs. M32A1 Flash Launcher
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[660px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Weapon</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Best User</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Stun Speed</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Key Risk / Watchout</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>S-Rank Verdict</th>
              </tr>
            </thead>
            <tbody>
              {WEAPON_COMPARISON.map((w) => (
                <tr key={w.name} className="border-b last:border-b-0 align-top" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>{w.name}</td>
                  <td className="px-3 py-2.5 font-medium" style={{ color: "var(--ap-gold)" }}>{w.bestUser}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-text)" }}>{w.stunSpeed}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{w.risk}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{w.verdict}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Looking for the newer <strong>Los Sueños Stories</strong> arsenal? Alongside the <strong>TRPL Pepperball Pistol</strong> and <strong>M32A1</strong> rotary launcher above, the free update also added the magazine-fed <strong>590M</strong> shotgun and <strong>MK-V .50 AE</strong> sidearm for lethal clears. In <strong>RoN v1.6 &ldquo;The Fifth Gate&rdquo;</strong> (Dec 3, 2026), VOID added the <strong>Vector-45</strong>, <strong>Genesis Arms G-12</strong> shotguns, and tactical flashbang shotguns—though the Beanbag Shotgun and M32A1 Flash Launcher remain the safest non-lethal staples for S-Rank runs. See the full breakdown on our{" "}
          <Link href="/crossplay-console-updates" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Console Crossplay &amp; 2026 Updates Guide
          </Link>
          .
        </p>
      </section>

      {/* Armor & Utility Grid */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Essential Armor, Headgear &amp; Utility Picks
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            {
              title: "Heavy Ceramic Armor (Full Coverage)",
              desc: "Blocks high-caliber rifle rounds without steel spalling damage. Pair with the Armorer officer trait to double plate durability across long maps like Hide and Seek and Leviathan.",
            },
            {
              title: "Gas Mask vs. Anti-Flash Goggles",
              desc: "Match your squad's headgear to their grenades. Gas Masks grant full immunity to CS Gas and pepperball clouds; Anti-Flash Goggles prevent blinding from Flashbangs and M32A1 rounds.",
            },
            {
              title: "Door Wedges",
              desc: "Carry 2–4 wedges across the squad on every map. Locking rear doors and stairwell connectors eliminates unpredictable backstabs while you clear room by room.",
            },
            {
              title: "Optiwand / Mirrorgun",
              desc: "Mandatory on trap-heavy maps (A Lethal Obsession, Ides of March, Sins of the Father). Peek under every closed door to spot tripwires and armed suspects before breaching.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="space-y-1.5 rounded-xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>{item.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideContext path="/weapons-gear" />
      <GuideFaq items={GEAR_FAQS} />
    </div>
  );
}
