import React from "react";
import { Link, useParams } from "react-router-dom";
import { Col, Container, Row } from "reactstrap";
import { ArrowRight, ChevronRight } from "lucide-react";
import Seo, { faqPage } from "../../components/Seo";
import TrackedLink from "../../components/TrackedLink";
import { CTA_LOCATION } from "../../utils/analytics";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { PRODUCTS, getProduct, productPath } from "./productsData";
import ProductBlock from "./ProductBlock";
import NotFound from "./NotFound";
import "./Products.css";
import "./Pages.css";

const SITE = "https://justonclick.in";

function productJsonLd(p) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE}${productPath(p)}#software`,
        name: p.name,
        description: p.summary,
        url: SITE + productPath(p),
        sameAs: p.url,
        applicationCategory: "BusinessApplication",
        operatingSystem: p.operatingSystem,
        featureList: p.modules.map((m) => m.title),
        publisher: { "@id": `${SITE}/#organization` },
      },
      faqPage(p.faqs),
    ],
  };
}

function ProductDetail() {
  useScrollReveal();
  const { slug } = useParams();
  const p = getProduct(slug);
  if (!p) return <NotFound />;

  const others = PRODUCTS.filter((o) => o.id !== p.id);

  return (
    <main className="jocproducts-wrap">
      <Seo
        title={p.seoTitle}
        description={p.seoDescription}
        path={productPath(p)}
        image={p.screenshot}
        breadcrumbs={[
          { name: "Products", path: "/products" },
          { name: p.shortName || p.name, path: productPath(p) },
        ]}
        jsonLd={productJsonLd(p)}
      />

      <Container>
        <nav aria-label="Breadcrumb">
          <ol className="jocproducts-crumbs">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <ChevronRight size={14} aria-hidden="true" />
              <Link to="/products">Products</Link>
            </li>
            <li aria-current="page">
              <ChevronRight size={14} aria-hidden="true" />
              {p.shortName || p.name}
            </li>
          </ol>
        </nav>
      </Container>

      <ProductBlock p={p} />

      <section className="jocproducts-section jocproducts-section-alt">
        <Container>
          <span className="jocproducts-eyebrow joc-reveal">Works on the same sign-in</span>
          <h2 className="jocproducts-heading joc-reveal">Other Justonclick products</h2>
          <Row className="g-4 mt-1">
            {others.map((o) => (
              <Col md={6} key={o.id}>
                <Link to={productPath(o)} className="jocproducts-other joc-reveal joc-rv-zoom">
                  <strong>{o.name}</strong>
                  <span>{o.tagline}</span>
                  <em>
                    View {o.shortName || o.name} <ArrowRight size={15} />
                  </em>
                </Link>
              </Col>
            ))}
          </Row>
          <div className="mt-4 joc-reveal">
            <TrackedLink
              to="/contact"
              className="jocpage-btn"
              track={{ type: "contact", name: "talk_to_us", location: CTA_LOCATION.CONTENT_SECTION }}
            >
              Talk to Us About {p.shortName || p.name} <ArrowRight size={17} />
            </TrackedLink>
          </div>
        </Container>
      </section>
    </main>
  );
}

export default ProductDetail;
