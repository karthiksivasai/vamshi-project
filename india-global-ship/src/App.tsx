import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import * as Sentry from "@sentry/react";
import { browserTracingIntegration } from "@sentry/react";
import ErrorBoundary from "./components/ErrorBoundary";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Tracking from "./pages/Tracking";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsOfService } from "./pages/TermsOfService";
import { ShippingPolicy } from "./pages/ShippingPolicy";
import ErrorPage from "./pages/ErrorPage";
import OfflineBanner from "./components/OfflineBanner";
import ScrollToTop from "./components/ScrollToTop";
import WhatsAppFloat from "./components/ui/whatsapp-float";

// Initialize Sentry
Sentry.init({
  dsn: "https://your-sentry-dsn-here@your-org.ingest.sentry.io/your-project", // Replace with actual DSN
  integrations: [browserTracingIntegration()],
  tracesSampleRate: 1.0,
  environment: import.meta.env.MODE,
  beforeSend(event) {
    // Don't send errors in development
    if (import.meta.env.DEV) {
      return null;
    }
    return event;
  },
});

const queryClient = new QueryClient();

// Custom Sentry fallback component
const SentryFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="text-center space-y-6 p-8 max-w-md">
      <div className="text-6xl font-bold text-red-500">⚠️</div>
      <h1 className="text-3xl font-bold text-gray-900">
        Something went wrong
      </h1>
      <p className="text-gray-600">
        An unexpected error occurred. Our team has been notified and we're working to fix it.
      </p>
      <div className="space-x-4">
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary-light transition-colors"
        >
          Refresh Page
        </button>
        <button
          onClick={() => window.location.href = '/'}
          className="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
        >
          Go Home
        </button>
      </div>
    </div>
  </div>
);

const App = () => (
  <Sentry.ErrorBoundary fallback={<SentryFallback />}>
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <OfflineBanner />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/tracking" element={<Tracking />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/shipping-policy" element={<ShippingPolicy />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<ErrorPage />} />
            </Routes>
            <WhatsAppFloat />
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  </Sentry.ErrorBoundary>
);

export default App;
