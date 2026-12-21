import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";
import Loader from "../components/Loader";

const Home = lazy(() => import("../pages/Home"));
const Blog = lazy(() => import("../pages/Blog"));
const BlogDetails = lazy(() => import("../pages/BlogDetails"));
const NotFound = lazy(() => import("../pages/NotFound"));
const BrainGames = lazy(() => import("../pages/BrainGames"));
const TemplateDesigns = lazy(() => import("../pages/TemplateDesigns"));
const AiDesk = lazy(() => import("../pages/AiDesk"));
const Services = lazy(() => import("../pages/Services"));
const Pricing = lazy(() => import("../pages/Pricing"));
const Products = lazy(() => import("../pages/Products"));
const FAQ = lazy(() => import("../pages/FAQ"));
const Privacy = lazy(() => import("../pages/Privacy"));
const Terms = lazy(() => import("../pages/Terms"));
const CaseStudy = lazy(() => import("../pages/CaseStudy"));
const FitPlan = lazy(() => import("../pages/FitPlan"));
const Resources = lazy(() => import("../pages/Resources"));
const Growth = lazy(() => import("../pages/Growth"));
const SeoTools = lazy(() => import("../pages/SeoTools"));
const Swot = lazy(() => import("../pages/Swot"));
const Marketing = lazy(() => import("../pages/Marketing"));
const Admin = lazy(() => import("../pages/Admin"));
const Builder = lazy(() => import("../pages/Builder"));
const Checkout = lazy(() => import("../pages/Checkout"));

const AppRouter: React.FC = () => {
  return (
    <Layout>
      <Suspense fallback={<Loader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogDetails />} />
          <Route path="/work/:slug" element={<CaseStudy />} />
          <Route path="/games" element={<BrainGames />} />
          <Route path="/templates" element={<TemplateDesigns />} />
          <Route path="/tools" element={<AiDesk />} />
          <Route path="/services" element={<Services />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/products" element={<Products />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/fit" element={<FitPlan />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/growth" element={<Growth />} />
          <Route path="/seo-tools" element={<SeoTools />} />
          <Route path="/swot" element={<Swot />} />
          <Route path="/marketing" element={<Marketing />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </Layout>
  );
};

export default AppRouter;
