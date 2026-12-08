import React from "react";
import { Link } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";
import {
  ArrowRight,
  Compass,
  Eye,
  FlaskConical,
  Gem,
  Handshake,
  Layers,
  MapPin,
  Rocket,
  ShieldCheck,
  Target,
} from "lucide-react";
import Seo from "../../components/Seo";
import TrackedLink from "../../components/TrackedLink";
import { CTA_LOCATION } from "../../utils/analytics";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import aboutHero from "../../components/assets/about-hero.jpg";
import { ROADMAP } from "./productsData";
import "./About.css";
import "./Pages.css"; // or adjust path if Page.css is elsewhere

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    text: "The systems we build are the systems we depend on — uptime and accuracy are non-negotiable.",
  },
  {
    icon: Gem,
    title: "Craftsmanship",
    text: "We sweat the details other teams skip: loading states, edge cases, and the last 10%.",
  },
  {
    icon: Layers,
    title: "Security",
    text: "Data protection and access control are designed in from the first sprint.",
  },
  {
    icon: Handshake,
    title: "Partnership",
    text: "We count a project as a success when you'd choose to work with us again.",
  },
];

const TRUST = [
  {
    icon: Rocket,
    title: "We Run What We Build",
    text: "Alongside client work, we operate our own products, HRMS & Payroll, Sprintelora and Docelora, in production every day.",
  },
  {
    icon: Layers,
    title: "End-to-End Delivery",
    text: "From product strategy and design through engineering, QA, and launch, one team owns the outcome.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Design",
    text: "Security and data privacy are built into our engineering process from day one, not bolted on at the end.",
  },
  {
    icon: Eye,
    title: "Transparent Partnership",
    text: "Clear scope, honest timelines, and direct access to the engineers building your product.",
  },
];

const STANDARDS = [
  {
    icon: Compass,
    title: "Engineering Culture",
    text: "Close to the work: the people who scope your project are the people who build it. Every engagement — client work or our own products — follows the same delivery process and the same engineering standards.",
  },
  {
    icon: FlaskConical,
    title: "Innovation Philosophy",
    text: "We treat our own products as the proving ground for new technical approaches. A library, pattern, or AI technique earns a place in client work only after it has held up in our own HRMS & Payroll platform.",
  },
  {
    icon: Gem,
    title: "Quality Standards",
    text: "Fixed-scope project or dedicated team, the bar is the same: reviewed architecture, a secure SDLC, automated tests in every pipeline, and monitoring in place before go-live.",
  },
];

const delay = (i) => ({ transitionDelay: `${Math.min(i, 6) * 100}ms` });

function About() {
  useScrollReveal();

  return (
    <main className="jocabout-wrap">
      <Seo
        title="About Justonclick | Software Engineering Company in Pune"
        description="Justonclick is a Pune-based software engineering company that builds custom software for clients and runs its own HRMS & Payroll platform in daily production."
        path="/about"
        breadcrumbs={[{ name: "About", path: "/about" }]}
      />
      {/* hero */}
      <section className="jocpage-hero">
        <span className="jocpage-hero-grid" />
        <Container>
          <Row className="g-5 align-items-center">
            <Col lg={6}>
              <div className="jocpage-hero-inner jocabout-hero-copy">
                <span className="jocpage-eyebrow joc-reveal joc-rv-drop">About Justonclick</span>
                <h1 className="jocpage-title joc-reveal joc-rv-blur" style={delay(1)}>
                  <span>A software development company in Pune that runs what it builds</span>
                </h1>
                <p className="jocpage-text joc-reveal joc-rv-left" style={delay(2)}>
                  A Pune-based engineering company that builds software for clients and runs its own
                  HR & payroll platform in daily production — so every recommendation we make has
                  already been tested on ourselves.
                </p>
                <div className="jocpage-actions joc-reveal joc-rv-zoom" style={delay(3)}>
                  <TrackedLink
                    to="/contact" className="jocpage-btn"
                    track={{ type: "contact", name: "schedule_consultation", location: CTA_LOCATION.HERO }}
                  >
                    Schedule Consultation <ArrowRight size={17} />
                  </TrackedLink>
                  <Link to="/products" className="jocpage-btn-ghost">
                    See our products
                  </Link>
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <div className="jocabout-hero-visual joc-reveal joc-rv-zoom" style={delay(2)}>
                <img
                  src={aboutHero}
                  alt="Software team planning a user journey together around a table"
                  width={1280}
                  height={960}
                />
                <span className="jocabout-hero-chip jocabout-hero-chip-1">Products we run</span>
                <span className="jocabout-hero-chip jocabout-hero-chip-2">Pune, India</span>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3.1 Company Story */}
      <section className="jocabout-section">
        <Container>
          <Row className="g-4 align-items-center">
            <Col lg={5}>
              <span className="jocabout-eyebrow joc-reveal joc-rv-left">Company Story</span>
              <h2 className="jocabout-heading joc-reveal joc-rv-left" style={delay(1)}>
                We build what we use, before we sell it
              </h2>
            </Col>
            <Col lg={7}>
              <div className="jocabout-story joc-reveal joc-rv-right">
                <span className="joc-bubble" />
                <span className="joc-bubble joc-bubble-bl joc-bubble-orange" />
                <p className="jocabout-text mb-0">
                  Justonclick was founded in 2023 on the belief that most software vendors never truly feel
                  the consequences of their own product decisions — because they don't use what they
                  build. We set out to be different by building a real product first: an HR & Payroll
                  platform that runs in daily production use today. That means every design decision, every edge case, and every support
                  conversation is one we've lived through ourselves before ever offering the same
                  engineering discipline to a client.
                </p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3.2 & 3.3 Vision + Mission */}
      <section className="jocabout-section jocabout-section-alt">
        <Container>
          <span className="jocabout-eyebrow joc-reveal joc-rv-drop">Vision & Mission</span>
          <h2 className="jocabout-heading joc-reveal joc-rv-drop" style={delay(1)}>
            Where we're going, and how we get there
          </h2>
          <Row className="g-4 mt-1">
            <Col lg={6}>
              <div className="jocabout-pillar jocabout-pillar-blue joc-reveal joc-rv-tilt">
                <span className="joc-bubble" />
                <div className="jocabout-pillar-icon">
                  <Eye size={24} />
                </div>
                <h3>Vision</h3>
                <p>
                  To be the long-term technology partner that ambitious organizations choose not
                  because of a pitch, but because of what we've already built and operate ourselves.
                </p>
              </div>
            </Col>
            <Col lg={6}>
              <div
                className="jocabout-pillar jocabout-pillar-orange joc-reveal joc-rv-tilt"
                style={delay(1)}
              >
                <span className="joc-bubble joc-bubble-orange" />
                <div className="jocabout-pillar-icon">
                  <Target size={24} />
                </div>
                <h3>Mission</h3>
                <p>
                  To build software that fits how each business really works, through custom
                  engineering, cloud and AI expertise, and a delivery model judged by outcomes
                  rather than handoffs.
                </p>
              </div>
            </Col>
            <Col xs={12}>
              <div className="jocabout-story jocabout-future joc-reveal joc-rv-blur" style={delay(2)}>
                <span className="joc-bubble" />
                <span className="joc-bubble joc-bubble-bl joc-bubble-orange" />
                <div className="jocabout-card-icon">
                  <Rocket size={22} />
                </div>
                <h3>Future Development: what we're building next</h3>
                <p className="jocabout-text">
                  HRMS & Payroll came first. Sprintelora for projects and Docelora for team
                  knowledge now run alongside it on the same sign-in. Next, we plan to turn the
                  problems we solve most often for clients into products, and each one will run in
                  production before we offer it.
                </p>
                <ul className="jocabout-future-list">
                  {ROADMAP.map((r) => (
                    <li key={r.title}>
                      <r.icon size={15} /> {r.title}
                    </li>
                  ))}
                </ul>
                <Link to="/products#roadmap" className="jocabout-future-link">
                  See the product roadmap <ArrowRight size={15} />
                </Link>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* 3.5 Core Values */}
      <section className="jocabout-section">
        <Container>
          <span className="jocabout-eyebrow joc-reveal joc-rv-zoom">Core Values</span>
          <h2 className="jocabout-heading joc-reveal joc-rv-zoom" style={delay(1)}>
            Four values that survive contact with production
          </h2>
          <Row className="g-4 mt-1">
            {VALUES.map((v, i) => (
              <Col key={v.title} md={6} xl={3}>
                <div className="jocabout-card joc-reveal joc-rv-flip" style={delay(i)}>
                  <span className={`joc-bubble${i % 2 ? " joc-bubble-orange" : ""}`} />
                  <span className="joc-bubble joc-bubble-bl" />
                  <div className="jocabout-card-icon">
                    <v.icon size={22} />
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 3.7 Global Presence */}
      <section className="jocabout-section jocabout-section-alt">
        <Container>
          <div className="jocabout-presence joc-reveal joc-rv-skew">
            <span className="jocabout-presence-ring" />
            <span className="joc-bubble" />
            <span className="jocabout-eyebrow">Where We Work</span>
            <h2 className="jocabout-heading">
              <MapPin size={22} className="me-2" />
              Headquartered in Pune, Maharashtra, India
            </h2>
            <p className="jocabout-text mb-0">
              Our team works from Pune and delivers engagements remotely for clients wherever they
              are based.
            </p>
          </div>
        </Container>
      </section>

      {/* 3.8 / 3.10 / 3.11 standards */}
      <section className="jocabout-section">
        <Container>
          <span className="jocabout-eyebrow joc-reveal joc-rv-drop">
            Culture, innovation & quality
          </span>
          <h2 className="jocabout-heading joc-reveal joc-rv-drop" style={delay(1)}>
            One process for client work and our own products
          </h2>
          <Row className="g-4 mt-1">
            {STANDARDS.map((s, i) => (
              <Col key={s.title} md={4}>
                <div
                  className="jocabout-card jocabout-card-blue joc-reveal joc-rv-spin"
                  style={delay(i)}
                >
                  <span className="joc-bubble" />
                  <div className="jocabout-card-icon">
                    <s.icon size={22} />
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 3.12 Why clients trust us */}
      <section className="jocabout-section jocabout-section-alt">
        <Container>
          <span className="jocabout-eyebrow joc-reveal joc-rv-tilt">
            Why Clients Trust Us
          </span>
          <h2 className="jocabout-heading joc-reveal joc-rv-tilt" style={delay(1)}>
            Four reasons that hold up after launch
          </h2>
          <Row className="g-4 mt-1">
            {TRUST.map((t, i) => (
              <Col key={t.title} md={6}>
                <div
                  className={`jocabout-card joc-reveal joc-rv-${i % 2 ? "right" : "left"}`}
                  style={delay(i)}
                >
                  <span className={`joc-bubble${i % 2 ? "" : " joc-bubble-orange"}`} />
                  <div className="jocabout-card-icon">
                    <t.icon size={22} />
                  </div>
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* 3.13 Closing CTA */}
      <section className="jocabout-section">
        <Container>
          <div className="jocabout-cta joc-reveal joc-rv-zoom">
            <span className="joc-bubble" />
            <span className="joc-bubble joc-bubble-bl joc-bubble-orange" />
            <h2>Want to see how we would approach your project?</h2>
            <p>
              Book a call with the engineers who would build your system. Bring the problem, and
              we'll come with questions rather than a sales deck.
            </p>
            <div className="jocabout-cta-actions">
              <TrackedLink
                to="/contact" className="jocpage-btn"
                track={{ type: "contact", name: "schedule_consultation", location: CTA_LOCATION.CONTENT_SECTION }}
              >
                Schedule a Consultation <ArrowRight size={17} />
              </TrackedLink>
              <Link to="/services" className="jocpage-btn-ghost">
                View Our Services
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

export default About;