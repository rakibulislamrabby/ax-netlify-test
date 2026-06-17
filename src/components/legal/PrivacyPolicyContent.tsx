import Link from "next/link";
import type { ReactNode } from "react";
import "./legal-page.css";

const LAST_UPDATED = "March 12, 2026";

const SECTIONS = [
  { id: "scope", title: "1. Scope of This Privacy Policy" },
  { id: "information-we-collect", title: "2. Information We Collect" },
  { id: "cookies", title: "3. Cookies and Tracking Technologies" },
  { id: "legal-basis", title: "4. Legal Basis for Processing" },
  { id: "how-we-use", title: "5. How We Use Information" },
  { id: "data-sharing", title: "6. Data Sharing" },
  { id: "international-transfers", title: "7. International Data Transfers" },
  { id: "data-retention", title: "8. Data Retention" },
  { id: "security", title: "9. Security Measures" },
  { id: "rights", title: "10. Your Privacy Rights" },
  { id: "children", title: "11. Children's Privacy" },
  { id: "changes", title: "12. Changes to This Privacy Policy" },
  { id: "contact", title: "13. Contact Information" },
] as const;

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id}>
      <h2 className="legal-page__section-title">{title}</h2>
      <div className="legal-page__section-body">{children}</div>
    </section>
  );
}

export function PrivacyPolicyContent() {
  return (
    <main className="legal-page">
      <div className="legal-page__inner">
        <header className="legal-page__header">
          <div className="policy-tag">Legal</div>
          <h1>Privacy Policy</h1>
          <p className="meta" style={{ marginBottom: 0, paddingBottom: 0, borderBottom: "none" }}>
            Last Updated: <strong style={{ color: "var(--navy)" }}>{LAST_UPDATED}</strong>
          </p>
          <p className="legal-page__intro">
            Axiler (&quot;Axiler&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) respects your
            privacy and is committed to protecting your personal information.
          </p>
          <p className="legal-page__intro">
            Our privacy and security practices align with globally recognized frameworks
            including GDPR, ISO/IEC 27001, and SOC 2.
          </p>
        </header>

        <div className="legal-page__layout">
          <article className="legal-page__article">
            <div className="legal-page__sections">
              <Section id="scope" title="1. Scope of This Privacy Policy">
                <p>This Privacy Policy describes how information is collected when users:</p>
                <ul>
                  <li>Visit our website</li>
                  <li>Contact us through website forms</li>
                  <li>Interact with website content</li>
                </ul>
              </Section>

              <Section id="information-we-collect" title="2. Information We Collect">
                <p>We may collect information such as:</p>
                <ul>
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Technical browser/device data</li>
                </ul>
              </Section>

              <Section id="cookies" title="3. Cookies and Tracking Technologies">
                <p>Cookies help improve functionality, security, and performance.</p>
              </Section>

              <Section id="legal-basis" title="4. Legal Basis for Processing">
                <div className="legal-page__pill-grid">
                  <div className="legal-page__pill">Legitimate Interest</div>
                  <div className="legal-page__pill">Consent</div>
                  <div className="legal-page__pill">Legal Obligations</div>
                </div>
              </Section>

              <Section id="how-we-use" title="5. How We Use Information">
                <ul>
                  <li>Respond to inquiries</li>
                  <li>Improve services</li>
                  <li>Ensure security</li>
                </ul>
              </Section>

              <Section id="data-sharing" title="6. Data Sharing">
                <p>We do not sell personal data.</p>
              </Section>

              <Section id="international-transfers" title="7. International Data Transfers">
                <p>Data may be processed internationally with safeguards.</p>
              </Section>

              <Section id="data-retention" title="8. Data Retention">
                <p>Data is retained only as long as necessary.</p>
              </Section>

              <Section id="security" title="9. Security Measures">
                <ul>
                  <li>HTTPS/TLS encryption</li>
                  <li>Access controls</li>
                  <li>Monitoring</li>
                </ul>
              </Section>

              <Section id="rights" title="10. Your Privacy Rights">
                <p>
                  Contact us at{" "}
                  <Link href="mailto:reachus@axiler.com">reachus@axiler.com</Link>
                </p>
              </Section>

              <Section id="children" title="11. Children's Privacy">
                <p>We do not knowingly collect children&apos;s data.</p>
              </Section>

              <Section id="changes" title="12. Changes to This Privacy Policy">
                <p>This policy may be updated periodically.</p>
              </Section>

              <Section id="contact" title="13. Contact Information">
                <div className="legal-page__contact-box">
                  <p className="legal-page__contact-box-title">Axiler Privacy Team</p>
                  <p>
                    <Link href="mailto:reachus@axiler.com">reachus@axiler.com</Link>
                  </p>
                </div>
              </Section>
            </div>
          </article>

          <aside className="legal-page__aside" aria-label="On this page">
            <div className="legal-page__toc">
              <p className="legal-page__toc-title">On this page</p>
              <nav className="legal-page__toc-nav">
                {SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="legal-page__toc-link"
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
              <div className="legal-page__toc-footer">
                <p className="legal-page__toc-label">Need help?</p>
                <Link href="mailto:reachus@axiler.com" className="legal-page__toc-email">
                  reachus@axiler.com
                </Link>
                <p style={{ marginTop: 16 }}>
                  <Link href="/terms-condition" className="legal-page__toc-link-inline">
                    Terms and Conditions →
                  </Link>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
