// Website routes

import { Routes, Route } from "react-router-dom";
import WebsiteLayout from "../components/layout/WebsiteLayout";
import Home from "../pages/website/Home";
import About from "../pages/website/About";
import Contact from "../pages/website/Contact";
import Services from "../pages/website/Services";
import Products from "../pages/website/Products";
import ProductDetail from "../pages/website/ProductDetail";
import Technologies from "../pages/website/Technologies"; 
import CaseStudy from "../pages/website/CaseStudy";
import Careers from "../pages/website/Careers";
import Blog from "../pages/website/Blog";
import BlogPost from "../pages/website/BlogPost";
import NotFound from "../pages/website/NotFound";
import { PrivacyPolicy, Terms } from "../pages/website/Legal";


const WebsiteRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <WebsiteLayout>
            <Home />
          </WebsiteLayout>
        }
      />
      <Route
        path="/about"
        element={
          <WebsiteLayout>
            <About />
          </WebsiteLayout>
        }
      />
      <Route
        path="/contact"
        element={
          <WebsiteLayout>
            <Contact />
          </WebsiteLayout>
        }
      />
        <Route
        path="/services"
        element={
          <WebsiteLayout>
            <Services />
          </WebsiteLayout>
        }
      />
        <Route 
        path="/products"
        element={
          <WebsiteLayout>
            <Products />
          </WebsiteLayout>
        }
      />
        <Route
        path="/products/:slug"
        element={
          <WebsiteLayout>
            <ProductDetail />
          </WebsiteLayout>
        }
      />
        <Route
        path="/technologies"
        element={
          <WebsiteLayout>
            <Technologies />
          </WebsiteLayout>
        }
      />
        <Route
        path="/blog"
        element={
          <WebsiteLayout>
            <Blog />
          </WebsiteLayout>
        }
      />
        <Route
        path="/blog/:slug"
        element={
          <WebsiteLayout>
            <BlogPost />
          </WebsiteLayout>
        }
      />
        <Route
        path="/careers"
        element={
          <WebsiteLayout>
            <Careers />
          </WebsiteLayout>
        }
      />
        <Route
        path="/case-studies"
        element={
          <WebsiteLayout>
            <CaseStudy />
          </WebsiteLayout>
        }
      />
        <Route
        path="/privacy-policy"
        element={
          <WebsiteLayout>
            <PrivacyPolicy />
          </WebsiteLayout>
        }
      />
        <Route
        path="/terms"
        element={
          <WebsiteLayout>
            <Terms />
          </WebsiteLayout>
        }
      />
        <Route
        path="*"
        element={
          <WebsiteLayout>
            <NotFound />
          </WebsiteLayout>
        }
      />
    </Routes>
  );
}

export default WebsiteRoutes;