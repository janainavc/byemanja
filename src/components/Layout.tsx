import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Instagram } from "lucide-react";

export const Header = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-brand-white/80 backdrop-blur-md border-b border-brand-border">
      <Link to="/" className="text-2xl font-display">Byemanja</Link>
      <div className="hidden md:flex space-x-12 text-xs font-sans tracking-widest uppercase">
        <Link to="/" className="hover:opacity-50 transition-opacity">Home</Link>
        <Link to="/photographers" className="hover:opacity-50 transition-opacity">Explore</Link>
        <Link to="/book" className="hover:opacity-50 transition-opacity">Book</Link>
      </div>
      <button className="text-xs font-sans tracking-widest uppercase border border-brand-black/20 px-6 py-2 rounded-full hover:bg-brand-black hover:text-brand-white transition-all">
        Sign In
      </button>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="py-24 px-8 border-t border-brand-border bg-brand-white">
      <div className="max-w-7xl mx-auto mb-20 text-center">
        <div className="klaviyo-form-SkRciX"></div>
      </div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 items-start">
        <div className="space-y-6">
          <h2 className="text-3xl">Byemanja</h2>
          <p className="text-sm font-display text-brand-black/50">Elevating the art of the moment.</p>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Navigation</h4>
          <ul className="space-y-2 text-sm font-sans tracking-wide">
            <li><Link to="/photographers" className="hover:opacity-50 transition-opacity">Artists</Link></li>
            <li><Link to="/book" className="hover:opacity-50 transition-opacity">Book</Link></li>
            <li><a href="#" className="hover:opacity-50 transition-opacity">Journal</a></li>
            <li><a href="#" className="hover:opacity-50 transition-opacity">About</a></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Legal</h4>
          <ul className="space-y-2 text-sm font-sans tracking-wide">
            <li><a href="#" className="hover:opacity-50 transition-opacity">Privacy</a></li>
            <li><a href="#" className="hover:opacity-50 transition-opacity">Terms</a></li>
          </ul>
        </div>

        <div className="space-y-6 flex flex-col items-start md:items-end">
          <a href="#" className="p-3 border border-brand-border rounded-full hover:bg-brand-black hover:text-brand-white transition-all duration-300">
            <Instagram className="w-5 h-5" />
          </a>
          <p className="text-[10px] font-sans tracking-widest uppercase opacity-30">
            &copy; {new Date().getFullYear()} Byemanja. All rights reserved.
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
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="pt-24" // Offset for fixed header
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
};
