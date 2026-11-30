import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Cold Outreach Sequencer",
  description: "Privacy policy for Cold Outreach Sequencer, a personal email tool.",
  robots: { index: false, follow: true },
};

const section = { marginTop: "2rem" } as const;
const heading = { fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.5rem" } as const;
const list = { paddingLeft: "1.25rem", listStyle: "disc", lineHeight: 1.7 } as const;

export default function PrivacyPage() {
  return (
    <main
      style={{
        maxWidth: "44rem",
        margin: "0 auto",
        padding: "4rem 1.5rem 5rem",
        lineHeight: 1.7,
        color: "var(--ink)",
      }}
    >
      <p style={{ fontSize: "0.9rem", opacity: 0.7 }}>Cold Outreach Sequencer</p>
      <h1 style={{ fontSize: "2rem", fontWeight: 700, marginTop: "0.25rem" }}>Privacy Policy</h1>
      <p style={{ fontSize: "0.9rem", opacity: 0.7 }}>Last updated: November 30, 2026</p>

      <section style={section}>
        <p>
          Cold Outreach Sequencer is a personal tool. Its only user is the owner of this website,
          who uses it to send their own job-search emails from their own Gmail account, scheduled
          from a Google Sheet they control. It is not offered to the public.
        </p>
      </section>

      <section style={section}>
        <h2 style={heading}>What it accesses</h2>
        <ul style={list}>
          <li>Gmail: sends emails the owner wrote, keeps follow-ups in the same thread, and checks those threads for replies and bounces.</li>
          <li>Google Sheets: reads the send queue and records the status of each email.</li>
          <li>Google Drive (read-only): attaches a file the owner chooses, such as a resume.</li>
          <li>Apps Script triggers: runs the queue on a schedule.</li>
        </ul>
      </section>

      <section style={section}>
        <h2 style={heading}>How data is used</h2>
        <p>
          Data from these Google services is used only to run the owner&apos;s own outreach. It is
          not sold, not used for advertising, and not shared with anyone for their own use. Use of
          information received from Google APIs adheres to the{" "}
          <a
            href="https://developers.google.com/terms/api-services-user-data-policy"
            style={{ color: "var(--blue)", textDecoration: "underline" }}
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </p>
      </section>

      <section style={section}>
        <h2 style={heading}>Removing access</h2>
        <p>
          The owner can revoke the tool&apos;s access at any time from the Google Account page for
          third-party connections.
        </p>
      </section>

      <section style={section}>
        <h2 style={heading}>Contact</h2>
        <p>
          For questions about this policy, use the contact links on the{" "}
          <Link href="/" style={{ color: "var(--blue)", textDecoration: "underline" }}>
            home page
          </Link>
          .
        </p>
      </section>
    </main>
  );
}
