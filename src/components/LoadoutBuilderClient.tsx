"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, Dices, Shield, Sparkles } from "lucide-react";
import {
  ARMOR_OPTIONS,
  DEPLOYABLE_OPTIONS,
  HEADGEAR_OPTIONS,
  LONG_TACTICAL_OPTIONS,
  OFFICER_TRAITS,
  PRIMARY_WEAPONS,
} from "@/lib/ron-data";

interface OfficerSlot {
  callsign: string;
  isPlayer: boolean;
  primaryId: string;
  armor: string;
  headgear: string;
  longTactical: string;
  deployable: string;
  traitId: string;
}

const CHALLENGE_MODIFIERS = [
  "No Door Wedges — Watch every flank!",
  "Ironman Rules — No restarting on officer injury.",
  "Mirror Every Door — Mandatory Optiwand check before entry.",
  "Speed Breach — Clear the first floor under 4 minutes.",
  "Gas Mask Only — Commit to full CS Gas room clears.",
  "S-Rank Discipline — Zero unauthorized force penalties allowed.",
];

const PRESET_SRANK_META: OfficerSlot[] = [
  {
    callsign: "Judge (Player)",
    isPlayer: true,
    primaryId: "beanbag",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[0],
    longTactical: LONG_TACTICAL_OPTIONS[0],
    deployable: DEPLOYABLE_OPTIONS[1],
    traitId: "none",
  },
  {
    callsign: "Alpha (Red 1)",
    isPlayer: false,
    primaryId: "vpl-25",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[0],
    longTactical: LONG_TACTICAL_OPTIONS[1],
    deployable: DEPLOYABLE_OPTIONS[1],
    traitId: "pacifier",
  },
  {
    callsign: "Bravo (Red 2)",
    isPlayer: false,
    primaryId: "vpl-25",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[0],
    longTactical: LONG_TACTICAL_OPTIONS[2],
    deployable: DEPLOYABLE_OPTIONS[0],
    traitId: "negotiator",
  },
  {
    callsign: "Charlie (Blue 1)",
    isPlayer: false,
    primaryId: "m32a1-flash",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[1],
    longTactical: LONG_TACTICAL_OPTIONS[1],
    deployable: DEPLOYABLE_OPTIONS[0],
    traitId: "intimidator",
  },
  {
    callsign: "Delta (Blue 2)",
    isPlayer: false,
    primaryId: "vpl-25",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[0],
    longTactical: LONG_TACTICAL_OPTIONS[3],
    deployable: DEPLOYABLE_OPTIONS[1],
    traitId: "armorer",
  },
];

const PRESET_FLASH_CQB: OfficerSlot[] = [
  {
    callsign: "Judge (Player)",
    isPlayer: true,
    primaryId: "vpl-25",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[1],
    longTactical: LONG_TACTICAL_OPTIONS[0],
    deployable: DEPLOYABLE_OPTIONS[0],
    traitId: "none",
  },
  {
    callsign: "Alpha (Red 1)",
    isPlayer: false,
    primaryId: "m32a1-flash",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[1],
    longTactical: LONG_TACTICAL_OPTIONS[2],
    deployable: DEPLOYABLE_OPTIONS[0],
    traitId: "riot-control",
  },
  {
    callsign: "Bravo (Red 2)",
    isPlayer: false,
    primaryId: "vpl-25",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[1],
    longTactical: LONG_TACTICAL_OPTIONS[1],
    deployable: DEPLOYABLE_OPTIONS[0],
    traitId: "pacifier",
  },
  {
    callsign: "Charlie (Blue 1)",
    isPlayer: false,
    primaryId: "m32a1-flash",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[1],
    longTactical: LONG_TACTICAL_OPTIONS[1],
    deployable: DEPLOYABLE_OPTIONS[0],
    traitId: "negotiator",
  },
  {
    callsign: "Delta (Blue 2)",
    isPlayer: false,
    primaryId: "vpl-25",
    armor: ARMOR_OPTIONS[0],
    headgear: HEADGEAR_OPTIONS[1],
    longTactical: LONG_TACTICAL_OPTIONS[3],
    deployable: DEPLOYABLE_OPTIONS[0],
    traitId: "armorer",
  },
];

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function LoadoutBuilderClient() {
  const [squad, setSquad] = useState<OfficerSlot[]>(PRESET_SRANK_META);
  const [challengeNote, setChallengeNote] = useState<string | null>(null);

  const updateSlot = (index: number, patch: Partial<OfficerSlot>) => {
    setChallengeNote(null);
    setSquad((prev) => prev.map((slot, i) => (i === index ? { ...slot, ...patch } : slot)));
  };

  const applyPreset = (preset: OfficerSlot[]) => {
    setChallengeNote(null);
    setSquad(preset.map((s) => ({ ...s })));
  };

  const randomizeChallenge = () => {
    const nextSquad = squad.map((slot) => ({
      ...slot,
      primaryId: pickRandom(PRIMARY_WEAPONS).id,
      armor: pickRandom(ARMOR_OPTIONS),
      headgear: pickRandom(HEADGEAR_OPTIONS),
      longTactical: pickRandom(LONG_TACTICAL_OPTIONS),
      deployable: pickRandom(DEPLOYABLE_OPTIONS),
      traitId: slot.isPlayer ? "none" : pickRandom(OFFICER_TRAITS).id,
    }));
    setSquad(nextSquad);
    setChallengeNote(pickRandom(CHALLENGE_MODIFIERS));
  };

  const analysis = useMemo(() => {
    let score = 40;
    const warnings: string[] = [];
    const synergies: string[] = [];

    const lethalOfficers = squad.filter(
      (s) => !PRIMARY_WEAPONS.find((w) => w.id === s.primaryId)?.nonLethal
    );
    if (lethalOfficers.length === 0) {
      score += 25;
      synergies.push("100% Less-Lethal Squad: Eligible for clean S-Rank suspect arrests.");
    } else {
      score -= Math.min(35, lethalOfficers.length * 12);
      warnings.push(
        `${lethalOfficers.length} officer(s) equipped with lethal primaries — incapacitated suspects drop from 35 pts to 5 pts and break S-Rank.`
      );
    }

    const aiBeanbags = squad.filter((s) => !s.isPlayer && s.primaryId === "beanbag");
    if (aiBeanbags.length > 0) {
      score -= 8;
      warnings.push(
        "AI officers with Beanbag Shotguns occasionally score lethal headshots. Give VPL-25 or M32A1 Flash to AI and keep Beanbag for yourself."
      );
    }

    const hasGas = squad.some((s) => s.deployable.includes("CS Gas"));
    const missingGasMask = squad.filter((s) => s.headgear !== "Gas Mask");
    if (hasGas && missingGasMask.length > 0) {
      score -= 6;
      warnings.push(
        `CS Gas equipped, but ${missingGasMask.length} squad member(s) lack a Gas Mask.`
      );
    }

    const hasC2 = squad.some((s) => s.deployable.includes("C2"));
    if (hasC2) {
      score -= 5;
      warnings.push("C2 Explosives can accidentally incapacitate suspects standing behind the door on S-Rank runs.");
    }

    const hasOptiwand = squad.some((s) => s.longTactical.includes("Optiwand"));
    if (hasOptiwand) {
      score += 8;
      synergies.push("Optiwand / Mirrorgun included for safe door-trap and room-layout checks.");
    } else {
      warnings.push("No Optiwand in squad — high risk of triggering tripwires on Lethal Obsession, Ides of March, and Sins of the Father.");
    }

    const hasWedges = squad.some((s) => s.deployable.includes("Wedges"));
    if (hasWedges) {
      score += 7;
      synergies.push("Door Wedges packed to lock flanks and control roaming suspects.");
    }

    const traits = squad.filter((s) => !s.isPlayer).map((s) => s.traitId);
    const hasPacifier = traits.includes("pacifier");
    const hasNegotiator = traits.includes("negotiator");
    const hasIntimidator = traits.includes("intimidator");
    const hasArmorer = traits.includes("armorer");
    const hasRiot = traits.includes("riot-control");

    if (hasPacifier) {
      score += 7;
      synergies.push("Pacifier active: Boosts Pepperball / Beanbag morale damage.");
    }
    if (hasNegotiator) {
      score += 5;
      synergies.push("Negotiator active: Higher immediate surrender rate on compliance yells.");
    }
    if (hasIntimidator) {
      score += 4;
    }
    if (hasArmorer && squad.some((s) => s.armor.includes("Ceramic"))) {
      score += 6;
      synergies.push("Armorer + Ceramic Plates: Double plate and helmet durability for Extreme maps.");
    }
    if (hasRiot) {
      score += 4;
      synergies.push("Riot Control active: Longer Flashbang / CS Gas stun windows.");
    }

    const clampedScore = Math.max(0, Math.min(100, score));
    const grade =
      clampedScore >= 90
        ? "S-Rank Ready"
        : clampedScore >= 70
          ? "Solid Tactical"
          : clampedScore >= 45
            ? "Risky for S-Rank"
            : "Lethal / Challenge Only";

    return { score: clampedScore, grade, warnings, synergies };
  }, [squad]);

  return (
    <section
      aria-label="Interactive SWAT Squad Loadout Builder and Randomizer"
      className="space-y-5 rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      {/* Top Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-accent)" }}>
            <Shield className="h-4 w-4" />
            <span>5-Officer Squad Planner</span>
          </div>
          <p className="text-lg font-bold" style={{ color: "var(--ap-text)" }}>
            S-Rank Readiness: {analysis.score}/100 —{" "}
            <span style={{ color: analysis.score >= 85 ? "var(--ap-gold)" : "var(--ap-accent)" }}>
              {analysis.grade}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset(PRESET_SRANK_META)}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-85"
            style={{
              borderColor: "var(--ap-accent)",
              backgroundColor: "var(--ap-accent)",
              color: "#ffffff",
            }}
          >
            <Sparkles className="h-3.5 w-3.5" />
            S-Rank Meta Preset
          </button>
          <button
            type="button"
            onClick={() => applyPreset(PRESET_FLASH_CQB)}
            className="rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-85"
            style={{
              borderColor: "var(--ap-border)",
              backgroundColor: "var(--ap-recessed)",
              color: "var(--ap-text)",
            }}
          >
            Flashbang CQB Preset
          </button>
          <button
            type="button"
            onClick={randomizeChallenge}
            className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition hover:opacity-90"
            style={{
              borderColor: "var(--ap-gold)",
              backgroundColor: "var(--ap-gold)",
              color: "#090d14",
            }}
          >
            <Dices className="h-3.5 w-3.5" />
            Randomize Challenge Loadout
          </button>
        </div>
      </div>

      {challengeNote && (
        <div
          className="rounded-xl border p-3 text-xs font-medium"
          style={{
            borderColor: "var(--ap-gold)",
            backgroundColor: "rgba(245, 158, 11, 0.1)",
            color: "var(--ap-text)",
          }}
        >
          <strong style={{ color: "var(--ap-gold)" }}>Randomized Challenge Modifier:</strong> {challengeNote}
        </div>
      )}

      {/* Readiness Feedback */}
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-1.5 rounded-xl border p-3.5" style={{ borderColor: "var(--ap-border)", backgroundColor: "var(--ap-recessed)" }}>
          <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--ap-accent)" }}>
            <CheckCircle2 className="h-4 w-4" />
            <span>Active Squad Synergies</span>
          </div>
          {analysis.synergies.length > 0 ? (
            <ul className="list-disc space-y-1 pl-4 text-xs" style={{ color: "var(--ap-muted)" }}>
              {analysis.synergies.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              Add Pacifier, Armorer, or Optiwand to unlock S-Rank synergies.
            </p>
          )}
        </div>

        <div className="space-y-1.5 rounded-xl border p-3.5" style={{ borderColor: "var(--ap-border)", backgroundColor: "var(--ap-recessed)" }}>
          <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--ap-gold)" }}>
            <AlertTriangle className="h-4 w-4" />
            <span>S-Rank Safety Warnings</span>
          </div>
          {analysis.warnings.length > 0 ? (
            <ul className="list-disc space-y-1 pl-4 text-xs" style={{ color: "var(--ap-muted)" }}>
              {analysis.warnings.map((w) => (
                <li key={w}>{w}</li>
              ))}
            </ul>
          ) : (
            <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
              Zero safety warnings detected. Your squad is fully compliant for S-Rank clears.
            </p>
          )}
        </div>
      </div>

      {/* 5 Officer Cards */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {squad.map((slot, idx) => (
          <div
            key={slot.callsign}
            className="space-y-2.5 rounded-xl border p-3.5"
            style={{ backgroundColor: "var(--ap-recessed)", borderColor: "var(--ap-border)" }}
          >
            <div className="flex items-center justify-between gap-2 border-b pb-2" style={{ borderColor: "var(--ap-border)" }}>
              <span className="text-sm font-semibold" style={{ color: "var(--ap-text)" }}>
                {slot.callsign}
              </span>
              <span
                className="rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase"
                style={{
                  backgroundColor: slot.isPlayer ? "var(--ap-accent)" : "var(--ap-seg-bg)",
                  color: slot.isPlayer ? "#ffffff" : "var(--ap-muted)",
                }}
              >
                {slot.isPlayer ? "Lead" : "SWAT AI"}
              </span>
            </div>

            <label className="block space-y-1 text-xs">
              <span style={{ color: "var(--ap-muted)" }}>Primary Weapon</span>
              <select
                value={slot.primaryId}
                onChange={(e) => updateSlot(idx, { primaryId: e.target.value })}
                className="w-full rounded-lg border px-2 py-1.5 text-xs"
                style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
              >
                {PRIMARY_WEAPONS.map((w) => (
                  <option key={w.id} value={w.id}>
                    {w.name} {w.nonLethal ? "(Non-Lethal)" : "(Lethal)"}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span style={{ color: "var(--ap-muted)" }}>Armor</span>
              <select
                value={slot.armor}
                onChange={(e) => updateSlot(idx, { armor: e.target.value })}
                className="w-full rounded-lg border px-2 py-1.5 text-xs"
                style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
              >
                {ARMOR_OPTIONS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span style={{ color: "var(--ap-muted)" }}>Headgear</span>
              <select
                value={slot.headgear}
                onChange={(e) => updateSlot(idx, { headgear: e.target.value })}
                className="w-full rounded-lg border px-2 py-1.5 text-xs"
                style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
              >
                {HEADGEAR_OPTIONS.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span style={{ color: "var(--ap-muted)" }}>Long Tactical</span>
              <select
                value={slot.longTactical}
                onChange={(e) => updateSlot(idx, { longTactical: e.target.value })}
                className="w-full rounded-lg border px-2 py-1.5 text-xs"
                style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
              >
                {LONG_TACTICAL_OPTIONS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1 text-xs">
              <span style={{ color: "var(--ap-muted)" }}>Deployables</span>
              <select
                value={slot.deployable}
                onChange={(e) => updateSlot(idx, { deployable: e.target.value })}
                className="w-full rounded-lg border px-2 py-1.5 text-xs"
                style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
              >
                {DEPLOYABLE_OPTIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>

            {!slot.isPlayer && (
              <label className="block space-y-1 text-xs">
                <span style={{ color: "var(--ap-gold)" }}>Commander Officer Trait</span>
                <select
                  value={slot.traitId}
                  onChange={(e) => updateSlot(idx, { traitId: e.target.value })}
                  className="w-full rounded-lg border px-2 py-1.5 text-xs"
                  style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
                >
                  {OFFICER_TRAITS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.tier}-Tier)
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
