import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Instagram, Heart, Calendar } from "lucide-react";
import { AuthModal } from "./AuthModal";
import { useApp } from "../context/AppContext";

export const Header = () => {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { favorites, reservations } = useApp();
  const { pathname } = useLocation();

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-brand-white/80 backdrop-blur-md border-b border-brand-border">
        <Link to="/" className="text-2xl font-display">Byemanja</Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-12">
          <div className="flex space-x-12 text-xs font-sans tracking-widest uppercase">
            <Link to="/" className="hover:opacity-50 transition-opacity">Home</Link>
            <Link to="/photographers" className="hover:opacity-50 transition-opacity">Explore</Link>
            <Link to="/book" className="hover:opacity-50 transition-opacity">Book</Link>
          </div>

          <div className="h-4 w-[1px] bg-brand-black/10 mx-4" />

          <div className="flex items-center space-x-6">
            <Link 
              to="/favorites" 
              className={`relative transition-all duration-300 ${pathname === '/favorites' ? 'opacity-100 scale-110' : 'opacity-70 hover:opacity-100'}`}
              title="Your Collection"
            >
              <Heart 
                size={18} 
                className={`transition-all duration-300 ${favorites.length > 0 ? "fill-brand-black stroke-brand-black" : "stroke-brand-black"}`} 
              />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-black rounded-full ring-2 ring-brand-white" />
              )}
            </Link>
            <Link 
              to="/reservations" 
              className={`relative transition-all duration-300 ${pathname === '/reservations' ? 'opacity-100 scale-110' : 'opacity-70 hover:opacity-100'}`}
              title="My Bookings"
            >
              <Calendar size={18} className="stroke-brand-black" />
              {reservations.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-black rounded-full ring-2 ring-brand-white" />
              )}
            </Link>
            <button 
              onClick={() => setIsAuthOpen(true)}
              className="text-[10px] font-sans tracking-widest uppercase border border-brand-black px-6 py-2 rounded-full hover:bg-brand-black hover:text-brand-white transition-all font-medium"
            >
              My account
            </button>
          </div>
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex md:hidden items-center space-x-6">
          <Link to="/favorites" className="relative">
            <Heart size={18} className={favorites.length > 0 ? "fill-brand-black stroke-brand-black" : "stroke-brand-black"} />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-brand-black rounded-full ring-2 ring-brand-white" />
            )}
          </Link>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-xs font-sans tracking-widest uppercase bg-brand-black text-brand-white px-4 py-1.5 rounded-full"
          >
            {isMobileMenuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-brand-white pt-40 px-12 md:hidden overflow-y-auto"
          >
            <div className="flex flex-col space-y-8 text-5xl tracking-tighter">
              <Link to="/" className="hover:italic">Home</Link>
              <Link to="/photographers" className="hover:italic">Explore</Link>
              <Link to="/book" className="hover:italic">Book Now</Link>
              <Link to="/favorites" className="flex items-center justify-between hover:italic">
                <span>Collection</span>
                <span className="text-sm border border-brand-black px-3 py-1 rounded-full font-sans tracking-widest">{favorites.length}</span>
              </Link>
              <Link to="/reservations" className="hover:italic">Bookings</Link>
              <button 
                onClick={() => {
                  setIsAuthOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="text-left py-4 border-t border-brand-border mt-8 text-xl font-sans tracking-widest uppercase"
              >
                Sign In
              </button>
            </div>
            
            <div className="absolute bottom-12 left-12 right-12 flex justify-between items-end border-t border-brand-border pt-12">
              <div className="space-y-4">
                <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Follow us</p>
                <a href="https://www.instagram.com/byemanja/" target="_blank" rel="noopener noreferrer" className="block text-2xl">Instagram</a>
              </div>
              <div className="text-right">
                <p className="text-[8px] font-sans tracking-widest uppercase opacity-40 mb-2">Based in</p>
                <p className="text-xs uppercase font-sans tracking-widest">Paris / Lisbon</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
};

export const Footer = () => {
  return (
    <footer className="py-24 px-8 border-t border-brand-border bg-brand-white relative z-20">
      <div className="max-w-7xl mx-auto mb-24">
        <div className="klaviyo-form-SkRciX"></div>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 items-start">
        <div className="space-y-6">
          <h2 className="text-3xl">Byemanja</h2>
          <p className="text-sm font-display text-brand-black/50 leading-relaxed">Curating visual excellence through a global network of elite storytellers.</p>
        </div>
        
        <div className="space-y-4 md:pl-12">
          <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Navigation</h4>
          <ul className="space-y-2 text-sm font-sans tracking-wide">
            <li><Link to="/photographers" className="hover:opacity-50 transition-opacity">Artists</Link></li>
            <li><Link to="/book" className="hover:opacity-50 transition-opacity">Book</Link></li>
            <li><Link to="/journal" className="hover:opacity-50 transition-opacity">Journal</Link></li>
            <li><Link to="/about" className="hover:opacity-50 transition-opacity">About</Link></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Legal</h4>
          <ul className="space-y-2 text-sm font-sans tracking-wide">
            <li><Link to="/privacy" className="hover:opacity-50 transition-opacity">Privacy</Link></li>
            <li><Link to="/terms" className="hover:opacity-50 transition-opacity">Terms</Link></li>
          </ul>
        </div>

        <div className="space-y-6 flex flex-col items-start md:items-end">
          <a href="https://www.instagram.com/byemanja/" target="_blank" rel="noopener noreferrer" title="Follow us on Instagram" className="p-3 border border-brand-border rounded-full hover:bg-brand-black hover:text-brand-white transition-all duration-300">
            <Instagram className="w-5 h-5" />
          </a>
          <p className="text-[10px] font-sans tracking-widest uppercase opacity-30">
            &copy; {new Date().getFullYear()} Byemanja. 
          </p>
        </div>
      </div>
    </footer>
  );
};

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
