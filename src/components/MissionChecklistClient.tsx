"use client";

import { trackGoal } from "./AnalyticsEvents";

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
  const [status, setStatus] = useState("all");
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
    if (!sRankIds.includes(id)) trackGoal("mission_s_ranked");
    setSRankIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleSoftObj = (key: string) => {
    setSoftObjKeys((prev) => (prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]));
  };

  const resetAll = () => {
    if (!window.confirm("Clear all S-ranks and hidden objective progress on this device?")) return;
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
      if (status === "done" && !sRankIds.includes(m.id)) return false;
      if (status === "open" && sRankIds.includes(m.id)) return false;
      if (status === "missing" && !m.softObjectives.some((_, i) => !softObjKeys.includes(m.id + ":" + i))) return false;
      if (filter === "soft" && m.softObjectives.length === 0) return false;
      if (filter !== "all" && filter !== "soft" && m.pack !== filter) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.location.toLowerCase().includes(q) ||
        m.softObjectives.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [filter, query, status, sRankIds, softObjKeys]);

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
      className="log space-y-4 rounded-xl border p-3 sm:p-5"
      style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)" }}
    >
      {/* Progress Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
            <ShieldCheck className="h-4 w-4" />
            <span>My progress</span>
          </div>
          <p className="text-lg font-bold sm:text-xl" style={{ color: "var(--ap-text)" }}>
            {completedCount} / {totalMissions} Missions S-Ranked ({pct}%)
          </p>
          <p className="text-xs" style={{ color: "var(--ap-muted)" }}>
            {softObjCompleted} / {totalSoftObjs} hidden objectives · Saved on this device
          </p>
        </div>
        <button
          type="button"
          data-skip-track onClick={resetAll} disabled={!completedCount && !softObjCompleted}
          className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-80"
          style={{
            borderColor: "var(--ap-border)",
            backgroundColor: "var(--ap-recessed)",
            color: "var(--ap-muted)",
          }}
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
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

      <div className="mission-tools">
        <label className="mission-search">
          <Search size={17} aria-hidden="true" />
          <input type="search" aria-label="Search missions, locations or objectives"
            placeholder="Search mission or objective" value={query} data-track="mission_search" onChange={e => setQuery(e.target.value)} />
        </label>
        <select aria-label="Campaign or objective filter" value={filter} data-track="campaign_filter" onChange={e => setFilter(e.target.value as FilterKey)}>
          {filterButtons.map(btn => <option key={btn.key} value={btn.key}>{btn.key === "all" ? "All missions" : btn.label}</option>)}
        </select>
        <select aria-label="Progress filter" value={status} data-track="status_filter" onChange={e => setStatus(e.target.value)}>
          <option value="all">All progress</option>
          <option value="open">Needs S-rank</option>
          <option value="done">S-ranked</option>
          <option value="missing">Missing objectives</option>
        </select>
      </div>
      <div className="flex items-center justify-between text-xs" style={{ color: "var(--ap-muted)" }}>
        <span aria-live="polite">{filtered.length} of {totalMissions} missions</span>
        <button className="clear-filters" data-track="clear_filters" onClick={() => { setFilter("all"); setQuery(""); setStatus("all"); }}
          disabled={!query && filter === "all" && status === "all"}>Clear filters</button>
      </div>
      <div className="mission-list">
        {filtered.map(m => {
          const done = sRankIds.includes(m.id);
          const count = m.softObjectives.filter((_, i) => softObjKeys.includes(m.id + ":" + i)).length;
          return (
            <article key={m.id} className="mission-row">
              <button className="rank-check" aria-label={`S-rank: ${m.name}`} aria-pressed={done}
                data-track="rank_toggle" onClick={() => toggleMission(m.id)} title="Toggle S-rank">
                {done ? <CheckCircle2 /> : <Circle />}
              </button>
              <details>
                <summary>
                  <span className="mission-id">{String(m.number).padStart(2, "0")}</span>
                  <span className="mission-title">{m.name}<small>{m.location} · {m.pack}</small></span>
                  <span className={`difficulty ${DIFFICULTY_STYLES[m.difficulty]}`}>{m.difficulty}</span>
                  <span className="objective-total" aria-label={`${count} of ${m.softObjectives.length} hidden objectives`}>
                    <Target size={15} />{m.softObjectives.length ? `${count}/${m.softObjectives.length}` : "—"}
                  </span>
                </summary>
                <div className="mission-notes">
                  <strong>{m.difficulty} · {m.softObjectives.length ? "Hidden objectives" : "No hidden objectives"}</strong>
                  {m.softObjectives.map((obj, i) => {
                    const key = m.id + ":" + i;
                    return (
                      <label key={key}>
                        <input type="checkbox" checked={softObjKeys.includes(key)} data-track="soft_objective" onChange={() => toggleSoftObj(key)} />
                        <span>{obj}</span>
                      </label>
                    );
                  })}
                  <p><strong>S-Rank tip</strong> · {m.sRankTip}</p>
                </div>
              </details>
            </article>
          );
        })}
      </div>
      {!filtered.length && <p className="py-5 text-center text-sm">No matches. Clear filters to see all missions.</p>}
    </section>
  );
}
