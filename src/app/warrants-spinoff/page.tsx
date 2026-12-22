import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { GuideContext } from "@/components/GuideContext";
import { GuideFaq, type FaqItem } from "@/components/GuideFaq";

export const metadata = pageMetadata("/warrants-spinoff", {
  title: "Warrants: A Ready or Not Story — Official Spin-Off Guide & 2027 Release Info",
  description:
    "Everything officially confirmed about Warrants: A Ready or Not Story (announced Dec 11, 2026): standalone single-player spin-off set in Los Sueños, PC 2027 window, and what remains TBA.",
});

const WARRANTS_FAQS: readonly FaqItem[] = [
  {
    q: "What is Warrants: A Ready or Not Story?",
    a: "Announced on December 11, 2026 following The Game Awards reveal, Warrants: A Ready or Not Story is the first spin-off in the Ready or Not franchise—a standalone single-player game set in Los Sueños.",
  },
  {
    q: "When does Warrants: A Ready or Not Story release and on what platforms?",
    a: "The official Steam announcement states it is coming to PC in 2027. Exact release date, pricing, and any console versions have not yet been announced.",
  },
  {
    q: "Do I need to own Ready or Not to play Warrants?",
    a: "Per the official announcement, Warrants: A Ready or Not Story is a standalone single-player game, separate from the four paid DLC packs for the main Ready or Not title.",
  },
];

export default function WarrantsSpinoffPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-8 sm:px-6 sm:py-10">
      <section className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--ap-gold)" }}>
          Official Announcement · Dec 11, 2026
        </p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: "var(--ap-text)" }}>
          Warrants: A Ready or Not Story — Confirmed Details &amp; 2027 Outlook
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
          Revealed during The Game Awards window on December 11, 2026,{" "}
          <strong style={{ color: "var(--ap-text)" }}>Warrants: A Ready or Not Story</strong> is the first standalone spin-off set in the Los Sueños universe.
        </p>
      </section>

      <section className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--ap-border)" }}>
        <table className="w-full min-w-[320px] border-collapse text-left text-xs">
          <thead>
            <tr style={{ backgroundColor: "var(--ap-surface)", color: "var(--ap-muted)" }}>
              <th className="border-b px-4 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Detail</th>
              <th className="border-b px-4 py-2.5 font-semibold" style={{ borderColor: "var(--ap-border)" }}>Official Status</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Genre / Format", "Standalone single-player game (first franchise spin-off)"],
              ["Setting", "Los Sueños"],
              ["Platform", "PC (console ports TBA)"],
              ["Release Window", "2027 (exact date & price TBA)"],
              ["Primary Source", "Official Steam Announcement (Dec 11, 2026)"],
            ].map(([k, v]) => (
              <tr key={k} className="border-b last:border-b-0" style={{ borderColor: "var(--ap-border)" }}>
                <td className="px-4 py-2.5 font-semibold" style={{ color: "var(--ap-text)" }}>{k}</td>
                <td className="px-4 py-2.5" style={{ color: "var(--ap-muted)" }}>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section
        className="rounded-2xl border p-5 space-y-2 text-sm leading-relaxed"
        style={{ backgroundColor: "var(--ap-surface)", borderColor: "var(--ap-border)", color: "var(--ap-muted)" }}
      >
        <p>
          While waiting for more details on Warrants, you can track all 32 official missions in the main game—including the latest{" "}
          <Link href="/dlc-missions" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            The Fifth Gate DLC
          </Link>
          —and double-check every unlisted{" "}
          <Link href="/soft-objectives" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
            S-Rank Soft Objective
          </Link>
          .
        </p>
        <p className="text-xs">
          Official source:{" "}
          <a
            href="https://store.steampowered.com/news/app/1144200/view/671762173709516944"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2"
            style={{ color: "var(--ap-accent)" }}
          >
            Announcing Warrants: A Ready or Not Story (Steam)
          </a>
        </p>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/s-rank-guide"
          className="rounded-full px-4 py-2 text-xs font-semibold text-black"
          style={{ backgroundColor: "var(--ap-accent)" }}
        >
          S-Rank Scoring Guide →
        </Link>
        <Link
          href="/dlc-missions"
          className="rounded-full border px-4 py-2 text-xs font-semibold"
          style={{ borderColor: "var(--ap-border)", color: "var(--ap-text)" }}
        >
          All 4 Paid DLCs &amp; Free Missions
        </Link>
      </div>

      <GuideContext path="/warrants-spinoff" />
      <GuideFaq items={WARRANTS_FAQS} />
    </div>
  );
}
