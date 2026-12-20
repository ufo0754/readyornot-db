import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/mods-fixes", {
  title: "Ready or Not Mods, Co-op Fixes & FPS Optimization Guide",
  description:
    "Fix Ready or Not DX12 stutters, Unreal Engine shader lag, co-op checksum mismatch errors, and explore popular Nexus Mods for tactical realism and QoL.",
});

const MODS_FAQS: readonly FaqItem[] = [
  {
    q: "Should I run Ready or Not in DirectX 11 or DirectX 12?",
    a: "Try DirectX 12 first if you have a modern GPU (RTX 30/40 series or RX 6000/7000+) for higher average FPS once shaders compile. If you experience persistent hitching or crashes, switch to DirectX 11 via the Steam launch prompt for steadier frame pacing.",
  },
  {
    q: "Why can't my friends join my modded Ready or Not co-op lobby?",
    a: "Enable 'Disable Server-Side Checksum' in Gameplay Options so minor client-side cosmetic mods do not block friends, and make sure everyone removes outdated .pak files after major DLC updates.",
  },
  {
    q: "Do mods disable S-Rank unlocks or achievements?",
    a: "Cosmetic and gameplay .pak mods still allow you to complete missions, though modded runs display an 'Unofficial Score' tag on the post-mission screen. Remove mods temporarily if you want clean vanilla leaderboard records.",
  },
];

export default function ModsFixesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Essential Ready or Not Nexus Mods, Co-op Fixes &amp; FPS Guide
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Smooth frame pacing and clean co-op connections make a huge difference when clearing tight CQB rooms. Once your performance is dialed in, jump back to the{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            32-Mission S-Rank Checklist
          </Link>{" "}
          or test a co-op squad setup in our{" "}
          <Link href="/loadout-builder" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Loadout Builder &amp; Randomizer
          </Link>
          .
        </p>
      </section>

      {/* FPS & Stutter Fixes */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Top 4 FPS &amp; Stutter Optimization Fixes
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          {[
            {
              title: "1. Clear Shader Cache After Major Updates",
              body: "After Home Invasion, Dark Waters, Boiling Point, or The Fifth Gate updates, stale Unreal Engine shaders cause heavy stutters. Launch in Safe Mode or clear your GPU driver shader cache and let each map compile once.",
            },
            {
              title: "2. Switch DX11 vs. DX12 Intentionally",
              body: "DX12 unlocks better multi-core CPU scaling on newer rigs, while DX11 often eliminates traversal stutters on mid-range GPUs. Test both in the HQ firing range and Greased Palms.",
            },
            {
              title: "3. Lower Mirror & PiP Scope Resolution",
              body: "Picture-in-Picture (PiP) optics and Optiwand feeds render a second camera pass. Setting Optiwand FPS to 30–60 and lowering Shadow Quality from Epic to High recovers 15–25% FPS.",
            },
            {
              title: "4. Enable DLSS / FSR Quality Mode",
              body: "Use DLSS Quality or FSR 2 Quality for sharper edges than native TAA with a strong frame-rate lift on demanding maps like Neon Tomb and Mirage at Sea.",
            },
          ].map((fix) => (
            <div
              key={fix.title}
              className="space-y-1.5 rounded-xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>{fix.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{fix.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Mod Categories */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Popular Nexus Mods Categories (Safe Installation Tips)
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[600px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Mod Category</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>What It Improves</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Co-op Compatibility</th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  cat: "AI Behavior Overhauls (e.g., No Crack for AI)",
                  what: "Rebalances suspect reaction times, wallbang accuracy, and morale thresholds for grounded pacing.",
                  coop: "Host-only in most cases; verify version after DLC patches.",
                },
                {
                  cat: "Gunfighter & Gear QoL Packs",
                  what: "Expands slot counts, improves ADS ergonomics, and adds tactical flashlight beam tweaks.",
                  coop: "All players should match versions or disable server-side checksum.",
                },
                {
                  cat: "Custom Maps & Remasters",
                  what: "Adds community-built SWAT scenarios and classic tactical shooter map recreations.",
                  coop: "Every player in the lobby must install the exact same map .pak file.",
                },
                {
                  cat: "HUD & Accessibility Tweaks",
                  what: "Cleaner compass markers, clearer evidence highlights, and minimalist tactical overlays.",
                  coop: "Client-side only (safe with checksum disabled).",
                },
              ].map((row) => (
                <tr key={row.cat} className="border-b last:border-b-0" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>{row.cat}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{row.what}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-gold)" }}>{row.coop}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Note: Always install Nexus Mods manually into <code>ReadyOrNot/Content/Paks</code> rather than mixing in-game mod.io subscriptions with manual .pak files, and delete old .pak files after major{" "}
          <Link href="/dlc-missions" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            DLC updates
          </Link>{" "}
          to prevent startup crashes.
        </p>
        <div
          className="space-y-1.5 rounded-xl border p-4 text-xs leading-relaxed"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
        >
          <p className="font-semibold" style={{ color: "var(--ap-gold)" }}>
            Crossplay Warning: PC Mods Lock Out PS5 &amp; Xbox Series X|S Players
          </p>
          <p style={{ color: "var(--ap-muted)" }}>
            Even with Server-Side Checksum disabled, a PC host running <strong>any active mods</strong> will trigger mismatch errors that block PS5 and Xbox Series X|S teammates from joining. Remove all mods cleanly before hosting cross-platform lobbies—see our{" "}
            <Link href="/crossplay-console-updates" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
              Console Crossplay &amp; 2026 Updates Guide
            </Link>{" "}
            for full EOS troubleshooting steps.
          </p>
        </div>
      </section>

      <GuideContext path="/mods-fixes" />
      <GuideFaq items={MODS_FAQS} />
    </div>
  );
}
