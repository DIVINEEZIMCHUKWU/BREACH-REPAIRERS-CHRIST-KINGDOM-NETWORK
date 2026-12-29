import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { EducationPage } from './pages/EducationPage';
import { WelfarePage } from './pages/WelfarePage';
import { EcclesiaPage } from './pages/EcclesiaPage';
import { MediaPage } from './pages/MediaPage';
import { EventsPage } from './pages/EventsPage';
import { GalleryPage } from './pages/GalleryPage';
import { TestimoniesPage } from './pages/TestimoniesPage';
import { QuotesPage } from './pages/QuotesPage';
import { ContactPage } from './pages/ContactPage';
import { BecomeMemberPage } from './pages/PortalAuthPage';
import { LegalPage } from './pages/LegalPage';

function NotFoundPage() {
  return (
    <section className="min-h-[75vh] flex items-center justify-center royal-double-bg text-white px-5 pt-24">
      <div className="glass-panel-dark rounded-3xl p-10 text-center max-w-lg">
        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-white">
          404 · Page Not Found
        </p>
        <h1 className="font-display mt-3 text-3xl font-bold text-white">
          We Could Not Find That Page
        </h1>
        <p className="mt-3 text-sm text-white/90">
          The page you requested may have moved or does not exist on BRCKN.ORG.
        </p>
        <Link to="/" className="glass-btn-gold rounded-full px-7 py-3 text-xs uppercase mt-6">
          Return Home
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/leadership" element={<LeadershipPage />} />
              <Route path="/education" element={<EducationPage />} />
              <Route path="/welfare" element={<WelfarePage />} />
              <Route path="/ecclesia" element={<EcclesiaPage />} />
              <Route path="/ministries/ecclesia" element={<Navigate to="/ecclesia" replace />} />
              <Route path="/ministries/education" element={<Navigate to="/education" replace />} />
              <Route path="/ministries/welfare" element={<Navigate to="/welfare" replace />} />
              <Route path="/media" element={<MediaPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/testimonies" element={<TestimoniesPage />} />
              <Route path="/quotes" element={<QuotesPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/become-a-member" element={<BecomeMemberPage />} />
              <Route path="/register" element={<Navigate to="/become-a-member" replace />} />
              <Route path="/login" element={<Navigate to="/become-a-member" replace />} />
              <Route path="/forgot-password" element={<Navigate to="/become-a-member" replace />} />
              <Route path="/member-dashboard" element={<Navigate to="/" replace />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AuthProvider>
    </MotionConfig>
  );
}
