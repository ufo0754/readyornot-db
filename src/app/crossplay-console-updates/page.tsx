import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/crossplay-console-updates", {
  title: "Ready or Not Console Crossplay, Los Sueños Stories & 2026 Updates (v1.6 + Warrants)",
  description:
    "Verified 2026 Ready or Not updates: PS5 & Xbox Series X|S EOS crossplay setup, PC mod lockout fixes, Los Sueños Stories gear (TRPL, M32A1, 590M, MK-V), v1.6 The Fifth Gate, and Warrants.",
});

const CROSSPLAY_TROUBLESHOOTING = [
  {
    symptom: "Console players get version / mod mismatch errors joining a PC host",
    cause: "PC host has one or more active .pak or mod.io mods installed (even cosmetic mods).",
    fix: "PC host must cleanly remove all mods from ReadyOrNot/Content/Paks, launch in Safe Mode or vanilla mode, and restart the lobby before inviting PS5 or Xbox Series X|S players.",
  },
  {
    symptom: "Friends on PS5 or Xbox do not appear in the in-game invite list",
    cause: "Crossplay toggle is disabled or players are relying on platform-only friends lists without EOS linking.",
    fix: "Enable Crossplay in Gameplay Options on every platform. Basic crossplay works without an Epic account, while optional Epic Games account linking unlocks the EOS friends overlay for direct cross-platform invites.",
  },
  {
    symptom: "Lobby disconnects or infinite loading after v1.6.1 patch",
    cause: "Mixed client builds between Steam/Epic PC and console storefronts, or stale Unreal Engine shaders.",
    fix: "Verify every player has updated to the latest v1.6 'The Fifth Gate' (v1.6.1) build and clear the PC shader cache if map loads stall.",
  },
  {
    symptom: "Voice chat cuts out between PC and console teammates",
    cause: "Console party chat overriding in-game proximity / radio VOIP or strict NAT routing.",
    fix: "Switch console audio priority to Game Chat, verify push-to-talk / open-mic bindings, and use the in-game radio channel for cross-platform callouts.",
  },
];

const LOS_SUENOS_GEAR = [
  {
    name: "TRPL Pepperball Pistol",
    slot: "Less-Lethal Secondary",
    role: "Compact pepperball sidearm that lets S-Rank runners keep a non-lethal backup without burning primary ammo or risking accidental lethal sidearm shots.",
  },
  {
    name: "M32A1 Rotary Grenade Launcher",
    slot: "Tactical / Less-Lethal Primary",
    role: "Six-round rotary launcher capable of saturating multi-angle rooms with flash or CS rounds—especially effective on SWAT AI breachers.",
  },
  {
    name: "590M Magazine-Fed Shotgun",
    slot: "Lethal Primary Shotgun",
    role: "Detachable box-magazine 12-gauge shotgun offering rapid reloads compared to tube-fed pump shotguns during sustained close-quarters fights.",
  },
  {
    name: "MK-V .50 AE Pistol",
    slot: "Heavy Sidearm",
    role: "High-caliber .50 AE handgun built for maximum single-shot stopping power against armored suspects in lethal runs.",
  },
];

const CROSSPLAY_FAQS: readonly FaqItem[] = [
  {
    q: "Do I need an Epic Games account to use Ready or Not crossplay on PC, PS5, and Xbox Series X|S?",
    a: "No. Basic crossplay across PC (Steam and Epic Games Store), PS5, and Xbox Series X|S runs on Epic Online Services (EOS) without requiring an Epic account. Linking an Epic account is optional and primarily enables the EOS friends overlay for easier cross-platform invites.",
  },
  {
    q: "Why can't my PS5 or Xbox friends join my PC lobby?",
    a: "The #1 cause is active PC mods. Even client-side or cosmetic .pak mods on a PC host lock out console players with mismatch errors because consoles cannot load PC mod files. Remove or disable all mods cleanly and restart the game before hosting crossplay.",
  },
  {
    q: "What did the Los Sueños Stories free update add?",
    a: "Los Sueños Stories introduced redesigned residential and urban maps, 3 selectable difficulty modes, and four notable weapons: the TRPL pepperball pistol, M32A1 rotary grenade launcher, 590M magazine-fed shotgun, and MK-V .50 AE pistol.",
  },
  {
    q: "What are the major December 2026 Ready or Not announcements?",
    a: "On December 3, 2026, VOID Interactive released RoN v1.6 'The Fifth Gate' (v1.6.1) on Steam, followed on December 11, 2026 by the official reveal of Warrants: A Ready or Not Story.",
  },
];

export default function CrossplayConsoleUpdatesPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Ready or Not Console Crossplay, Los Sueños Stories &amp; 2026 Updates
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Everything verified for Ready or Not across PC (Steam/Epic), PS5, and Xbox Series X|S—covering EOS crossplay setup, the PC mod lockout fix, Los Sueños Stories weapons, v1.6 &ldquo;The Fifth Gate&rdquo;, and the newly announced Warrants storyline. Planning your next crossplay squad? Pair this guide with our{" "}
          <Link href="/loadout-builder" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            SWAT Loadout Builder
          </Link>{" "}
          and{" "}
          <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            32-Mission S-Rank Checklist
          </Link>
          .
        </p>
      </section>

      {/* Official December 2026 Milestones */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Verified December 2026 Official Steam Updates
        </h2>
        <div className="grid gap-3 md:grid-cols-2">
          <div
            className="space-y-2 rounded-xl border p-4"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
              Announced December 11, 2026
            </p>
            <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
              Warrants: A Ready or Not Story
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              VOID Interactive officially unveiled <strong>Warrants: A Ready or Not Story</strong> on Steam, expanding the Los Sueños universe with a dedicated narrative-focused chapter built around high-risk warrant service operations.
            </p>
            <a
              href="https://store.steampowered.com/news/app/1144200/view/671762173709516944"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-medium underline underline-offset-2"
              style={{ color: "var(--ap-accent)" }}
            >
              Read Official Steam Announcement →
            </a>
          </div>

          <div
            className="space-y-2 rounded-xl border p-4"
            style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
              Released December 3, 2026
            </p>
            <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
              RoN v1.6 &ldquo;The Fifth Gate&rdquo; (v1.6.1)
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>
              The <strong>v1.6 &ldquo;The Fifth Gate&rdquo; (v1.6.1)</strong> release delivers core platform stability, gameplay refinements, and cross-platform parity updates. All PC and console players must stay on the matching v1.6.1 build for seamless EOS co-op matchmaking.
            </p>
            <a
              href="https://store.steampowered.com/news/app/1144200/view/717922801603839713"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs font-medium underline underline-offset-2"
              style={{ color: "var(--ap-accent)" }}
            >
              Read Official v1.6 / v1.6.1 Patch Notes →
            </a>
          </div>
        </div>
      </section>

      {/* Console Release & EOS Crossplay */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          PS5 &amp; Xbox Series X|S Release + EOS Crossplay Rules
        </h2>
        <div
          className="space-y-3 rounded-2xl border p-5 text-xs leading-relaxed"
          style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
        >
          <p>
            Ready or Not supports <strong style={{ color: "var(--ap-text)" }}>full crossplay across PC (Steam and Epic Games Store), PlayStation 5, and Xbox Series X|S</strong> powered by Epic Online Services (EOS).
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              <strong style={{ color: "var(--ap-text)" }}>No Epic Account Required for Basic Crossplay:</strong> You can matchmake and join cross-platform lobbies out of the box once Crossplay is enabled in Gameplay Options.
            </li>
            <li>
              <strong style={{ color: "var(--ap-text)" }}>Optional EOS Account Linking:</strong> Linking an Epic Games account is optional, but recommended if you want the in-game EOS friends overlay to send direct invites between Steam, PS5, and Xbox Series X|S.
            </li>
            <li>
              <strong style={{ color: "var(--ap-gold)" }}>Critical PC Mod Lockout Rule:</strong> A PC host running <strong>ANY active mods</strong> (including cosmetic or client-side <code>.pak</code> files) will lock out PS5 and Xbox players with mismatch errors. Disable and remove all mods cleanly before hosting crossplay—see our{" "}
              <Link href="/mods-fixes" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
                Mods &amp; Co-op Fixes Guide
              </Link>{" "}
              for safe cleanup steps.
            </li>
          </ul>
        </div>
      </section>

      {/* SSR Crossplay Troubleshooting Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Crossplay &amp; Lobby Troubleshooting Matrix
        </h2>
        <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
          <table className="w-full min-w-[660px] border-collapse text-left text-xs">
            <thead>
              <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Symptom</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Root Cause</th>
                <th className="border-b px-3 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Verified Fix</th>
              </tr>
            </thead>
            <tbody>
              {CROSSPLAY_TROUBLESHOOTING.map((row) => (
                <tr key={row.symptom} className="border-b last:border-b-0 align-top" style={{ borderColor: "var(--ap-border)" }}>
                  <td className="px-3 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>{row.symptom}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-gold)" }}>{row.cause}</td>
                  <td className="px-3 py-2.5" style={{ color: "var(--ap-muted)" }}>{row.fix}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Los Sueños Stories Free Update */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold" style={{ color: "var(--ap-text)" }}>
          Los Sueños Stories Free Update: Maps, Difficulty Modes &amp; New Gear
        </h2>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Arriving alongside the console launch, the free <strong>Los Sueños Stories</strong> update introduced redesigned residential and urban maps, <strong>3 selectable difficulty modes</strong> for solo and co-op squads, and four standout tactical weapons. Compare how the less-lethal additions stack up in our{" "}
          <Link href="/weapons-gear" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            Non-Lethal Weapons &amp; Tactical Gear Guide
          </Link>
          .
        </p>
        <div className="grid gap-3 md:grid-cols-2">
          {LOS_SUENOS_GEAR.map((item) => (
            <div
              key={item.name}
              className="space-y-1.5 rounded-xl border p-4"
              style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>{item.name}</h3>
                <span className="text-[11px] font-medium" style={{ color: "var(--ap-gold)" }}>{item.slot}</span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color: "var(--ap-muted)" }}>{item.role}</p>
            </div>
          ))}
        </div>
      </section>

      <GuideContext path="/crossplay-console-updates" />
      <GuideFaq items={CROSSPLAY_FAQS} />
    </div>
  );
}
