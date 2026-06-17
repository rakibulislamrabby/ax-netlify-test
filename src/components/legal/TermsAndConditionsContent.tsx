import Link from "next/link";
import type { ReactNode } from "react";
import "./legal-page.css";

const LAST_UPDATED = "April 6, 2026";

const SECTIONS = [
  { id: "acceptance", title: "1. Acceptance of Terms" },
  { id: "service-description", title: "2. Service Description" },
  { id: "lifetime-deal", title: "3. Lifetime Deal Terms" },
  { id: "intellectual-property", title: "4. Intellectual Property and Confidentiality" },
  { id: "data-protection", title: "5. Data Protection and GDPR Compliance" },
  { id: "limitation-of-liability", title: "6. Limitation of Liability" },
  { id: "termination", title: "7. Termination" },
  { id: "governing-law", title: "8. Governing Law and Jurisdiction" },
  { id: "contact", title: "Contact" },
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

export function TermsAndConditionsContent() {
  return (
    <main className="legal-page">
      <div className="legal-page__inner">
        <header className="legal-page__header">
          <div className="policy-tag">Legal</div>
          <h1>Terms and Conditions</h1>
          <p className="meta" style={{ marginBottom: 0, paddingBottom: 0, borderBottom: "none" }}>
            Last Updated: <strong style={{ color: "var(--navy)" }}>{LAST_UPDATED}</strong>
          </p>
          <p className="legal-page__intro">
            Please read these Terms and Conditions carefully before using Axiler&apos;s services.
          </p>
        </header>

        <div className="legal-page__layout">
          <article className="legal-page__article">
            <div className="legal-page__sections">
              <Section id="acceptance" title="1. Acceptance of Terms">
                <p>
                  By accessing, registering for, or using Axiler&apos;s services, including Athena
                  (the &quot;Services&quot;), you irrevocably agree to be bound by these Terms and
                  Conditions. These Terms constitute a legally binding agreement between you and
                  Axiler.
                </p>
                <p>
                  If you do not agree to these Terms in their entirety, you are strictly prohibited
                  from accessing or using the Services.
                </p>
                <p>
                  Axiler reserves the unrestricted right to amend, modify, or replace these Terms at
                  any time. Such changes shall become effective immediately upon publication. Your
                  continued use of the Services constitutes binding acceptance of the revised Terms.
                </p>
              </Section>

              <Section id="service-description" title="2. Service Description">
                <p>
                  Axiler provides enterprise-grade cybersecurity services through its proprietary
                  platform:
                </p>
                <p>
                  <strong>Athena:</strong> A security solution delivering advanced threat detection,
                  DDoS mitigation, real-time monitoring, API security, proprietary threat
                  intelligence, and configurable protection mechanisms.
                </p>
                <p>
                  Axiler reserves the absolute right, at its sole discretion and without liability,
                  to modify, suspend, restrict, or discontinue any aspect of the Services at any
                  time, with or without notice.
                </p>
              </Section>

              <Section id="lifetime-deal" title="3. Lifetime Deal Terms">
                <p>For Services acquired under a &quot;Lifetime Deal&quot;:</p>
                <ul>
                  <li>
                    &quot;Lifetime&quot; shall strictly mean the commercial operational lifetime of
                    Axiler as a business entity, and not the lifetime of the user or any third party.
                  </li>
                  <li>
                    Access is limited to the core functionality available at the time of purchase,
                    subject to reasonable evolution.
                  </li>
                  <li>
                    Axiler reserves the sole and exclusive discretion to modify, replace, or
                    discontinue features after an initial twelve (12) month period.
                  </li>
                  <li>
                    Any new, enhanced, or premium features may be offered exclusively as paid
                    add-ons without obligation to include them in Lifetime Deals.
                  </li>
                  <li>
                    Support services, including response times and service levels, may be revised,
                    reduced, or restructured at any time, subject to periodic review.
                  </li>
                  <li>
                    Lifetime Deals are non-transferable, non-assignable, and non-refundable under all
                    circumstances, except where explicitly required by applicable law or approved in
                    writing by Axiler.
                  </li>
                </ul>
              </Section>

              <Section id="intellectual-property" title="4. Intellectual Property and Confidentiality">
                <p>
                  All rights, title, and interest in and to the Services—including all software,
                  source code, object code, algorithms, models, designs, documentation, and related
                  materials—are and shall remain the exclusive property of Axiler.
                </p>
                <p>You are strictly prohibited from:</p>
                <ul>
                  <li>
                    Reverse engineering, decompiling, disassembling, or otherwise attempting to derive
                    source code
                  </li>
                  <li>
                    Copying, reproducing, distributing, sublicensing, or creating derivative works
                  </li>
                  <li>
                    Accessing the Services for the purpose of building a competing product or service
                  </li>
                  <li>Disclosing or exposing any confidential or proprietary information</li>
                </ul>
                <p>
                  You acknowledge that any unauthorized use constitutes a material breach and may
                  result in immediate termination and legal action.
                </p>
                <p>
                  Axiler retains all rights to any improvements, modifications, or derivative works,
                  regardless of user feedback or input.
                </p>
              </Section>

              <Section id="data-protection" title="5. Data Protection and GDPR Compliance">
                <p>
                  Axiler processes personal data in strict accordance with the General Data Protection
                  Regulation (GDPR) and applicable data protection laws.
                </p>
                <ul>
                  <li>
                    <strong>Lawful Basis:</strong> Personal data shall only be processed where a
                    valid legal basis exists, including contractual necessity, legal obligation, or
                    legitimate interests pursued by Axiler.
                  </li>
                  <li>
                    <strong>Data Minimization:</strong> Only data strictly necessary for defined
                    purposes shall be collected and processed.
                  </li>
                  <li>
                    <strong>User Rights:</strong> You may exercise your rights of access,
                    rectification, erasure, restriction, objection, and data portability, subject
                    to legal limitations.
                  </li>
                  <li>
                    <strong>Security:</strong> Axiler implements appropriate technical and
                    organizational safeguards to protect personal data against unauthorized or
                    unlawful processing, loss, destruction, or damage.
                  </li>
                  <li>
                    <strong>International Transfers:</strong> Where data is transferred outside the
                    European Economic Area (EEA), Axiler shall implement legally recognized
                    safeguards, including Standard Contractual Clauses or equivalent mechanisms.
                  </li>
                  <li>
                    <strong>Retention:</strong> Personal data shall not be retained longer than
                    necessary, except where retention is required by law or legitimate business
                    purposes.
                  </li>
                </ul>
                <p>
                  Nothing in these Terms shall limit or exclude any rights granted under applicable
                  data protection laws.
                </p>
              </Section>

              <Section id="limitation-of-liability" title="6. Limitation of Liability">
                <p>To the maximum extent permitted by applicable law:</p>
                <ul>
                  <li>
                    Axiler&apos;s total aggregate liability arising out of or in connection with the
                    Services shall be strictly limited to the total amount paid by you in the twelve
                    (12) months preceding the event giving rise to the claim.
                  </li>
                  <li>
                    Under no circumstances shall Axiler be liable for any indirect, incidental,
                    consequential, special, punitive, or exemplary damages, including but not
                    limited to loss of profits, revenue, data, goodwill, or business opportunities.
                  </li>
                </ul>
                <p>Axiler expressly disclaims all liability for any loss or damage resulting from:</p>
                <ul>
                  <li>Cybersecurity incidents or breaches beyond its reasonable control</li>
                  <li>Third-party services, integrations, or dependencies</li>
                  <li>
                    Force majeure events, including but not limited to natural disasters, war,
                    terrorism, or infrastructure failures
                  </li>
                </ul>
                <p>
                  You acknowledge that these limitations form an essential basis of the agreement and
                  shall apply regardless of the legal theory asserted.
                </p>
              </Section>

              <Section id="termination" title="7. Termination">
                <p>
                  Axiler reserves the right to suspend or terminate your access to the Services
                  immediately, without notice or liability, if you breach these Terms or engage in
                  any activity that may harm Axiler&apos;s systems, reputation, or users.
                </p>
                <p>
                  Upon termination, all rights granted to you shall immediately cease, and you must
                  discontinue all use of the Services.
                </p>
              </Section>

              <Section id="governing-law" title="8. Governing Law and Jurisdiction">
                <p>
                  These Terms shall be governed by and construed in accordance with the applicable
                  laws determined by Axiler, without regard to conflict of law principles.
                </p>
                <p>
                  You agree that any disputes arising out of or in connection with these Terms shall
                  be subject to the exclusive jurisdiction of the competent courts designated by
                  Axiler.
                </p>
              </Section>

              <Section id="contact" title="Contact">
                <p>
                  For any inquiries regarding these Terms or data protection matters, contact us at:
                </p>
                <p>
                  <Link href="mailto:reachus@axiler.com">reachus@axiler.com</Link>
                </p>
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
                <Link href="/privacy-policy" className="legal-page__toc-link-inline">
                  Privacy Policy →
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
