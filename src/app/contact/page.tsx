import { pageMetadata } from "@/lib/page-metadata";
import { SITE_CONFIG } from "@/lib/site";

export const metadata = pageMetadata("/contact", {
  title: "Contact",
  description: `Contact ${SITE_CONFIG.name} for patch updates, soft objective corrections, or copyright inquiries.`,
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-semibold" style={{ color: "var(--ap-text)" }}>
        Contact
      </h1>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ap-muted)" }}>
        Spotted a new Ready or Not patch change, DLC soft objective update, or correction? Email us at{" "}
        <a href={`mailto:${SITE_CONFIG.email}`} className="underline underline-offset-2" style={{ color: "var(--ap-accent)" }}>
          {SITE_CONFIG.email}
        </a>
        .
      </p>
    </div>
  );
}
