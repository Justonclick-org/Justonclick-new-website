import React from "react";
import { Link } from "react-router-dom";
import { Container } from "reactstrap";
import Seo from "../../components/Seo";
import { CONTACT } from "../../utils/constants";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./Pages.css";
import "./Legal.css";

/** Change this whenever either policy's wording changes. */
const LAST_UPDATED = "7 December 2026";

const PRODUCT_PRIVACY_URL = "https://hrms.justonclick.in/privacy";

const Mail = () => <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>;
const Address = () => CONTACT.addressLines.join(", ");

function LegalLayout({ eyebrow, title, intro, seo, sections }) {
  useScrollReveal();
  return (
    <main className="joclegal-wrap">
      <Seo {...seo} />
      <section className="jocpage-hero">
        <span className="jocpage-hero-grid" />
        <Container>
          <div className="jocpage-hero-inner">
            <span className="jocpage-eyebrow joc-reveal joc-rv-drop">{eyebrow}</span>
            <h1 className="jocpage-title joc-reveal joc-rv-blur">
              <span>{title}</span>
            </h1>
            <p className="jocpage-text joc-reveal joc-rv-left">{intro}</p>
            <p className="joclegal-updated joc-reveal">Last updated: {LAST_UPDATED}</p>
          </div>
        </Container>
      </section>

      <section className="joclegal-body">
        <Container>
          <div className="joclegal-grid">
            <nav className="joclegal-toc" aria-label="On this page">
              <strong>On this page</strong>
              <ol>
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.title}</a>
                  </li>
                ))}
              </ol>
            </nav>
            <article className="joclegal-content">
              {sections.map((s, i) => (
                <section key={s.id} id={s.id}>
                  <h2>
                    {i + 1}. {s.title}
                  </h2>
                  {s.body}
                </section>
              ))}
            </article>
          </div>
        </Container>
      </section>
    </main>
  );
}

const PRIVACY_SECTIONS = [
  {
    id: "scope",
    title: "Who we are and what this covers",
    body: (
      <>
        <p>
          Justonclick ("we", "us", "our") is a software development company based at <Address />.
          This policy explains how we handle personal data when you visit{" "}
          <strong>justonclick.in</strong> or contact us through it.
        </p>
        <p>
          It does not cover data inside our products — Justonclick HRMS &amp; Payroll,
          Justonclick Sprintelora and Justonclick Docelora. In those products your employer or
          organization decides what is recorded, and we process it on their behalf under our
          agreement with them. See the <a href={PRODUCT_PRIVACY_URL} target="_blank" rel="noreferrer">product
          privacy policy</a> for how that data is handled.
        </p>
      </>
    ),
  },
  {
    id: "collect",
    title: "What we collect",
    body: (
      <>
        <p>
          <strong>Information you send us.</strong> The contact, demo request and careers forms on
          this site do not store anything on our servers. When you submit one, your own email app
          opens with your details filled in, and we receive them only if you send that email. That
          typically includes your name, email address, phone number, company, the service or
          product you're interested in, your message and, for job applications, your CV and any
          links you include. We also receive whatever you send when you email or call us directly.
        </p>
        <p>
          <strong>Usage data.</strong> We use Google Tag Manager to load Google Analytics 4, which,
          with your permission, sets cookies to measure how the site is used: pages viewed, how you arrived, device and
          browser type, approximate location and similar technical details. We also record when
          someone clicks a contact or demo button, starts a form or opens the email to send it. We
          never send the contents of form fields to analytics.
        </p>
        <p>
          <strong>Embedded map.</strong> The contact page shows our office on an embedded Google
          Map, which Google may use to set its own cookies when the page loads.
        </p>
      </>
    ),
  },
  {
    id: "use",
    title: "How we use it",
    body: (
      <ul>
        <li>To reply to your enquiry, arrange a demo or consultation, and send proposals you ask for.</li>
        <li>To consider job applications and, as the careers page says, to keep your CV on file for upcoming roles.</li>
        <li>To understand which pages and services interest visitors, and to improve the site.</li>
        <li>To keep the site secure and comply with legal obligations.</li>
      </ul>
    ),
  },
  {
    id: "share",
    title: "Who we share it with",
    body: (
      <>
        <p>
          We do not sell personal data. We share it only with service providers that help us run
          the site and our communications — Google (Analytics, Tag Manager and Maps) and our email
          provider — and where the law requires us to.
        </p>
        <p>
          These providers may process data outside India. When they do, they handle it under their
          own privacy terms and safeguards.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies and your choices",
    body: (
      <>
        <p>
          Analytics cookies are set by Google Analytics only after you choose "Allow analytics"
          in the cookie notice. Until then, Google Consent Mode keeps analytics cookies off and
          only cookieless, aggregate measurements are sent. You can change your choice at any
          time with "Cookie settings" in the footer, block or delete cookies in your browser
          settings, or install Google's{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer">
            Analytics opt-out browser add-on
          </a>
          . The site still works without them.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    title: "How long we keep it",
    body: (
      <p>
        We keep enquiry emails for as long as we need them to respond and to follow up on the
        conversation, and CVs for as long as they may be relevant to upcoming roles. You can ask us
        to delete them at any time, unless the law requires us to keep them. Analytics data is kept
        according to the retention period set in Google Analytics.
      </p>
    ),
  },
  {
    id: "rights",
    title: "Your rights",
    body: (
      <>
        <p>
          Subject to applicable law, including India's Digital Personal Data Protection Act, 2023,
          you can ask us to:
        </p>
        <ul>
          <li>tell you what personal data we hold about you and how we use it;</li>
          <li>correct, complete or update it;</li>
          <li>delete it, or withdraw consent you gave earlier;</li>
          <li>address a grievance about how we handled it.</li>
        </ul>
        <p>
          Email <Mail /> and we'll respond as soon as we can. If you use one of our products through
          your employer, ask your organization's HR or administrator first, because they control
          that account.
        </p>
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    body: (
      <p>
        The site is served over HTTPS, and access to the inboxes and tools that receive your
        details is limited to the people who need it. No method of transmission or storage is
        completely secure, so please don't send highly sensitive information, such as bank or
        identity numbers, through the forms or by email.
      </p>
    ),
  },
  {
    id: "children",
    title: "Children",
    body: (
      <p>
        This site is meant for businesses and job seekers. It is not directed at children, and we
        do not knowingly collect personal data from anyone under 18.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: (
      <p>
        We may update this policy as the site or the law changes. The date at the top shows when it
        last changed.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact and grievances",
    body: (
      <p>
        For any question, request or grievance about this policy, email <Mail />, call{" "}
        <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>, or write to Justonclick, <Address />.
      </p>
    ),
  },
];

const TERMS_SECTIONS = [
  {
    id: "acceptance",
    title: "About these terms",
    body: (
      <p>
        These terms apply to your use of <strong>justonclick.in</strong>, operated by Justonclick,{" "}
        <Address />. By using the site you agree to them. If you don't agree, please don't use the
        site.
      </p>
    ),
  },
  {
    id: "products",
    title: "Our products and services",
    body: (
      <p>
        The site describes our software development services and our products — Justonclick HRMS
        &amp; Payroll, Justonclick Sprintelora and Justonclick Docelora. Using a product or
        engaging us for services is governed by the separate agreement, proposal or subscription
        terms we sign with your organization, not by these website terms. Product descriptions,
        features and availability may change, and nothing on the site is a binding offer.
      </p>
    ),
  },
  {
    id: "content",
    title: "Content and intellectual property",
    body: (
      <p>
        The text, design, graphics, logos, screenshots and code of this site, and the Justonclick,
        Sprintelora and Docelora names and logos, belong to Justonclick or its licensors. You may
        view and share pages for your own information, but you may not copy, modify, republish or
        use them commercially without our written permission. Client names and project screenshots
        shown in case studies belong to their respective owners.
      </p>
    ),
  },
  {
    id: "use",
    title: "Acceptable use",
    body: (
      <ul>
        <li>Don't attempt to break, overload or gain unauthorized access to the site or our products.</li>
        <li>Don't use the site to send spam, malware or unlawful content.</li>
        <li>Don't scrape or copy the site in bulk, or misrepresent your connection with Justonclick.</li>
      </ul>
    ),
  },
  {
    id: "accuracy",
    title: "Information on this site",
    body: (
      <p>
        We work to keep the site accurate and up to date, but the content is general information,
        provided "as is", and is not professional, legal, tax or payroll advice. Figures and outcomes
        described in case studies reflect specific projects and are not a guarantee of results for
        yours.
      </p>
    ),
  },
  {
    id: "links",
    title: "Links to other sites",
    body: (
      <p>
        The site links to our product applications and to third-party sites such as LinkedIn and
        Google Maps. Third-party sites have their own terms and privacy policies, and we are not
        responsible for their content.
      </p>
    ),
  },
  {
    id: "liability",
    title: "Limitation of liability",
    body: (
      <p>
        To the extent the law allows, Justonclick is not liable for any indirect or consequential
        loss arising from your use of this website or reliance on its content. Nothing in these terms
        limits liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: "privacy",
    title: "Privacy",
    body: (
      <p>
        How we handle personal data from this site is explained in our{" "}
        <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>
    ),
  },
  {
    id: "law",
    title: "Governing law",
    body: (
      <p>
        These terms are governed by the laws of India. Any dispute relating to this site is subject
        to the jurisdiction of the courts at Pune, Maharashtra.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Changes and contact",
    body: (
      <p>
        We may update these terms from time to time; the date at the top shows the latest version.
        Questions? Email <Mail /> or call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
      </p>
    ),
  },
];

export function PrivacyPolicy() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy Policy"
      intro="How Justonclick collects, uses and protects personal data when you visit justonclick.in or get in touch with us."
      seo={{
        title: "Privacy Policy | Justonclick",
        description:
          "How Justonclick handles personal data on justonclick.in: enquiries, job applications, analytics cookies, your rights and how to contact us.",
        path: "/privacy-policy",
        breadcrumbs: [{ name: "Privacy Policy", path: "/privacy-policy" }],
      }}
      sections={PRIVACY_SECTIONS}
    />
  );
}

export function Terms() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of Use"
      intro="The terms that apply when you use justonclick.in."
      seo={{
        title: "Terms of Use | Justonclick",
        description:
          "Terms of use for the Justonclick website: content and intellectual property, acceptable use, links, liability and governing law.",
        path: "/terms",
        breadcrumbs: [{ name: "Terms of Use", path: "/terms" }],
      }}
      sections={TERMS_SECTIONS}
    />
  );
}
