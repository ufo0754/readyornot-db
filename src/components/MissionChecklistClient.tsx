"use client";

import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, Circle, RotateCcw, Search, ShieldCheck, Target } from "lucide-react";
import { MISSIONS, type CampaignPack, type DifficultyTier } from "@/lib/ron-data";

type FilterKey = "all" | CampaignPack | "soft";

interface SavedProgress {
  sRankIds: string[];
  softObjKeys: string[];
}

const STORAGE_KEY = "ron_srank_v1";

const DIFFICULTY_STYLES: Record<DifficultyTier, string> = {
  Low: "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
  Medium: "border-sky-500/30 bg-sky-500/10 text-sky-500",
  High: "border-amber-500/30 bg-amber-500/10 text-amber-500",
  Extreme: "border-rose-500/30 bg-rose-500/10 text-rose-500",
};

export function MissionChecklistClient() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const [sRankIds, setSRankIds] = useState<string[]>([]);
  const [softObjKeys, setSoftObjKeys] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SavedProgress>;
        if (Array.isArray(parsed.sRankIds)) setSRankIds(parsed.sRankIds);
        if (Array.isArray(parsed.softObjKeys)) setSoftObjKeys(parsed.softObjKeys);
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: SavedProgress = { sRankIds, softObjKeys };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [sRankIds, softObjKeys, hydrated]);

  const toggleMission = (id: string) => {
    setSRankIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSoftObj = (key: string) => {
    setSoftObjKeys((prev) => (prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]));
  };

  const resetAll = () => {
    setSRankIds([]);
    setSoftObjKeys([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MISSIONS.filter((m) => {
      if (filter === "soft" && m.softObjectives.length === 0) return false;
      if (filter !== "all" && filter !== "soft" && m.pack !== filter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.softObjectives.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [filter, query]);

  const totalMissions = MISSIONS.length;
  const completedCount = sRankIds.length;
  const pct = Math.round((completedCount / totalMissions) * 100);
  const totalSoftObjs = MISSIONS.reduce((sum, m) => sum + m.softObjectives.length, 0);
  const softObjCompleted = softObjKeys.length;
  const softMissionCount = MISSIONS.filter((m) => m.softObjectives.length > 0).length;

  const filterButtons: { key: FilterKey; label: string }[] = [
    { key: "all", label: `All (${totalMissions})` },
    { key: "Base Game", label: "Base Game (18)" },
    { key: "Home Invasion", label: "Home Invasion (3)" },
    { key: "Dark Waters", label: "Dark Waters (3)" },
    { key: "Boiling Point", label: "Boiling Point (3)" },
    { key: "The Fifth Gate", label: "The Fifth Gate (3)" },
    { key: "Los Sueños Stories", label: "Los Sueños Stories (2)" },
    { key: "soft", label: `Has Soft Objectives (${softMissionCount})` },
  ];

  return (
    <section
      aria-label={`Interactive ${totalMissions}-Mission S-Rank and Soft Objectives Checklist`}
      className="space-y-5 rounded-2xl border p-4 sm:p-6"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      {/* Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
            <ShieldCheck className="h-4 w-4" />
            <span>Commander S-Rank Progress</span>
          </div>
          <p className="text-lg font-bold sm:text-xl" style={{ color: "var(--ap-text)" }}>
            {completedCount} / {totalMissions} Missions S-Ranked ({pct}%)
          </p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
            Hidden Soft Objectives Checked: {softObjCompleted} / {totalSoftObjs} · Saved locally in your browser
          </p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-80"
          style={{
            borderColor: "var(--ap-border)",
            backgroundColor: "var(--ap-recessed)",
            color: "var(--ap-muted)",
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Progress
        </button>
      </div>

      {/* Progress Bar */}
      <div className="h-2.5 w-full overflow-hidden rounded-full" style={{ backgroundColor: "var(--ap-seg-bg)" }}>
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, var(--ap-accent), var(--ap-gold))",
          }}
        />
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {filterButtons.map((btn) => {
            const active = filter === btn.key;
            return (
              <button
                key={btn.key}
                type="button"
                onClick={() => setFilter(btn.key)}
                className="rounded-lg border px-2.5 py-1.5 text-xs font-medium transition"
                style={{
                  borderColor: active ? "var(--ap-accent)" : "var(--ap-border)",
                  backgroundColor: active ? "var(--ap-accent)" : "var(--ap-recessed)",
                  color: active ? "#ffffff" : "var(--ap-text)",
                }}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full sm:w-60">
          <span className="sr-only">Filter missions</span>
          <Search
            className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2"
            style={{ color: "var(--ap-muted)" }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search map or objective..."
            className="w-full rounded-lg border py-1.5 pl-8 pr-3 text-xs outline-none focus:ring-2"
            style={{
              backgroundColor: "var(--ap-recessed)",
              borderColor: "var(--ap-border)",
              color: "var(--ap-text)",
            }}
          />
        </label>
      </div>

      {/* Mission Cards */}
      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((m) => {
          const isDone = sRankIds.includes(m.id);
          return (
            <div
              key={m.id}
              className="flex flex-col justify-between gap-3 rounded-xl border p-4 transition"
              style={{
                backgroundColor: "var(--ap-recessed)",
                borderColor: isDone ? "var(--ap-accent)" : "var(--ap-border)",
              }}
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => toggleMission(m.id)}
                    className="flex items-start gap-2.5 text-left"
                  >
                    {isDone ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--ap-accent)" }} />
                    ) : (
                      <Circle className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--ap-muted)" }} />
                    )}
                    <div>
                      <div className="text-sm font-semibold leading-snug" style={{ color: "var(--ap-text)" }}>
                        #{m.number} {m.name}
                      </div>
                      <div className="text-xs" style={{ color: "var(--ap-muted)" }}>
                        {m.location} · {m.pack}
                      </div>
                    </div>
                  </button>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase ${DIFFICULTY_STYLES[m.difficulty]}`}
                  >
                    {m.difficulty}
                  </span>
                </div>

                {/* Soft Objectives */}
                {m.softObjectives.length > 0 ? (
                  <div className="space-y-1.5 rounded-lg border p-2.5" style={{ borderColor: "var(--ap-border)" }}>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--ap-gold)" }}>
                      <Target className="h-3.5 w-3.5" />
                      <span>
                        {m.softObjectives.length} Hidden Soft Objective{m.softObjectives.length > 1 ? "s" : ""}
                      </span>
                    </div>
                    <ul className="space-y-1">
                      {m.softObjectives.map((obj, idx) => {
                        const objKey = `${m.id}:${idx}`;
                        const checked = softObjKeys.includes(objKey);
                        return (
                          <li key={objKey}>
                            <label className="flex cursor-pointer items-start gap-2 text-xs leading-relaxed">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleSoftObj(objKey)}
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-blue-600"
                              />
                              <span
                                className={checked ? "line-through opacity-60" : ""}
                                style={{ color: "var(--ap-text)" }}
                              >
                                {obj}
                              </span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ) : (
                  <p className="text-xs italic" style={{ color: "var(--ap-muted)" }}>
                    No hidden soft objectives on this map.
                  </p>
                )}
              </div>

              <p className="border-t pt-2 text-xs leading-relaxed" style={{ borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}>
                <strong style={{ color: "var(--ap-text)" }}>S-Rank Tip:</strong> {m.sRankTip}
              </p>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-6 text-center text-sm" style={{ color: "var(--ap-muted)" }}>
          No missions match that filter. Clear the search box to see all {totalMissions} tracked operations.
        </p>
      )}
    </section>
  );
}
