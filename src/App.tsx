import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router-dom";
import { trackPageView } from "./lib/site-tracking";
import { lazy, Suspense, useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import HolidayGarland from "./components/HolidayGarland";
import CookieConsent from "./components/CookieConsent";

const SeoPage = lazy(() => import("./pages/SeoPage"));
const ContextPage = lazy(() => import("./pages/ContextPage"));
const DevelopmentPage = lazy(() => import("./pages/DevelopmentPage"));
const CasesPage = lazy(() => import("./pages/CasesPage"));
const ThanksPage = lazy(() => import("./pages/ThanksPage"));
const ArticlesPage = lazy(() => import("./pages/ArticlesPage"));
const SeoWaterTreatmentPage = lazy(() => import("./pages/SeoWaterTreatmentPage"));
const SeoWaterCasePage = lazy(() => import("./pages/SeoWaterCasePage"));
const SeoWaterArticlePage = lazy(() => import("./pages/SeoWaterArticlePage"));
const SeoAgroMachineryPage = lazy(() => import("./pages/SeoAgroMachineryPage"));
const SeoChinaDeliveryPage = lazy(() => import("./pages/SeoChinaDeliveryPage"));
const SeoChinaCasePage = lazy(() => import("./pages/SeoChinaCasePage"));
const SeoAgroCasePage = lazy(() => import("./pages/SeoAgroCasePage"));
const SeoCertificationCentersPage = lazy(() => import("./pages/SeoCertificationCentersPage"));
const SeoCertificationCasePage = lazy(() => import("./pages/SeoCertificationCasePage"));
const BlogArticlePage = lazy(() => import("./pages/BlogArticlePage"));
const ContextLandscapeDesignPage = lazy(() => import("./pages/ContextLandscapeDesignPage"));
const SiteSupportPage = lazy(() => import("./pages/SiteSupportPage"));
const ContextLandscapeCasePage = lazy(() => import("./pages/ContextLandscapeCasePage"));
const ContextProjectCasePage = lazy(() => import("./pages/ContextProjectCasePage"));
const AiCheckListPage = lazy(() => import("./pages/AiCheckListPage"));
const Bitrix24Page = lazy(() => import("./pages/Bitrix24Page"));
const ContactsPage = lazy(() => import("./pages/ContactsPage"));

const queryClient = new QueryClient();

function ProjectsRedirect() {
  const { search, hash } = useLocation();
  return <Navigate replace to={{ pathname: "/cases", search, hash }} />;
}

function SiteTheme({ children }: { children: React.ReactNode }) {
  const { pathname, search } = useLocation();
  useEffect(trackPageView, [pathname, search]);
  return <div className={pathname === "/" ? "site-theme" : "site-theme internal-redesign"}>{children}</div>;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SiteTheme>
        <HolidayGarland />
        <CookieConsent />
        <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/seo" element={<SeoPage />} />
            <Route path="/context" element={<ContextPage />} />
            <Route path="/context/cases/:slug" element={<ContextProjectCasePage />} />
            <Route path="/site-support" element={<SiteSupportPage />} />
            <Route path="/development" element={<DevelopmentPage />} />
            <Route path="/projects" caseSensitive element={<ProjectsRedirect />} />
            <Route path="/cases" element={<CasesPage />} />
            <Route path="/thanks/" element={<ThanksPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/seo/water-treatment" element={<SeoWaterTreatmentPage />} />
            <Route path="/seo/water-treatment/cases/:slug" element={<SeoWaterCasePage />} />
            <Route path="/seo/water-treatment/blog/:slug" element={<SeoWaterArticlePage />} />
            <Route path="/seo/agro-machinery" element={<SeoAgroMachineryPage />} />
            <Route path="/seo/china-delivery" element={<SeoChinaDeliveryPage />} />
            <Route path="/seo/china-delivery/cases/:slug" element={<SeoChinaCasePage />} />
            <Route path="/seo/agro-machinery/cases/:slug" element={<SeoAgroCasePage />} />
            <Route path="/seo/certification-centers" element={<SeoCertificationCentersPage />} />
            <Route path="/seo/certification-centers/cases/:slug" element={<SeoCertificationCasePage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route path="/context/landscape-design" element={<ContextLandscapeDesignPage />} />
            <Route path="/context/landscape-design/cases/:slug" element={<ContextLandscapeCasePage />} />
            <Route path="/ai-check-list" element={<AiCheckListPage />} />
            <Route path="/vnedrenie-bitrix24" element={<Bitrix24Page />} />
            <Route path="/contacts" element={<ContactsPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
        </SiteTheme>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
