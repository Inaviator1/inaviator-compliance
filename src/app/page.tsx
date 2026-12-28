import Image from "next/image";
import { InaviatorLogo } from "@/components/InaviatorLogo";
import { AuditProvider, IntakeSection, ReadinessSection } from "@/components/AuditFlow";
import { Countdown } from "@/components/Countdown";
import { SiteHeader } from "@/components/SiteHeader";

const DISCLAIMER =
  "Inaviator Compliance provides 14 CFR Part 5 SMS documentation and implementation support. We are not an FAA inspector, designated representative, or legal counsel; the operator's designated Accountable Executive retains final review and sign-off authority for the FAA Declaration of Compliance.";

const PILLARS = [
  {
    code: "01",
    title: "Safety Policy",
    body: "A tailored SMS Manual aligned to the operator's existing GOM and OpSpecs, an Accountable Executive charter, and emergency response procedures written so the duty crew can follow them.",
  },
  {
    code: "02",
    title: "Safety Risk Management",
    body: "Hazard identification workflows, 5×5 risk-assessment matrices, and operational change-management templates for fleet, route, and procedure changes.",
  },
  {
    code: "03",
    title: "Safety Assurance",
    body: "Internal audit checklists, corrective-action trackers, and safety performance indicators the Accountable Executive can review without a second translation.",
  },
  {
    code: "04",
    title: "Safety Promotion",
    body: "Crew training briefs, safety communication templates, and the complete FAA Declaration of Compliance Readiness Package.",
  },
];

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <AuditProvider>
      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div>
              <p className="eyebrow">FAA Part 135 SMS compliance documentation</p>
              <h1>Part 5 manuals a charter crew will actually use.</h1>
              <p className="hero-copy">
                Done-for-you 14 CFR Part 5 SMS documentation for small-to-midsize charter operators. Built by a corporate pilot with Part 135 charter experience, in plain English, and aligned to the GOM you already fly.
              </p>
              <div className="hero-actions">
                <a className="button" href="#audit">
                  Request Free SMS Gap Audit
                </a>
                <a className="button button-ghost" href="#readiness">
                  Take 60-Second Readiness Check
                </a>
              </div>
              <ul className="hero-facts">
                <li>Packages from $2,950 flat</li>
                <li>2–3 weeks for documentation</li>
                <li>Async by email</li>
              </ul>
              <Countdown />
            </div>
            <figure className="hero-visual">
              <Image
                src="/images/hero-ramp.jpg"
                alt="A Gulfstream parked on a quiet FBO ramp at golden hour"
                fill
                priority
                sizes="(max-width: 860px) 100vw, 46vw"
              />
            </figure>
          </div>
        </section>

        <section className="section" id="pillars">
          <div className="wrap">
            <p className="eyebrow">What we deliver</p>
            <h2>The four pillars of 14 CFR Part 5</h2>
            <p className="lede">
              The package is built around the rule, not a generic safety binder. Each pillar maps to the documents and working tools an operator needs before the Accountable Executive signs the declaration.
            </p>
            <div className="pillar-grid">
              {PILLARS.map((pillar) => (
                <article key={pillar.code} className="pillar-card">
                  <p className="pillar-code">{pillar.code}</p>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </article>
              ))}
            </div>
            <p className="fine-print">
              Under 14 CFR § 5.9(e), the single-pilot exemptions apply only when one pilot is the sole individual performing all functions related to conducting or directly supporting the safe operation of the aircraft. A one-aircraft operator with additional pilots or other operational staff needs the full Part 5 provisions. We confirm eligibility at the Gap Audit.
            </p>
          </div>
        </section>

        <section className="section section-alt" id="founder">
          <div className="wrap founder-grid">
            <figure className="founder-photo">
              <Image
                src="/images/london-founder.jpg"
                alt="London Harrah smiling in pilot uniform beside a jet"
                fill
                sizes="(max-width: 860px) min(100vw - 32px, 420px), 38vw"
              />
            </figure>
            <article className="founder-note">
              <h2>A Note from Our Founder</h2>
              <p>
                Safety in aviation has never been about paperwork to me. Earlier in my career, I spent eight years in the U.S. Navy working in aircraft carrier flight operations, and later had the privilege of flying for two Part 135 charter operators. Across both worlds, I learned the same quiet lesson: the strongest safety cultures are built on clear communication, practical habits, and systems that actually make sense to the people flying and maintaining the aircraft.
              </p>
              <p>
                With the May 28, 2027 Part 5 deadline approaching, I know many certificate holders and Directors of Operations are carrying a lot on their shoulders—keeping crews supported, clients taken care of, and airplanes moving safely, all while trying to stand up a formal Safety Management System.
              </p>
              <p>
                I started Inaviator Compliance to offer a steady, straightforward hand through that process. There are good software platforms and consulting groups across the industry, each serving different kinds of operations. Our focus is simply a little closer to the flight deck: taking the time to understand how your team actually operates, writing every policy and procedure in plain English, and giving you a complete, FAA-ready manual you can use with confidence—without adding unnecessary noise to your week.
              </p>
              <p>
                Whether you operate a single aircraft or a growing fleet, you&apos;re always welcome to reach out. We&apos;re here to help make the path to compliance calm, clear, and manageable.
              </p>
              <p className="founder-signoff">— London Harrah, Founder, Inaviator Compliance</p>
              <p className="credential-strip">Corporate Pilot · Two Part 135 Operations · U.S. Navy Veteran</p>
            </article>
          </div>
        </section>

        <ReadinessSection />

        <section className="section" id="pricing">
          <div className="wrap">
            <p className="eyebrow">Transparent pricing</p>
            <h2>A fixed fee, published before the first email</h2>
            <p className="lede">
              Each package is a fixed fee, sized to the fleet, and written from a flight-deck perspective so the manual matches the way your team already operates.
            </p>
            <div className="price-grid price-grid-tiers">
              <article className="price-card">
                <p className="price-kicker">Qualifying Single-Pilot</p>
                <h3>Right-sized Part 5 package</h3>
                <p className="price">
                  $2,950 <span>flat</span>
                </p>
                <ul>
                  <li>For a § 5.9(e) operation where one pilot performs every related function</li>
                  <li>Tailored hazard-reporting workflow</li>
                  <li>Risk matrix for the operation you actually fly</li>
                  <li>FAA Declaration of Compliance readiness package</li>
                </ul>
                <a className="button button-ghost" href="#audit">
                  Request Free SMS Gap Audit
                </a>
              </article>
              <article className="price-card featured">
                <p className="price-kicker">Small Fleet (2–5 Aircraft)</p>
                <p className="popular-badge">Most Popular</p>
                <h3>Full tailored 4-pillar SMS</h3>
                <p className="price">
                  $4,950 <span>flat</span>
                </p>
                <ul>
                  <li>Part 5 SMS Manual mapped to your GOM and OpSpecs</li>
                  <li>5×5 risk-assessment matrices</li>
                  <li>Internal audit checklists and crew training briefs</li>
                  <li>Declaration of Compliance readiness package</li>
                </ul>
                <a className="button" href="#audit">
                  Request Free SMS Gap Audit
                </a>
              </article>
              <article className="price-card">
                <p className="price-kicker">Multi-Aircraft (6+ Aircraft)</p>
                <h3>Multi-base Part 5 architecture</h3>
                <p className="price">
                  $7,950 <span>flat</span>
                </p>
                <ul>
                  <li>Multi-aircraft and multi-base SMS architecture</li>
                  <li>Expanded safety assurance and internal audit program</li>
                  <li>Department-head briefings</li>
                  <li>Full Declaration readiness</li>
                </ul>
                <a className="button button-ghost" href="#audit">
                  Request Free SMS Gap Audit
                </a>
              </article>
            </div>
            <article className="retainer-banner">
              <div>
                <p className="price-kicker">All tiers · after the manual is in use</p>
                <h3>Ongoing SMS Upkeep &amp; Audit-Prep Retainer</h3>
                <p className="price">
                  $450 <span>/ month</span>
                </p>
                <ul>
                  <li>Monthly safety-meeting minutes</li>
                  <li>Hazard log and corrective-action tracking</li>
                  <li>Quarterly risk-register updates</li>
                  <li>Annual internal safety audit prep</li>
                  <li>Continuous FAA guidance monitoring</li>
                </ul>
              </div>
              <a className="button button-ghost" href="#audit">
                Ask about the retainer
              </a>
            </article>
            <p className="fine-print">
              The $2,950 package is for a qualifying single-pilot operation under 14 CFR § 5.9(e): one pilot is the sole individual performing all functions related to conducting or directly supporting the safe operation of the aircraft. A one-aircraft operator with additional pilots or other operational staff needs the full Part 5 provisions. We confirm eligibility at the Gap Audit.
            </p>
            <p className="fine-print">
              The 2–3 weeks covers delivery of the tailored documentation, counted from when we have the operator&apos;s materials. The operator then puts the SMS into practice before signing its Declaration of Compliance.
            </p>

            <ol className="steps">
              <li>
                <span>01</span>
                <h3>Free Gap Audit and GOM / OpSpecs intake</h3>
                <p>You send the certificate picture by the form or by email. We return the gaps against Part 5.</p>
              </li>
              <li>
                <span>02</span>
                <h3>Tailored SMS Manual and toolkit drafted</h3>
                <p>Policy, risk, assurance, and promotion documents are written to the fleet and the manuals already in use.</p>
              </li>
              <li>
                <span>03</span>
                <h3>Accountable Executive review and FAA Declaration readiness</h3>
                <p>The designated Accountable Executive reviews, revises, and retains sign-off authority for the declaration.</p>
              </li>
            </ol>
            <p className="disclaimer-note">{DISCLAIMER}</p>
          </div>
        </section>

        <section className="section section-alt" id="records">
          <div className="wrap records-card">
            <div>
              <p className="eyebrow">Also available</p>
              <h2>Aircraft Records Desk Reviews &amp; Resale-Readiness Reports</h2>
              <p>
                Logbook indexing, AD/SB status tables, life-limited parts tracking, and Form 337 / damage history for turbine buyers, sellers, and brokers. A separate desk review when the aircraft file needs the same discipline as the SMS file.
              </p>
            </div>
            <a className="button button-ghost" href="mailto:London@inaviatorcompliance.com?subject=Aircraft%20records%20desk%20review">
              Email about a records review
            </a>
          </div>
        </section>

        <section className="cleared-banner" aria-labelledby="cleared-heading">
          <div className="cleared-media">
            <Image
              src="/images/cleared-climb.jpg"
              alt="A Gulfstream climbing above morning clouds into a golden sunrise"
              fill
              sizes="100vw"
            />
          </div>
          <div className="cleared-scrim">
            <div className="wrap">
              <p className="eyebrow">Cleared for May 2027</p>
              <h2 id="cleared-heading">Accomplishing your compliance goal</h2>
              <p>
                The Declaration of Compliance is the finish, not the start. A free gap audit shows what the certificate still needs before May 28, 2027.
              </p>
              <a className="button" href="#audit">
                Request Free SMS Gap Audit
              </a>
            </div>
          </div>
        </section>

        <IntakeSection />
      </main>
      </AuditProvider>

      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <InaviatorLogo variant="dark" />
            <p>A division of Inaviator LLC</p>
            <p>
              <a href="mailto:London@inaviatorcompliance.com">London@inaviatorcompliance.com</a>
            </p>
            <p>inaviatorcompliance.com</p>
          </div>
          <p className="footer-disclaimer">{DISCLAIMER}</p>
        </div>
      </footer>
    </>
  );
}
