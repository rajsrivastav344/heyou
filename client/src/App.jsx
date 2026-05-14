import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

import Navbar      from './components/Navbar/Navbar';
import Footer      from './components/Footer/Footer';

import Home        from './pages/Home';
import WorkPage    from './pages/WorkPage';
import ServicesPage from './pages/ServicesPage';
import AboutPage   from './pages/AboutPage';
import JournalPage from './pages/JournalPage';
import ContactPage from './pages/ContactPage';
import NotFound    from './pages/NotFound';

import './styles/global.css';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/work"      element={<WorkPage />} />
        <Route path="/work/:slug" element={<WorkPage />} />
        <Route path="/services"  element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServicesPage />} />
        <Route path="/about"     element={<AboutPage />} />
        <Route path="/journal"   element={<JournalPage />} />
        <Route path="/journal/:slug" element={<JournalPage />} />
        <Route path="/contact"   element={<ContactPage />} />
        <Route path="/clients"   element={<WorkPage />} />
        <Route path="/careers"   element={<AboutPage />} />
        <Route path="*"          element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
