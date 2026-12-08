import React, { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Factory,
  HelpCircle,
  Layers,
  Package,
  Sparkles,
  Workflow,
} from "lucide-react";
import Seo, { faqPage } from "../../components/Seo";
import TrackedLink from "../../components/TrackedLink";
import { CTA_LOCATION } from "../../utils/analytics";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { SERVICES, SERVICE_GROUPS } from "./servicesData"; // adjust path if needed
import heroImg from "../../components/assets/services_img.jpg";
import "./Services.css";
import "./Pages.css"; // adjust if Page.css is in a different location

const delay = (i) => ({ transitionDelay: `${Math.min(i, 7) * 80}ms` });

const SERVICES_LIST = {
  "@type": "ItemList",
  name: "Justonclick software development services",
  itemListElement: SERVICES.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: s.title,
      description: s.overview,
      url: `https://justonclick.in/services#${s.id}`,
      provider: { "@id": "https://justonclick.in/#organization" },
      areaServed: "IN",
    },
  })),
};

const SERVICES_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [SERVICES_LIST, faqPage(SERVICES.flatMap((s) => s.faqs || []))],
};

function ServiceBlock({ service, index }) {
  const [openFaq, setOpenFaq] = useState(0);
  const Icon = service.icon;
  const flip = index % 2 === 1;

  return (
    <article
      id={service.id}
      className={`jocservices-block ${flip ? "jocservices-block-alt" : ""}`}
    >
      <Container>
        <div className="jocservices-block-head joc-reveal joc-rv-blur">
          <span className="jocservices-block-num">{service.num}</span>
          <div className="jocservices-block-icon">
            <Icon size={24} />
          </div>
          <div>
            <span className="jocservices-tag">{service.group}</span>
            <h2 className="jocservices-block-title">{service.title}</h2>
          </div>
        </div>

        <p className="jocservices-overview joc-reveal joc-rv-left">{service.overview}</p>

        <Row className="g-4 jocservices-panels">
          <Col lg={6}>
            <div className="jocservices-panel joc-reveal joc-rv-tilt">
              <span className="joc-bubble" />
              <h3>
                <Sparkles size={17} /> Business Benefits
              </h3>
              <ul className="jocservices-check">
                {service.benefits.map((b) => (
                  <li key={b}>
                    <CheckCircle2 size={16} /> <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Col>

          <Col lg={6}>
            <div className="jocservices-panel joc-reveal joc-rv-right">
              <span className="joc-bubble joc-bubble-orange" />
              <h3>
                <Workflow size={17} /> Our Process
              </h3>
              <ol className="jocservices-steps">
                {service.process.map((p, i) => (
                  <li key={p} style={delay(i)}>
                    <span className="jocservices-step-num">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{p}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Col>

          <Col lg={6}>
            <div className="jocservices-panel joc-reveal joc-rv-zoom">
              <h3>
                <Layers size={17} /> Technologies Used
              </h3>
              <div className="jocservices-chips">
                {service.tech.map((t, i) => (
                  <span className="jocservices-chip" key={t} style={delay(i)}>
                    {t}
                  </span>
                ))}
              </div>

              <h3 className="jocservices-subhead">
                <Factory size={17} /> Industries We Apply This To
              </h3>
              <div className="jocservices-chips">
                {service.industries.map((t, i) => (
                  <span
                    className="jocservices-chip jocservices-chip-orange"
                    key={t}
                    style={delay(i)}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Col>

          <Col lg={6}>
            <div className="jocservices-panel joc-reveal joc-rv-skew">
              <h3>
                <Package size={17} /> Deliverables
              </h3>
              <ul className="jocservices-deliverables">
                {service.deliverables.map((d, i) => (
                  <li key={d} style={delay(i)}>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </Col>
        </Row>

        <div className="jocservices-faqs joc-reveal joc-rv-drop">
          <h3>
            <HelpCircle size={17} /> FAQs
          </h3>
          {service.faqs.map((f, i) => (
            <div
              className={`jocservices-faq ${openFaq === i ? "is-open" : ""}`}
              key={f.q}
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
              >
                <span>{f.q}</span>
                <ChevronDown size={18} />
              </button>
              <div className="jocservices-faq-body">
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="jocservices-block-cta joc-reveal joc-rv-spin">
          <TrackedLink
            to="/contact" className="jocpage-btn"
            track={{ type: "contact", name: "service_enquiry", location: CTA_LOCATION.CONTENT_SECTION }}
          >
            {service.cta} <ArrowRight size={17} />
          </TrackedLink>
        </div>
      </Container>
    </article>
  );
}

function Services() {
  useScrollReveal();
  const [group, setGroup] = useState("All");
  const { hash } = useLocation();

  // Deep links such as /services#cloud-solutions jump straight to that service.
  useEffect(() => {
    if (!hash) return undefined;
    setGroup("All");
    const timer = setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(timer);
  }, [hash]);

  const filtered = useMemo(
    () => (group === "All" ? SERVICES : SERVICES.filter((s) => s.group === group)),
    [group]
  );

  return (
    <main className="jocservices-wrap">
      <Seo
        title="Software Development Services in Pune | Custom Software, Cloud, AI & Mobile Apps | Justonclick"
        description="23 software development services from Justonclick, Pune: custom software, web and mobile app development, cloud, DevOps, AI & ML, ERP & CRM, HRMS, QA testing and dedicated teams."
        path="/services"
        breadcrumbs={[{ name: "Services", path: "/services" }]}
        jsonLd={SERVICES_JSONLD}
      />
      {/* Hero */}
      <section className="jocservices-hero">
        <span className="jocservices-hero-grid" />
        <span className="jocservices-blob jocservices-blob-a" />
        <span className="jocservices-blob jocservices-blob-b" />
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="jocpage-eyebrow">23 service lines</span>
              <h1 className="jocservices-hero-title">
                Software development services built around <span>your business</span>
              </h1>
              <p className="jocpage-text">
                From custom software and cloud to AI, quality engineering, and
                dedicated teams — every engagement is scoped, built, and supported
                by the same team that runs our own products in production.
              </p>
              <div className="jocpage-actions">
                <TrackedLink
                  to="/contact" className="jocpage-btn"
                  track={{ type: "contact", name: "schedule_consultation", location: CTA_LOCATION.HERO }}
                >
                  Schedule Consultation <ArrowRight size={17} />
                </TrackedLink>
                <a href="#service-index" className="jocpage-btn-ghost">
                  Explore all 23 services
                </a>
              </div>
              <div className="jocservices-hero-stats">
                <div>
                  <strong>23</strong>
                  <span>Service lines</span>
                </div>
                <div>
                  <strong>6</strong>
                  <span>Core industries</span>
                </div>
                <div>
                  <strong>End-to-end</strong>
                  <span>Spec to support</span>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="jocservices-hero-visual joc-reveal joc-rv-zoom">
                <img
                  src={heroImg}
                  alt="Developer workstation with code editors and cloud deployment"
                  width={1280}
                  height={960}
                />
                <span className="jocservices-hero-chip jocservices-hero-chip-1">
                  Secure by design
                </span>
                <span className="jocservices-hero-chip jocservices-hero-chip-2">
                  100% code ownership
                </span>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Index / filter */}
      <section id="service-index" className="jocservices-index">
        <Container>
          <div className="text-center">
            <span className="jocpage-eyebrow">Service catalog</span>
            <h2 className="jocservices-heading joc-reveal joc-rv-blur">
              Pick the capability you need
            </h2>
          </div>

          <div className="jocservices-filters joc-reveal joc-rv-drop">
            {SERVICE_GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                className={`jocservices-filter ${group === g ? "is-active" : ""}`}
                onClick={() => setGroup(g)}
              >
                {g}
              </button>
            ))}
          </div>

          <Row className="g-4">
            {filtered.map((s, i) => {
              const Icon = s.icon;
              return (
                <Col md={6} lg={4} key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="jocservices-card joc-reveal joc-rv-flip"
                    style={delay(i)}
                  >
                    <span className="joc-bubble" />
                    <span className="jocservices-card-num">{s.num}</span>
                    <div className="jocservices-card-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{s.title}</h3>
                    <p>{s.overview}</p>
                    <span className="jocservices-card-link">
                      View details <ArrowRight size={15} />
                    </span>
                  </a>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* Detailed sections */}
      {filtered.map((s, i) => (
        <ServiceBlock key={s.id} service={s} index={i} />
      ))}

      {/* Closing CTA */}
      <section className="jocservices-cta">
        <Container>
          <div className="jocservices-cta-inner joc-reveal joc-rv-zoom">
            <h2>Not sure which service fits?</h2>
            <p>
              Tell us the problem you're trying to solve. We'll map it to the right
              engagement model — or tell you honestly if you don't need one.
            </p>
            <div className="jocpage-actions justify-content-center">
              <TrackedLink
                to="/contact" className="jocpage-btn"
                track={{ type: "contact", name: "schedule_consultation", location: CTA_LOCATION.CONTENT_SECTION }}
              >
                Schedule Consultation <ArrowRight size={17} />
              </TrackedLink>
              <Link to="/products" className="jocpage-btn-ghost">
                See our products
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

export default Services;