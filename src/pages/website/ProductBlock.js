// One product's full section (used by /products/:slug) and its demo request form.
import React, { useState } from "react";
import { Col, Container, Row } from "reactstrap";
import {
  ExternalLink,
  FileSpreadsheet,
  HelpCircle,
  Image as ImageIcon,
  Lock,
  Plug,
  Rocket,
  Send,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { useLeadFormTracking } from "../../hooks/useLeadFormTracking";
import { CONTACT } from "../../utils/constants";

const delay = (i) => ({ transitionDelay: `${Math.min(i, 6) * 90}ms` });

const DEMO_FIELDS = [
  { id: "name", label: "Name *", type: "text", required: true },
  { id: "email", label: "Work Email *", type: "email", required: true },
  { id: "company", label: "Company", type: "text" },
  { id: "phone", label: "Phone", type: "tel" },
];

function DemoForm({ product, productName }) {
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", size: "", message: "" });

  const { markStarted, markSuccess } = useLeadFormTracking("demo", "demo_request");

  const update = (e) => {
    markStarted();
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    // No backend: a valid submit hands the request to the visitor's email app.
    if (!e.currentTarget.checkValidity()) return;
    const subject = `Demo request — ${productName} from ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.company && `Company: ${form.company}`,
      form.phone && `Phone: ${form.phone}`,
      form.size && `Company size: ${form.size}`,
      "",
      form.message,
    ]
      .filter((line) => line !== false && line !== "")
      .join("\n");
    markSuccess();
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="jocproducts-form joc-reveal joc-rv-blur" onSubmit={submit}>
      <span className="joc-bubble" />
      <h4 className="jocproducts-heading" style={{ fontSize: "1.15rem" }}>
        Request a demo
      </h4>
      <Row className="g-3">
        {DEMO_FIELDS.map((f) => (
          <Col md={6} key={f.id}>
            <label htmlFor={`${product}-${f.id}`}>{f.label}</label>
            <input
              id={`${product}-${f.id}`}
              name={f.id}
              type={f.type}
              required={f.required}
              value={form[f.id]}
              onChange={update}
            />
          </Col>
        ))}
        <Col md={12}>
          <label htmlFor={`${product}-size`}>Company Size</label>
          <select id={`${product}-size`} name="size" value={form.size} onChange={update}>
            <option value="">Select</option>
            <option>1-10</option>
            <option>11-50</option>
            <option>51-200</option>
            <option>200+</option>
          </select>
        </Col>
        <Col xs={12}>
          <label htmlFor={`${product}-message`}>Message</label>
          <textarea
            id={`${product}-message`}
            name="message"
            rows={4}
            value={form.message}
            onChange={update}
          />
        </Col>
      </Row>
      <button type="submit" className="jocpage-btn jocproducts-submit mt-4">
        Request Demo <Send size={16} />
      </button>
      <p className="jocproducts-form-note mb-0">
        Sending opens your email app with these details addressed to {CONTACT.email}. Prefer to
        talk? Call <a href={CONTACT.phoneHref}>{CONTACT.phone}</a> and we'll set up a walkthrough.
      </p>
    </form>
  );
}

export default function ProductBlock({ p }) {
  const orange = p.tone === "orange";

  return (
    <section
      id={p.id}
      className={`jocproducts-section${orange ? " jocproducts-section-alt" : ""}`}
    >
      <Container>
        <div
          className={`jocproducts-banner jocproducts-banner-${p.tone} joc-reveal ${
            orange ? "joc-rv-right" : "joc-rv-left"
          }`}
        >
          <span className="jocproducts-banner-wave" />
          <span className="joc-bubble" />
          <span className="joc-bubble joc-bubble-bl joc-bubble-orange" />
          <span className="jocproducts-banner-tag">
            <Sparkles size={13} /> {p.status}
          </span>
          <h1 className="mt-3 jocproducts-name">{p.name}</h1>
          <p className="jocproducts-tagline">{p.tagline}</p>
          <p className="mb-0">{p.summary}</p>
          <div className="jocproducts-applinks">
            <a className="jocproducts-applink" href={p.url} target="_blank" rel="noreferrer">
              {p.cta} <ExternalLink size={16} />
            </a>
            {p.moreLinks?.map((l) => (
              <a key={l.url} className="jocproducts-morelink" href={l.url} target="_blank" rel="noreferrer">
                {l.label} <ExternalLink size={14} />
              </a>
            ))}
          </div>
        </div>

        <h2 className="jocproducts-subheading joc-reveal joc-rv-drop">Modules</h2>
        <Row className="g-4">
          {p.modules.map((m, i) => (
            <Col md={6} xl={4} key={m.title}>
              <div
                className={`jocproducts-module joc-reveal ${
                  orange ? "joc-rv-flip jocproducts-module-orange" : "joc-rv-zoom"
                }`}
                style={delay(i)}
              >
                <span className={`joc-bubble${orange ? " joc-bubble-orange" : ""}`} />
                <span className="joc-bubble joc-bubble-bl" />
                <div className="jocproducts-module-icon">
                  <m.icon size={21} />
                </div>
                <h4>{m.title}</h4>
                <p>{m.text}</p>
              </div>
            </Col>
          ))}
        </Row>

        <h2 className="jocproducts-subheading joc-reveal joc-rv-drop">Screenshots</h2>
        <figure className="jocproducts-shot joc-reveal joc-rv-zoom">
          <img src={p.screenshot} alt={`${p.name} ${p.shotLabel}`} width={1440} height={900} loading="lazy" />
          <figcaption>
            <ImageIcon size={15} /> {p.name} {p.shotLabel} — live at{" "}
            <a href={p.url} target="_blank" rel="noreferrer">
              {p.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
            </a>
          </figcaption>
        </figure>

        <Row className="g-4 mt-1">
          <Col md={6} xl={3}>
            <div className="jocproducts-panel joc-reveal joc-rv-left">
              <span className="joc-bubble" />
              <h4>
                <Users size={17} /> User Roles
              </h4>
              <ul className="jocproducts-list">
                {p.roles.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </Col>
          <Col md={6} xl={3}>
            <div className="jocproducts-panel joc-reveal joc-rv-left" style={delay(1)}>
              <span className="joc-bubble joc-bubble-orange" />
              <h4>
                <Plug size={17} /> Integrations
              </h4>
              <ul className="jocproducts-list">
                {p.integrations.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </Col>
          <Col md={6} xl={3}>
            <div className="jocproducts-panel joc-reveal joc-rv-right" style={delay(2)}>
              <span className="joc-bubble" />
              <h4>
                <Rocket size={17} /> Key Benefits
              </h4>
              <ul className="jocproducts-list">
                {p.benefits.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </Col>
          <Col md={6} xl={3}>
            <div className="jocproducts-panel joc-reveal joc-rv-right" style={delay(3)}>
              <span className="joc-bubble joc-bubble-orange" />
              <h4>
                <Target size={17} /> Best For
              </h4>
              <ul className="jocproducts-list">
                {p.bestFor.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </div>
          </Col>
        </Row>

        <Row className="g-4 mt-1">
          <Col lg={6}>
            <div className="jocproducts-panel joc-reveal joc-rv-skew h-100">
              <span className="joc-bubble" />
              <h4>
                <Lock size={17} /> Security
              </h4>
              <p className="jocproducts-sub mb-0">{p.security}</p>
            </div>
          </Col>
          <Col lg={6}>
            <div className="jocproducts-panel joc-reveal joc-rv-skew h-100" style={delay(1)}>
              <span className="joc-bubble joc-bubble-orange" />
              <h4>
                <FileSpreadsheet size={17} /> Pricing
              </h4>
              <p className="jocproducts-sub mb-0">
                Pricing depends on team size, modules, and rollout scope, so we quote it directly
                rather than publishing fixed tiers. Request a demo below and we'll share a proposal
                matched to your setup.
              </p>
            </div>
          </Col>
        </Row>

        <h2 className="jocproducts-subheading joc-reveal joc-rv-drop">
          Frequently Asked Questions
        </h2>
        <Row className="g-3">
          {p.faqs.map((f, i) => (
            <Col lg={6} key={f.q}>
              <div className="jocproducts-faq joc-reveal joc-rv-tilt" style={delay(i)}>
                <span className="joc-bubble" />
                <strong>
                  <HelpCircle size={15} className="me-2" />Q: {f.q}
                </strong>
                <p>A: {f.a}</p>
              </div>
            </Col>
          ))}
        </Row>

        {p.disclaimer ? (
          <p className="jocproducts-disclaimer joc-reveal joc-rv-blur">
            <strong>Risk disclaimer:</strong> {p.disclaimer}
          </p>
        ) : null}

        <h2 className="jocproducts-subheading joc-reveal joc-rv-drop">Demo Request Form</h2>
        <DemoForm product={p.id} productName={p.name} />
      </Container>
    </section>
  );
}
