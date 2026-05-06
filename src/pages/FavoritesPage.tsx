import React from "react";
import { motion } from "motion/react";
import { Heart, ArrowRight } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";
import { PHOTOGRAPHERS } from "../data";

export const FavoritesPage = () => {
  const { favorites, toggleFavorite } = useApp();
  const favoritePhotographers = PHOTOGRAPHERS.filter(p => favorites.includes(p.name));

  return (
    <div className="min-h-screen bg-brand-white pt-32 pb-32 px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        <header className="space-y-4">
          <h4 className="text-[10px] font-sans tracking-[0.5em] uppercase opacity-40">Your Collection</h4>
          <h1 className="text-6xl md:text-8xl tracking-tighter">Favorites</h1>
        </header>

        {favoritePhotographers.length === 0 ? (
          <div className="text-center py-48 space-y-8">
            <Heart size={64} className="mx-auto opacity-10" strokeWidth={1} />
            <p className="text-2xl font-display italic opacity-40">Your collection is empty.</p>
            <Link to="/photographers" className="inline-block px-12 py-4 border border-brand-black rounded-full text-xs font-sans tracking-widest uppercase hover:bg-brand-black hover:text-brand-white transition-all">
              Discover Artists
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
            {favoritePhotographers.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group relative h-[60vh] rounded-3xl overflow-hidden bg-brand-black"
              >
                <Link 
                  to={`/photographer/${p.name.toLowerCase().split(' ').join('-')}`}
                  className="block w-full h-full relative"
                >
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                  
                  <div className="absolute bottom-12 left-12 right-12 text-brand-white space-y-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-sans tracking-widest uppercase opacity-70">{p.specialties?.[0]}</p>
                      <h3 className="text-4xl tracking-tighter">{p.name}</h3>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase group-hover:pl-2 transition-all">
                      <span>View Profile</span>
                      <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>

                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite(p.name);
                  }}
                  className="absolute top-8 right-8 z-20 text-brand-white p-2 hover:scale-110 transition-transform"
                  aria-label="Remove from favorites"
                >
                  <Heart className="fill-brand-white" size={24} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
