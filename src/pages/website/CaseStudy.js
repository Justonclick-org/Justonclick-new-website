import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "reactstrap";
import {
  ArrowRight,
  ArrowUpRight,
  Users,
  Stethoscope,
  Building2,
  Target,
  Layers3,
  Cpu,
  ImageIcon,
  Workflow,
  AlertTriangle,
  TrendingUp,
  BadgeIndianRupee,
  Quote,
  ShieldCheck,
  CheckCircle2,
  Globe,
  FileText,
  Leaf,
} from "lucide-react";
import Seo from "../../components/Seo";
import TrackedLink from "../../components/TrackedLink";
import { CTA_LOCATION } from "../../utils/analytics";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import heroImg from "../../components/assets/case-studies-hero.jpg";
import hrmsShot from "../../components/assets/products/hrms-home.jpg";
import { CLIENTS, TESTIMONIALS } from "./clientsData";
import "./CaseStudy.css";

const CASES = [
  {
    id: "hrms-payroll",
    num: "01",
    title: "Justonclick HRMS & Payroll",
    tag: "In-house product",
    accent: "blue",
    reveal: "joc-rv-left",
    icon: Users,
    background:
      "In-house product — designed, built, and operated by Justonclick for its own HR & payroll operations.",
    meta: [
      {
        icon: Building2,
        label: "Industry",
        value: "Human Resources & Payroll Technology (horizontal, cross-industry)",
      },
      {
        icon: Globe,
        label: "Live Link",
        value: "https://hrms.justonclick.in/",
        href: "https://hrms.justonclick.in/",
      },
    ],
    problem:
      "Most growing businesses start HR and payroll on spreadsheets and disconnected biometric devices. That approach works at a small scale, but creates real risk as headcount grows: manual reconciliation errors, missed statutory compliance updates (PF, ESI, TDS), no self-service for employees, and no way to answer a headcount or cost question quickly.",
    objectives: [
      "Bring attendance, leave, payroll, and compliance into a single system",
      "Automate statutory compliance rather than track it manually",
      "Give employees a modern self-service experience",
      "Provide leadership with real-time HR and cost visibility",
    ],
    architecture:
      "A single platform covering the full employee lifecycle — from onboarding through payroll to performance management — with statutory compliance rules built into every payroll run rather than applied manually after the fact.",
    stack: ["React", "Node.js", "PostgreSQL", "Android app", "Biometric & attendance integrations"],
    screenshot: hrmsShot,
    screens:
      "Add product screenshots of the attendance, payroll, and self-service screens here.",
    process: [
      "Map HR policies & statutory rules",
      "Design payroll & compliance engine",
      "Build attendance, payroll & self-service",
      "Roll out internally & iterate",
    ],
    processNote:
      "Compliance rules live in configuration rather than code, so a statutory change doesn't have to wait for a new release.",
    challenges:
      "Designing a compliance rule engine flexible enough to handle statutory changes (PF, ESI, TDS) without requiring a code change for every regulatory update.",
    results: [
      "Attendance, leave, payroll and statutory deductions brought into one monthly payroll run",
      "Statutory compliance risk reduced through built-in rule engines, applied automatically every cycle",
      "HR data centralized in one auditable system instead of scattered spreadsheets",
      "Every employee given a modern self-service experience, reducing routine HR queries",
    ],
  },
  {
    id: "astra-dental",
    num: "02",
    title: "Astra Dental Clinic",
    tag: "Client project",
    accent: "orange",
    reveal: "joc-rv-right",
    icon: Stethoscope,
    background:
      "Astra Dental Clinic — a cosmetic and restorative dental clinic in Chembur, Mumbai, led by Dr. Amit Pawar (BDS, MDS).",
    meta: [
      {
        icon: Building2,
        label: "Industry",
        value: "Healthcare — Dental Clinic",
      },
      {
        icon: Globe,
        label: "Live Link",
        value: "https://astradental.co.in/",
        href: "https://astradental.co.in/",
      },
    ],
    problem:
      "Patients choosing a dentist compare clinics online before they ever call. Astra Dental needed a website that reflected the care patients experience in the clinic, explained each treatment clearly, ranked for people searching for a dentist in Chembur, and made booking a visit as quick as sending a message.",
    objectives: [
      "Present the clinic, the doctor, and every treatment with clarity and credibility",
      "Turn visitors into booked appointments with as little friction as possible",
      "Be found by patients searching for dental care in Chembur and Mumbai",
      "Deliver a fast, mobile-first site patients can use on any device",
    ],
    architecture:
      "A React single-page site with a dedicated page for each treatment — implants, root canal, braces & aligners, cosmetic and paediatric dentistry, and smile makeovers — plus gallery, pricing, FAQs, team, and legal pages. The appointment form opens WhatsApp with the patient's details pre-filled, so the clinic receives booking requests where it already works, with no back-end to maintain.",
    stack: ["React", "Vite", "React Router", "Bootstrap", "WhatsApp booking", "Google Analytics 4"],
    screenshot: CLIENTS.find((c) => c.id === "astra-dental").screenshot,
    process: ["Content & treatment structure", "Design", "Build & local SEO", "Launch"],
    processNote:
      "Each treatment got its own page with its own search metadata, so the site can rank for the specific treatment a patient is searching for, not only the clinic's name.",
    challenges:
      "Making booking effortless without adding a booking system the clinic would have to run — solved by handing the patient's details straight to WhatsApp, the channel the clinic already answers every day.",
    results: [
      "Live production website at astradental.co.in, serving as the clinic's primary web presence",
      "Patients can book an appointment or start a WhatsApp consultation from any page",
      "Dedicated, search-optimized pages for each treatment, with local SEO for Chembur and Mumbai",
      "Responsive experience across desktop, tablet, and mobile",
    ],
    quote: TESTIMONIALS.find((c) => c.id === "astra-dental")?.testimonial,
  },
  {
    id: "local-credit-solutions",
    num: "03",
    title: "Local Credit Solutions",
    tag: "Client project",
    accent: "blue",
    reveal: "joc-rv-zoom",
    icon: BadgeIndianRupee,
    background:
      "Local Credit Solutions — a digital KYC verification and fraud-prevention provider for businesses.",
    meta: [
      {
        icon: Building2,
        label: "Industry",
        value: "Financial Services — KYC Verification & Fraud Prevention",
      },
      {
        icon: Globe,
        label: "Live Link",
        value: "https://lcsolution.in/",
        href: "https://lcsolution.in/",
      },
    ],
    problem:
      "Identity verification and fraud-prevention services carry a higher trust bar than most other categories. Local Credit Solutions needed visitors to understand what was being offered quickly and clearly, and to feel confident before sharing any personal or financial information — without an existing site built to convey that credibility.",
    objectives: [
      "Design and build a professional, trustworthy web presence",
      "Explain KYC and fraud-prevention services in plain, trust-building language",
      "Deliver a responsive, production-ready site across devices",
      "Launch and hand over the finished site to the client's team",
    ],
    architecture:
      "A custom business website built from the ground up — no generic template — with content structured around the client's KYC verification and fraud-prevention services and a clear path to the client login.",
    stack: ["React front end", "Responsive design system"],
    screenshot: CLIENTS.find((c) => c.id === "local-credit-solutions").screenshot,
    screens: "Add screenshots of inner pages of lcsolution.in here, with client permission.",
    process: ["Design & content structure", "Build", "Launch", "Handover"],
    processNote:
      "Content structure was settled before visual design, so the site reads clearly for first-time visitors.",
    challenges:
      "Explaining KYC verification and fraud-prevention services so a non-technical audience could navigate confidently, without the site feeling like a sales pitch.",
    results: [
      "Live production website at lcsolution.in, serving as the company's primary web presence",
      "KYC verification and fraud-prevention services explained in plain, trust-building language",
      "Responsive experience across desktop, tablet, and mobile",
      "A clear route for existing customers to the client login",
    ],
    quote: TESTIMONIALS.find((c) => c.id === "local-credit-solutions")?.testimonial,
  },
  {
    id: "deva-bio-engineering",
    num: "04",
    title: "Deva Bio Engineering",
    tag: "Client project",
    accent: "orange",
    reveal: "joc-rv-left",
    icon: Leaf,
    background:
      "Deva Bio Engineering Private Limited — a renewable energy company in Beed, Maharashtra, promoted by Devidas Sanap, developing compressed biogas (CBG) and biogas plants.",
    meta: [
      {
        icon: Building2,
        label: "Industry",
        value: "Renewable Energy — Biogas & CBG Engineering",
      },
      {
        icon: Globe,
        label: "Live Link",
        value: "https://devabioengineering.in/",
        href: "https://devabioengineering.in/",
      },
    ],
    problem:
      "Industrial and agricultural biogas projects involve complex technical specifications, feedstock planning, and regulatory expectations. Deva Bio Engineering needed a credible digital presence to present its compressed biogas (CBG) capabilities, document its flagship 5 TPD Shivni, Beed project transparently, and make it easy for prospective partners and clients to start a project conversation.",
    objectives: [
      "Present CBG and biogas engineering solutions clearly across feedstock, upgrading, and digestate",
      "Showcase the proposed 5 TPD Compressed Biogas project at Shivni, Beed with accurate design metrics",
      "Provide dedicated pages for solutions, technology, industries, sustainability, and projects",
      "Enable direct project enquiries via contact forms and WhatsApp",
    ],
    architecture:
      "A multi-page React website with dedicated routes for every CBG solution, technology overview, industry applications, sustainability, and the flagship 5 TPD project profile — paired with direct WhatsApp and contact enquiry flows.",
    stack: ["React", "React Router", "Responsive design system", "WhatsApp enquiry", "SEO metadata"],
    screenshot: CLIENTS.find((c) => c.id === "deva-bio-engineering").screenshot,
    process: ["Domain & technical discovery", "Information architecture", "Build & SEO", "Launch"],
    processNote:
      "Engineering figures and project status were structured transparently so partners and stakeholders see exact design values and current focus areas.",
    challenges:
      "Translating technical biogas engineering workflows — from Napier grass and multi-feedstock digestion to gas upgrading and organic manure — into an accessible, fast-loading website.",
    results: [
      "Live production website at devabioengineering.in, serving as the company's primary web presence",
      "Dedicated pages for 9 biogas & CBG solutions plus the flagship 5 TPD project profile",
      "Direct project enquiry channels via contact form and WhatsApp",
      "Responsive experience across desktop, tablet, and mobile",
    ],
    quote: TESTIMONIALS.find((c) => c.id === "deva-bio-engineering")?.testimonial,
  },
];


function Placeholder({ children }) {
  return (
    <div className="joccase-placeholder">
      <span className="joccase-placeholder-tag">Placeholder — verify before publishing</span>
      <p>{children}</p>
    </div>
  );
}

function CaseStudy({ cs, index }) {
  const Icon = cs.icon;

  return (
    <article className={`joccase-study joccase-accent-${cs.accent}`} id={cs.id}>
      <div className={`joccase-study-head joc-reveal ${cs.reveal}`}>
        <span className="joccase-study-num">{cs.num}</span>
        <span className="joccase-study-icon">
          <Icon size={26} />
        </span>
        <div className="joccase-study-headtext">
          <span className="joccase-study-tag">{cs.tag}</span>
          <h2>{cs.title}</h2>
          <p>{cs.background}</p>
        </div>
        <span className="joccase-study-deco" aria-hidden="true" />
      </div>

      {/* meta strip */}
      <div className="joccase-meta joc-reveal joc-rv-drop">
        {cs.meta.map((m, i) => (
          <div
            className="joccase-meta-item"
            key={m.label}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <span className="joccase-meta-icon">
              <m.icon size={16} />
            </span>
            <span className="joccase-meta-label">{m.label}</span>
            {m.href ? (
              <a
                className="joccase-meta-link"
                href={m.href}
                target="_blank"
                rel="noreferrer"
              >
                {m.value} <ArrowUpRight size={14} />
              </a>
            ) : (
              <span
                className={`joccase-meta-value${m.placeholder ? " is-placeholder" : ""}`}
              >
                {m.value}
              </span>
            )}
          </div>
        ))}
      </div>

      <Row className="g-4 joccase-row">
        <Col lg={6}>
          <div className="joccase-panel joccase-panel-problem joc-reveal joc-rv-left">
            <span className="joccase-panel-head">
              <AlertTriangle size={18} /> Business Problem
            </span>
            <p>{cs.problem}</p>
          </div>
        </Col>
        <Col lg={6}>
          <div className="joccase-panel joccase-panel-obj joc-reveal joc-rv-right">
            <span className="joccase-panel-head">
              <Target size={18} /> Objectives
            </span>
            <ul className="joccase-obj-list">
              {cs.objectives.map((o, i) => (
                <li key={o} style={{ transitionDelay: `${i * 50}ms` }}>
                  <span className="joccase-obj-num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </Col>

        <Col lg={7}>
          <div className="joccase-panel joccase-panel-arch joc-reveal joc-rv-blur">
            <span className="joccase-panel-head">
              <Layers3 size={18} /> Solution Architecture
            </span>
            <p>{cs.architecture}</p>
          </div>
        </Col>
        <Col lg={5}>
          <div className="joccase-panel joccase-panel-stack joc-reveal joc-rv-tilt">
            <span className="joccase-panel-head">
              <Cpu size={18} /> Technology Stack
            </span>
            <div className="joccase-chips">
              {cs.stack.map((t, i) => (
                <span
                  className="joccase-chip"
                  key={t}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Col>

        <Col lg={5}>
          <div className="joccase-panel joccase-panel-screens joc-reveal joc-rv-spin">
            <span className="joccase-panel-head">
              <ImageIcon size={18} /> UI Screens
            </span>
            {cs.screenshot ? (
              <a
                className="joccase-shot"
                href={cs.meta.find((m) => m.href)?.href}
                target="_blank"
                rel="noreferrer"
              >
                <img src={cs.screenshot} alt={`${cs.title} live site`} width={1440} height={900} loading="lazy" />
              </a>
            ) : (
              <div className="joccase-screens">
                <span className="joccase-screen-frame" />
                <span className="joccase-screen-frame" />
                <span className="joccase-screen-frame" />
              </div>
            )}
            {!cs.screenshot && <Placeholder>{cs.screens}</Placeholder>}
          </div>
        </Col>
        <Col lg={7}>
          <div className="joccase-panel joccase-panel-process joc-reveal joc-rv-skew">
            <span className="joccase-panel-head">
              <Workflow size={18} /> Development Process
            </span>
            <div className="joccase-steps">
              {cs.process.map((p, i) => (
                <div
                  className="joccase-step"
                  key={p}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <span className="joccase-step-dot">{i + 1}</span>
                  <span className="joccase-step-name">{p}</span>
                </div>
              ))}
            </div>
            <p className="joccase-step-note">{cs.processNote}</p>
          </div>
        </Col>

        <Col lg={5}>
          <div className="joccase-panel joccase-panel-chal joc-reveal joc-rv-flip">
            <span className="joccase-panel-head">
              <ShieldCheck size={18} /> Challenges
            </span>
            <p>{cs.challenges}</p>
          </div>
        </Col>
        <Col lg={7}>
          <div className="joccase-panel joccase-panel-results joc-reveal joc-rv-zoom">
            <span className="joccase-panel-head">
              <TrendingUp size={18} /> Results
            </span>
            <ul className="joccase-results">
              {cs.results.map((r, i) => (
                <li key={r} style={{ transitionDelay: `${i * 60}ms` }}>
                  <CheckCircle2 size={17} />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </Col>

        {cs.quote && (
          <Col xs={12}>
            <div className="joccase-panel joccase-panel-soft joc-reveal joc-rv-drop">
              <span className="joccase-panel-head">
                <Quote size={18} /> Client Testimonial
              </span>
              <figure className="joccase-panel-quote">
                <blockquote>&ldquo;{cs.quote.quote}&rdquo;</blockquote>
                <figcaption>
                  <strong>{cs.quote.author}</strong>, {cs.quote.role}
                </figcaption>
              </figure>
            </div>
          </Col>
        )}
      </Row>

      {cs.disclaimer && (
        <div className="joccase-disclaimer joc-reveal joc-rv-blur">
          <AlertTriangle size={18} />
          <p>{cs.disclaimer}</p>
        </div>
      )}

      {index < CASES.length - 1 && (
        <span className="joccase-divider" aria-hidden="true" />
      )}
    </article>
  );
}

function CaseStudies() {
  useScrollReveal();

  return (
    <main className="joccase-wrap">
      <Seo
        title="Case Studies | Software Projects Delivered by Justonclick, Pune"
        description="How Justonclick built HRMS & Payroll, a dental clinic website with WhatsApp booking, and a KYC provider's website — the problem, architecture, stack and results."
        path="/case-studies"
        breadcrumbs={[{ name: "Case Studies", path: "/case-studies" }]}
      />
      {/* ---------------- Hero ---------------- */}
      <section className="joccase-hero">
        <span className="joccase-hero-grid" />
        <span className="joccase-blob joccase-blob-a" />
        <span className="joccase-blob joccase-blob-b" />
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="joccase-eyebrow joc-reveal">Case Studies</span>
              <h1 className="joccase-hero-title joc-reveal">
                Software development case studies: systems in{" "}
                <span className="joccase-grad-text">daily production</span>
              </h1>
              <p className="joccase-hero-text joc-reveal">
                How we approached each delivered project — the business problem, the
                objectives, the architecture and stack, the challenges we hit, and the
                results the system delivers today.
              </p>
              <div className="joccase-hero-actions joc-reveal">
                <TrackedLink
                  to="/contact" className="joccase-btn"
                  track={{ type: "contact", name: "schedule_consultation", location: CTA_LOCATION.HERO }}
                >
                  Schedule Consultation <ArrowRight size={17} />
                </TrackedLink>
                <Link to="/products" className="joccase-btn-ghost">
                  Explore Products
                </Link>
              </div>
              <div className="joccase-hero-trust joc-reveal">
                <span>
                  <ShieldCheck size={15} /> We run what we build
                </span>
                <span>
                  <FileText size={15} /> Enterprise-format write-ups
                </span>
                <span>
                  <Globe size={15} /> Live production links
                </span>
              </div>
            </Col>
            <Col lg={6}>
              <div className="joccase-hero-visual joc-reveal joc-rv-zoom">
                <div className="joccase-hero-frame">
                  <img
                    src={heroImg}
                    alt="Illustration of case study dashboards and reports"
                    width={1200}
                    height={900}
                  />
                  <span className="joccase-hero-sheen" />
                </div>
                <span className="joccase-chip-float joccase-chip-1">
                  <Users size={14} /> HRMS & Payroll
                </span>
                <span className="joccase-chip-float joccase-chip-2">
                  <Stethoscope size={14} /> Astra Dental Clinic
                </span>
                <span className="joccase-chip-float joccase-chip-3">
                  <BadgeIndianRupee size={14} /> Local Credit Solutions
                </span>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ---------------- Index strip ---------------- */}
      <section className="joccase-index">
        <Container>
          <Row className="g-4">
            {CASES.map((cs, i) => (
              <Col md={6} lg={4} key={cs.id}>
                <a
                  href={`#${cs.id}`}
                  className="joccase-index-card joc-reveal joc-rv-zoom"
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <span className="joccase-index-num">{cs.num}</span>
                  <span className="joccase-index-icon">
                    <cs.icon size={20} />
                  </span>
                  <h3>{cs.title}</h3>
                  <span className="joccase-index-go">
                    Read case study <ArrowRight size={15} />
                  </span>
                </a>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ---------------- Case studies ---------------- */}
      <section className="joccase-body">
        <Container>
          {CASES.map((cs, i) => (
            <CaseStudy cs={cs} index={i} key={cs.id} />
          ))}
        </Container>
      </section>

      {/* ---------------- 8.4 Testimonials ---------------- */}
      {TESTIMONIALS.length > 0 && (
        <section className="joccase-testimonials" id="client-testimonials">
          <Container>
            <div className="joccase-section-head joc-reveal">
              <span className="joccase-eyebrow">Client Testimonials</span>
              <h2>
                In the words of{" "}
                <span className="joccase-grad-text">the people we work with</span>
              </h2>
              <p>
                What clients and day-to-day users say about working with Justonclick and
                the systems we deliver.
              </p>
            </div>
            <Row className="g-4">
              {TESTIMONIALS.map((c, i) => (
                <Col md={6} key={c.id}>
                  <figure
                    className={`joccase-quote joc-reveal ${
                      i % 2 === 0 ? "joc-rv-left" : "joc-rv-right"
                    }`}
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    <span className="joccase-quote-mark" aria-hidden="true">
                      &ldquo;
                    </span>
                    <img
                      className="joccase-quote-logo"
                      src={c.logo}
                      alt={`${c.name} logo`}
                      width={c.logoSize[0]}
                      height={c.logoSize[1]}
                    />
                    <blockquote>
                      {c.testimonial.quote}
                    </blockquote>
                    <figcaption>
                      <strong>
                        {[c.testimonial.author, c.testimonial.role].filter(Boolean).join(", ")}
                      </strong>
                      <span>
                        {c.name} —{" "}
                        <a href={c.url} target="_blank" rel="noreferrer">
                          {c.domain}
                        </a>
                      </span>
                    </figcaption>
                  </figure>
                </Col>
              ))}
            </Row>
          </Container>
        </section>
      )}

      {/* ---------------- CTA ---------------- */}
      <section className="joccase-cta">
        <Container>
          <div className="joccase-cta-card joc-reveal joc-rv-zoom">
            <span className="joccase-cta-glow" aria-hidden="true" />
            <h2>Want a system like these built for your business?</h2>
            <p>
              We design, build, and operate the software we deliver — the same way we run
              our own products. Start with a consultation and we'll map the shortest
              route to production.
            </p>
            <div className="joccase-hero-actions">
              <TrackedLink
                to="/contact" className="joccase-btn"
                track={{ type: "contact", name: "schedule_consultation", location: CTA_LOCATION.CONTENT_SECTION }}
              >
                Schedule Consultation <ArrowRight size={17} />
              </TrackedLink>
              <Link to="/services" className="joccase-btn-ghost">
                Explore Services
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

export default CaseStudies;