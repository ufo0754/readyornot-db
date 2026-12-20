import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/about", {
  title: "About Ready or Not DB",
  description: `About ${SITE_CONFIG.name} — unofficial fan-made tactical companion, 32-mission S-Rank checklist, and loadout builder for Ready or Not.`,
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>
        About {SITE_CONFIG.name}
      </h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Unofficial fan-made tactical companion &amp; database for Ready or Not. Not affiliated with or endorsed by VOID Interactive.
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        {SITE_CONFIG.name} helps Commander Mode and Co-op players track S-Rank progress and hidden soft objectives across all 32 official missions (18 Base Game + Home Invasion, Dark Waters, Boiling Point, The Fifth Gate &amp; 2 Free Los Sueños Stories), compare all 12 officer traits, and test 5-officer non-lethal SWAT loadouts.
      </p>
      <h2 className="pt-2 text-lg font-semibold" style={{ color: "var(--ap-text)" }}>
        How We Verify Guides
      </h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Every mission list, soft objective location, officer trait effect, and gear comparison is cross-checked against current Steam builds (Steam App {SITE_CONFIG.steamAppId}) and official patch announcements. Start with the{" "}
        <Link href="/" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
          32-Mission S-Rank Checklist
        </Link>{" "}
        or{" "}
        <Link href="/loadout-builder" className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
          SWAT Loadout Builder
        </Link>
        .
      </p>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        View the official{" "}
        <a
          className="underline underline-offset-2"
          href={`https://store.steampowered.com/app/${SITE_CONFIG.steamAppId}/`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "var(--ap-accent)" }}
        >
          Ready or Not Steam store page
        </a>
        . To report a patch change or correction,{" "}
        <a className="underline underline-offset-2" href={`mailto:${SITE_CONFIG.email}`} style={{ color: "var(--ap-accent)" }}>
          email us
        </a>{" "}
        with the page URL and mission details.
      </p>
    </div>
  );
}
