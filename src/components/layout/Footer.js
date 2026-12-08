import React from "react";
import { Link } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";
import logo from "../assets/Justonclick-final.png";
import { FaLinkedinIn } from "react-icons/fa6";
import { CONTACT, SOCIAL } from "../../utils/constants";
import { CTA_LOCATION, trackCtaClick } from "../../utils/analytics";
import { openCookieSettings } from "./CookieConsent";
import "./Footer.css";

const COMPANY = [
  { label: "About Us", to: "/about" },
  { label: "Careers", to: "/careers" },
  { label: "Case Studies", to: "/case-studies" },
  { label: "Blog & Insights", to: "/blog" },
  {
    label: "Contact",
    to: "/contact",
    onClick: () => trackCtaClick("contact", "contact_us", CTA_LOCATION.FOOTER),
  },
];

const EXPERTISE = [
  { label: "Custom Software Development", to: "/services#custom-software-development" },
  { label: "Cloud Solutions", to: "/services#cloud-solutions" },
  { label: "AI & Machine Learning", to: "/services#ai-machine-learning" },
  { label: "Mobile App Development", to: "/services#mobile-app-development" },
  { label: "Dedicated Teams", to: "/services#dedicated-development-teams" },
  { label: "Technologies", to: "/technologies" },
];

const PRODUCTS = [
  { label: "Justonclick HRMS & Payroll", url: "https://hrms.justonclick.in/" },
  { label: "Sprintelora — Projects & Work", url: "https://sprintelora.justonclick.in/" },
  { label: "Docelora — Knowledge", url: "https://docelora.justonclick.in/" },
];

const LEGAL = [
  { label: "Privacy Policy", to: "/privacy-policy" },
  { label: "Terms of Use", to: "/terms" },
];

const SOCIAL_ICONS = { LinkedIn: FaLinkedinIn };

function Footer() {
  return (
    <footer className="jocfoot-wrap">
      <span className="jocfoot-glow jocfoot-glow-a" />
      <span className="jocfoot-glow jocfoot-glow-b" />

      <Container className="jocfoot-inner">
        <Row className="g-5">
          {/* Brand Column */}
          <Col lg={4} md={12}>
            <img src={logo} alt="Justonclick logo" className="jocfoot-logo" width={400} height={90} />
            <p className="jocfoot-about">
              Justonclick designs, builds, and operates custom software, cloud
              infrastructure, and AI-driven systems — and runs its own products,
              HRMS &amp; Payroll, Sprintelora and Docelora, in production every day.
            </p>
            <div className="jocfoot-social">
              {SOCIAL.map(({ label, url }) => {
                const Icon = SOCIAL_ICONS[label];
                return (
                  <a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label}>
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </Col>

          {/* Company Links */}
          <Col lg={2} sm={6}>
            <h3 className="jocfoot-title">Company</h3>
            <ul className="jocfoot-list">
              {COMPANY.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} onClick={item.onClick}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Col>

          {/* Expertise Links */}
          <Col lg={3} sm={6}>
            <h3 className="jocfoot-title">Expertise</h3>
            <ul className="jocfoot-list">
              {EXPERTISE.map((item) => (
                <li key={item.label}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </Col>

          {/* Products & Contact */}
          <Col lg={3} sm={12}>
            <h3 className="jocfoot-title">Products & Contact</h3>
            <ul className="jocfoot-contact">
              {PRODUCTS.map((p) => (
                <li key={p.url}>
                  <a href={p.url} target="_blank" rel="noreferrer">
                    {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
              </li>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                {CONTACT.addressLines[0]}, {CONTACT.addressLines[1]}
              </li>
            </ul>
          </Col>
        </Row>

        {/* Bottom Bar */}
        <div className="jocfoot-bottom">
          <span>© {new Date().getFullYear()} Justonclick. All rights reserved.</span>
          <span className="jocfoot-legal">
            {LEGAL.map((l) => (
              <Link key={l.to} to={l.to}>
                {l.label}
              </Link>
            ))}
            <button type="button" className="jocfoot-linkbtn" onClick={openCookieSettings}>
              Cookie settings
            </button>

            <Link
              to="/contact"
              onClick={() =>
                trackCtaClick("contact", "schedule_consultation", CTA_LOCATION.FOOTER)
              }
            >
              Schedule a consultation
            </Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;