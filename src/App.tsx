import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from '@/layouts/Layout';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import ContactPage from '@/pages/ContactPage';
import ServicePage from '@/pages/ServicePage';
import CustomCursor from '@/components/CustomCursor';

/**
 * Scroll management:
 * - Routes to /#solutions (hash navigation) always scroll the section into view,
 *   regardless of browser history, accounting for the sticky navigation height.
 * - Regular route changes start at the top.
 * - navigating with location.state.scrollTo (e.g. from an internal page) honours
 *   the target section after the homepage has rendered.
 */
function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const navHeight = 80;

    const scrollToSection = (id: string) => {
      // Wait two frames so the homepage sections exist after client-side navigation.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(id);
          if (!el) return;
          const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
          window.scrollTo({ top, behavior: 'smooth' });
        });
      });
    };

    if (location.hash) {
      scrollToSection(location.hash.slice(1));
      return;
    }

    const stateScroll = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (stateScroll) {
      scrollToSection(stateScroll);
      return;
    }

    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <CustomCursor />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/solutions/:slug" element={<ServicePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
