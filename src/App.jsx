import { Suspense, lazy } from "react";
import { AnimatePresence } from "motion/react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { ScrollToTop } from "./components/common/ScrollToTop";
import { SmoothScrollProvider } from "./hooks/SmoothScrollProvider";

const HomePage = lazy(() =>
  import("./pages/HomePage").then((module) => ({ default: module.HomePage }))
);
const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((module) => ({ default: module.AboutPage }))
);
const PortfolioPage = lazy(() =>
  import("./pages/PortfolioPage").then((module) => ({ default: module.PortfolioPage }))
);
const CategoryPage = lazy(() =>
  import("./pages/CategoryPage").then((module) => ({ default: module.CategoryPage }))
);
const ProjectPage = lazy(() =>
  import("./pages/ProjectPage").then((module) => ({ default: module.ProjectPage }))
);
const PricingPage = lazy(() =>
  import("./pages/PricingPage").then((module) => ({ default: module.PricingPage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((module) => ({ default: module.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import("./pages/NotFoundPage").then((module) => ({ default: module.NotFoundPage }))
);

function RoutedApp() {
  const location = useLocation();

  return (
    <div className="app-shell">
      <Navbar />
      <ScrollToTop />
      <Suspense
        fallback={
          <main className="page-shell page-loader container">
            <div className="page-loader__orb" />
          </main>
        }
      >
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/:category" element={<CategoryPage />} />
            <Route path="/portfolio/:category/:slug" element={<ProjectPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <RoutedApp />
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
