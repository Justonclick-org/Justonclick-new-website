import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";
import { ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import Seo from "../../components/Seo";
import TrackedLink from "../../components/TrackedLink";
import { CTA_LOCATION } from "../../utils/analytics";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { PRODUCTS, ROADMAP, productPath } from "./productsData";
import "./Products.css";
import "./Pages.css";

export { ROADMAP };

const delay = (i) => ({ transitionDelay: `${Math.min(i, 6) * 90}ms` });

const SITE = "https://justonclick.in";

const PRODUCTS_JSONLD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Justonclick products",
  itemListElement: PRODUCTS.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    url: SITE + productPath(p),
    name: p.name,
  })),
};

/** Old links pointed at sections of this page (#hrms, #sprintelora, #docelora); send them to the product page. */
function useLegacyHashRedirect() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (!hash) return undefined;
    const id = hash.slice(1);
    const product = PRODUCTS.find((p) => p.id === id || p.slug === id);
    if (product) {
      navigate(productPath(product), { replace: true });
      return undefined;
    }
    // Other anchors on this page, e.g. #roadmap from the About page.
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(timer);
  }, [hash, navigate]);
}

function ProductCard({ p, index }) {
  return (
    <article className={`jocproducts-card jocproducts-card-${p.tone} joc-reveal joc-rv-zoom`} style={delay(index)}>
      <Link to={productPath(p)} className="jocproducts-card-shot" tabIndex={-1} aria-hidden="true">
        <img src={p.screenshot} alt="" width={1440} height={900} loading="lazy" />
      </Link>
      <div className="jocproducts-card-body">
        <span className="jocproducts-card-tag">
          <Sparkles size={12} /> {p.status}
        </span>
        <h2>
          <Link to={productPath(p)}>{p.name}</Link>
        </h2>
        <p className="jocproducts-card-tagline">{p.tagline}</p>
        <p>{p.summary}</p>
        <ul className="jocproducts-card-points">
          {p.modules.slice(0, 4).map((m) => (
            <li key={m.title}>{m.title}</li>
          ))}
        </ul>
        <div className="jocproducts-card-actions">
          <Link to={productPath(p)} className="jocpage-btn">
            View {p.shortName || p.name} <ArrowRight size={16} />
          </Link>
          <a href={p.url} target="_blank" rel="noreferrer" className="jocproducts-card-open">
            {p.cta} <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}

function Products() {
  useScrollReveal();
  useLegacyHashRedirect();

  return (
    <main className="jocproducts-wrap">
      <Seo
        title="Products: HRMS, Sprintelora & Docelora | Justonclick"
        description="Justonclick products on one sign-in: HRMS & Payroll for attendance and payroll, Sprintelora for sprints and tasks, Docelora for policies and team knowledge."
        path="/products"
        breadcrumbs={[{ name: "Products", path: "/products" }]}
        jsonLd={PRODUCTS_JSONLD}
      />
      <section className="jocpage-hero">
        <span className="jocpage-hero-grid" />
        <Container>
          <div className="jocpage-hero-inner">
            <span className="jocpage-eyebrow joc-reveal joc-rv-drop">Our Products</span>
            <h1 className="jocpage-title joc-reveal joc-rv-blur" style={delay(1)}>
              <span>Business software we build, run, and stand behind.</span>
            </h1>
            <p className="jocpage-text joc-reveal joc-rv-left" style={delay(2)}>
              Alongside our services work, Justonclick designs, builds, and personally operates its
              own production software: HRMS & Payroll, plus Sprintelora for project work and Docelora
              for team knowledge, all on one sign-in. Pick a product to see what it does, who it's
              built for, and how to get started.
            </p>
            <div className="jocpage-actions joc-reveal joc-rv-zoom" style={delay(3)}>
              <TrackedLink
                to="/contact"
                className="jocpage-btn"
                track={{ type: "contact", name: "talk_to_us", location: CTA_LOCATION.HERO }}
              >
                Talk to Us About a Product <ArrowRight size={17} />
              </TrackedLink>
              <Link to="/" className="jocpage-btn-ghost">
                Back to home
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="jocproducts-section">
        <Container>
          <Row className="g-4">
            {PRODUCTS.map((p, i) => (
              <Col lg={4} key={p.id}>
                <ProductCard p={p} index={i} />
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="jocproducts-section jocproducts-section-alt" id="roadmap">
        <Container>
          <span className="jocproducts-eyebrow joc-reveal joc-rv-spin">
            Product Roadmap (Planned, Not Yet Built)
          </span>
          <h2 className="jocproducts-heading joc-reveal joc-rv-spin" style={delay(1)}>
            What we're evaluating next
          </h2>
          <p className="jocproducts-sub joc-reveal joc-rv-spin" style={delay(2)}>
            These categories come up most often in our services work. Each one becomes a product
            page here only once it is built and running in production.
          </p>
          <Row className="g-4 mt-1">
            {ROADMAP.map((r, i) => (
              <Col md={6} xl={4} key={r.title}>
                <div className="jocproducts-road joc-reveal joc-rv-flip" style={delay(i)}>
                  <span className={`joc-bubble${i % 2 ? " joc-bubble-orange" : ""}`} />
                  <span className="jocproducts-road-chip">Planned</span>
                  <div className="jocproducts-module-icon">
                    <r.icon size={21} />
                  </div>
                  <h3 className="h4">{r.title}</h3>
                  <p>{r.text}</p>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="jocproducts-section">
        <Container>
          <div className="jocproducts-cta joc-reveal joc-rv-zoom">
            <span className="joc-bubble" />
            <span className="joc-bubble joc-bubble-bl joc-bubble-orange" />
            <h2>Need something our products don't cover yet?</h2>
            <p>
              If one of our products is close but not quite right, we can extend it — or build the
              platform you need with the same team that runs ours.
            </p>
            <div className="jocproducts-cta-actions">
              <TrackedLink
                to="/contact"
                className="jocpage-btn"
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

export default Products;
