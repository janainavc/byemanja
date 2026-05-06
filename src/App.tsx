/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, useScroll, useTransform } from "motion/react";
import { Search, Calendar, ArrowRight, User } from "lucide-react";
import { Header, Footer, PageTransition } from "./components/Layout";
import { ExplorePage } from "./pages/ExplorePage";
import { ProfilePage } from "./pages/ProfilePage";
import { BookingPage } from "./pages/BookingPage";
import { JournalPage } from "./pages/JournalPage";
import { JournalPostPage } from "./pages/JournalPostPage";
import { AboutPage } from "./pages/AboutPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { TermsPage } from "./pages/TermsPage";
import { ReservationsPage } from "./pages/ReservationsPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { ScrollToTop } from "./components/ScrollToTop";
import { AppProvider } from "./context/AppContext";

const FadeInWhenVisible = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number; key?: React.Key }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay }}
    >
      {children}
    </motion.div>
  );
};

const HomePage = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative h-screen flex flex-col items-center justify-center grain-overlay overflow-hidden"
      >
        <motion.div 
          style={{ opacity, scale }}
          className="text-center space-y-8 z-10 px-4"
        >
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="leading-none"
          >
            Byemanja
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-xl md:text-2xl font-display text-brand-black/70 max-w-lg mx-auto"
          >
            Your moment. Your photographer.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <Link to="/book" className="group relative inline-flex items-center px-12 py-4 bg-brand-black text-brand-white rounded-full overflow-hidden transition-all duration-300 hover:pr-16">
              <span className="relative z-10 font-sans tracking-widest uppercase text-sm">Book Now</span>
              <div className="absolute inset-0 bg-brand-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <ArrowRight className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4 opacity-30">
          <span className="text-[10px] font-sans tracking-[0.5em] uppercase">Scroll to explore</span>
          <div className="w-px h-12 bg-brand-black animate-pulse" />
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-32 px-8 max-w-7xl mx-auto">
        <FadeInWhenVisible>
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-6xl mb-4">The Art of Effortless</h2>
            <p className="text-brand-black/50 font-sans tracking-widest uppercase text-xs">Simplicity in three movements</p>
          </div>
        </FadeInWhenVisible>

        <div className="grid md:grid-cols-3 gap-16 md:gap-24">
          {[
            { icon: Search, title: "Browse", desc: "Curated portfolios of world-class visual storytellers." },
            { icon: User, title: "Choose", desc: "Connect with the artist whose vision aligns with your story." },
            { icon: Calendar, title: "Book", desc: "Secure your session with seamless, transparent scheduling." }
          ].map((step, i) => (
            <FadeInWhenVisible key={i} delay={i * 0.2}>
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 flex items-center justify-center border border-brand-black/10 rounded-full">
                  <step.icon strokeWidth={1} className="w-6 h-6" />
                </div>
                <h3 className="text-3xl">{step.title}</h3>
                <p className="text-brand-black/60 font-serif text-lg leading-relaxed max-w-xs">{step.desc}</p>
              </div>
            </FadeInWhenVisible>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-48 px-8 bg-brand-black text-brand-white text-center grain-overlay overflow-hidden">
        <FadeInWhenVisible>
          <div className="max-w-4xl mx-auto space-y-12">
            <h2 className="text-6xl md:text-8xl">Ready to capture your story?</h2>
            <p className="text-xl font-serif italic opacity-60">Professional photography, simplified for you.</p>
            <Link to="/photographers" className="inline-flex items-center space-x-4 px-12 py-5 border border-brand-white rounded-full font-sans text-xs tracking-widest uppercase hover:bg-brand-white hover:text-brand-black transition-all">
              <span>Explore Artists</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </FadeInWhenVisible>
      </section>
    </div>
  );
};

const KlaviyoTracker = () => {
  const location = useLocation();

  useEffect(() => {
    // Notify Klaviyo of page changes for SPA navigation
    const klaviyo = (window as any).klaviyo;
    if (klaviyo && typeof klaviyo.push === 'function') {
      // Modern Klaviyo tracking
      klaviyo.push(['track', 'Viewed Page', {
        PageName: document.title,
        URL: window.location.href,
        Path: location.pathname
      }]);
    }
  }, [location]);

  return null;
};

export default function App() {
  return (
    <AppProvider>
      <Router>
        <ScrollToTop />
        <KlaviyoTracker />
        <div className="min-h-screen bg-brand-white">
          <Header />
          <PageTransition>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/photographers" element={<ExplorePage />} />
              <Route path="/photographer/:name" element={<ProfilePage />} />
              <Route path="/book" element={<BookingPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/journal/:slug" element={<JournalPostPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/reservations" element={<ReservationsPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
            </Routes>
          </PageTransition>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}
