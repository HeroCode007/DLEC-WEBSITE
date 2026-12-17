import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import ScrollToTop from './scroll';
import MobileActionBar from './components/MobileActionBar';
import { PAGES } from './pages';

// Public pages are split into their own chunks (route-level code splitting),
// so a visitor only downloads the page they open. The prerendered HTML already
// contains the page, so nothing visibly waits for these chunks.
const HomePage = lazy(() => import('./HomePage'));
const TemperatureCalibration = lazy(() => import('./TemperatureCalibration'));
const PressureCalibration = lazy(() => import('./PressureCalibration'));
const WeighingScalesCalibration = lazy(() => import('./WeighingScalesCalibration'));
const SoundLevelCalibration = lazy(() => import('./SoundLevelCalibration'));
const LightLuxCalibration = lazy(() => import('./LightLuxCalibration'));
const FlowEquipmentCalibration = lazy(() => import('./FlowEquipmentCalibration'));
const ElectricalTestCalibration = lazy(() => import('./ElectricalTestCalibration'));
const ForceCalibration = lazy(() => import('./ForceCalibration'));
const GlasswareCalibration = lazy(() => import('./GlasswareCalibration'));
const LineLengthCalibrationPage = lazy(() => import('./LineLengthCalibrationPage'));
const AboutPage = lazy(() => import('./AboutPage'));
const ContactPage = lazy(() => import('./ContactPage'));
const PrivacyPolicyPage = lazy(() => import('./PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./TermsPage'));
const NotFoundPage = lazy(() => import('./NotFoundPage'));

// Admin panel and certificate verification are lazy-loaded and gated behind
// VITE_PUBLIC_ONLY so the public-only Vercel build never registers their
// routes, never calls the backend, and never bundles their chunks at all —
// the `if` below must stay a literal-foldable check so Vite's esbuild
// transform can dead-code-eliminate these dynamic imports per module,
// before Rollup ever puts them in the chunk graph.
// The flag is set in Vercel's Project Settings > Environment Variables
// (Production + Preview) — vercel.json's `build.env` does NOT work for
// this project and was removed after silently failing to apply it.
// StackCP's build leaves the flag unset and keeps the full app.
export const PUBLIC_ONLY = import.meta.env.VITE_PUBLIC_ONLY === 'true';

const noopLazy = () => lazy(() => Promise.resolve({ default: () => null }));

let AuthProvider: React.ComponentType<{ children: React.ReactNode }> = ({ children }) => <>{children}</>;
let ProtectedRoute: React.LazyExoticComponent<React.ComponentType<any>> = noopLazy();
let CertificateVerifyPage: React.LazyExoticComponent<React.ComponentType<any>> = noopLazy();
let AdminCertificatesDashboard: React.LazyExoticComponent<React.ComponentType<any>> = noopLazy();
let AdminLoginPage: React.LazyExoticComponent<React.ComponentType<any>> = noopLazy();

if (!PUBLIC_ONLY) {
  AuthProvider = lazy(() =>
    import('./AuthContext').then((m) => ({ default: m.AuthProvider }))
  );
  ProtectedRoute = lazy(() => import('./ProtectedRoute'));
  CertificateVerifyPage = lazy(() => import('./CertificateVerifyPage'));
  AdminCertificatesDashboard = lazy(() => import('./AdminCertificatesDashboard'));
  AdminLoginPage = lazy(() => import('./AdminLoginPage'));
}

// Shown only if a page chunk is still loading after a client-side link click.
const PageFallback = () => <div className="min-h-screen" aria-busy="true" />;

const PublicSite = () => (
  <div className="min-h-screen bg-white">
    <Header />
    <main id="main" tabIndex={-1} className="outline-none">
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path={PAGES.home.path} element={<HomePage />} />
        <Route path={PAGES.temperature.path} element={<TemperatureCalibration />} />
        <Route path={PAGES.pressure.path} element={<PressureCalibration />} />
        <Route path={PAGES.weighing.path} element={<WeighingScalesCalibration />} />
        <Route path={PAGES.sound.path} element={<SoundLevelCalibration />} />
        <Route path={PAGES.light.path} element={<LightLuxCalibration />} />
        <Route path={PAGES.flow.path} element={<FlowEquipmentCalibration />} />
        <Route path={PAGES.electrical.path} element={<ElectricalTestCalibration />} />
        <Route path={PAGES.force.path} element={<ForceCalibration />} />
        <Route path={PAGES.glassware.path} element={<GlasswareCalibration />} />
        <Route path={PAGES.lineLength.path} element={<LineLengthCalibrationPage />} />
        <Route path={PAGES.about.path} element={<AboutPage />} />
        <Route path={PAGES.contact.path} element={<ContactPage />} />
        <Route path={PAGES.privacy.path} element={<PrivacyPolicyPage />} />
        <Route path={PAGES.terms.path} element={<TermsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
    </main>
    <Footer />
    <MobileActionBar />
  </div>
);

/**
 * Everything inside the router. The browser wraps this in BrowserRouter (App
 * below); the prerender step (entry-server.tsx) wraps it in StaticRouter.
 * `publicOnly` is passed in so the server render always matches the
 * public-only Vercel build.
 */
export function AppRoutes({ publicOnly = PUBLIC_ONLY }: { publicOnly?: boolean }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollToTop />
      {publicOnly ? (
        <PublicSite />
      ) : (
        <Suspense fallback={null}>
          <AuthProvider>
            <Routes>
              {/* Certificate verify landing page — no Header/Footer, public */}
              <Route path="/certificate" element={<CertificateVerifyPage />} />

              {/* Admin login — no Header/Footer */}
              <Route path="/admin/login" element={<AdminLoginPage />} />

              {/* Admin dashboard — protected, no Header/Footer */}
              <Route
                path="/admin/certificates"
                element={
                  <ProtectedRoute>
                    <AdminCertificatesDashboard />
                  </ProtectedRoute>
                }
              />

              {/* Public routes — with Header/Footer */}
              <Route path="*" element={<PublicSite />} />
            </Routes>
          </AuthProvider>
        </Suspense>
      )}
    </MotionConfig>
  );
}

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
