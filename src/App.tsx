import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import { PageLoading } from "@/components/PageLoading";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { PersonalItemsProvider } from "./contexts/PersonalItemsContext";
import { ImageSettingsProvider } from "./hooks/useImageSettings";
import { AuthProvider } from "./hooks/useAuth";

// Lazy: Auth pulls in zod (~130 kB pre-minify) that the entry screen never needs.
const Auth = lazy(() => import("./pages/Auth"));
const NotFound = lazy(() => import("./pages/NotFound"));

const LoaderPreview = import.meta.env.DEV ? lazy(() => import("./dev/LoaderPreview")) : null;

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ImageSettingsProvider>
          <PersonalItemsProvider>
            <TooltipProvider>
              <Toaster />
              <Sonner />
              <BrowserRouter>
                <Suspense fallback={<PageLoading />}>
                  <Routes>
                    <Route path="/" element={<Index />} />
                    {LoaderPreview && <Route path="/__dev/loaders" element={<LoaderPreview />} />}
                    <Route path="/auth" element={<Auth />} />
                    {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </Suspense>
              </BrowserRouter>
            </TooltipProvider>
          </PersonalItemsProvider>
        </ImageSettingsProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
