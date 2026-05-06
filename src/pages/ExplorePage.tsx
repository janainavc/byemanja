import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Search, Filter, Star, ArrowRight, X, Heart } from "lucide-react";
import { PHOTOGRAPHERS } from "../data";
import { useApp } from "../context/AppContext";

export const ExplorePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [priceRange, setPriceRange] = useState(500);
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState("Recommended");
  const { favorites, toggleFavorite } = useApp();

  const specialties = ["Portrait", "Wedding", "Family", "Event", "Street", "Fashion"];
  const cities = ["All Cities", "Paris", "Berlin", "Lisbon", "London", "New York", "Moscow", "Rome", "Tokyo", "Milan", "Rio de Janeiro"];

  const filteredPhotographers = PHOTOGRAPHERS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.specialties.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSpecialty = selectedSpecialties.length === 0 || p.specialties.some(s => selectedSpecialties.includes(s));
    const matchesCity = selectedCity === "All Cities" || p.city === selectedCity;
    const matchesPrice = p.pricePerHour <= priceRange;
    const matchesAvailability = !showAvailableOnly || p.availableThisWeek;
    const matchesRating = p.rating >= minRating;

    return matchesSearch && matchesSpecialty && matchesCity && matchesPrice && matchesAvailability && matchesRating;
  }).sort((a, b) => {
    if (sortBy === "Price: Low to High") return a.pricePerHour - b.pricePerHour;
    if (sortBy === "Price: High to Low") return b.pricePerHour - a.pricePerHour;
    if (sortBy === "Top Rated") return b.rating - a.rating;
    return 0; // Recommended / Default
  });

  const toggleSpecialty = (s: string) => {
    setSelectedSpecialties(prev => 
      prev.includes(s) ? prev.filter(item => item !== s) : [...prev, s]
    );
  };

  return (
    <div className="min-h-screen bg-brand-white">
      {/* Hero */}
      <section className="relative py-32 px-8 border-b border-brand-border grain-overlay overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&q=80&w=1920" 
            alt="Background" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover grayscale"
          />
        </div>
        <div className="max-w-7xl mx-auto text-center space-y-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="mb-4">Explore the Vision</h1>
            <p className="text-xl md:text-2xl font-sans italic text-brand-black/60 max-w-2xl mx-auto">
              Connect with curated artists who transform moments into permanent legacies.
            </p>
          </motion.div>
          
          <div className="max-w-2xl mx-auto relative pt-8">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-black/30 w-5 h-5 mt-4" />
            <input 
              type="text" 
              placeholder="Search by name, city, or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-6 py-6 rounded-full border border-brand-border bg-white/50 backdrop-blur-sm focus:outline-none focus:border-brand-black transition-all font-sans text-sm tracking-wide shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-24 px-8 bg-brand-black/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl">Artist Spotlights</h2>
              <p className="text-sm font-sans tracking-widest uppercase opacity-40">Monthly curated selection of exceptional talent</p>
            </div>
            <Link to="/book" className="group flex items-center space-x-4 text-xs font-sans tracking-widest uppercase border-b border-brand-black/20 pb-2 hover:border-brand-black transition-all">
              <span>Book a session</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <Link 
              to="/photographer/elena-vance" 
              onClick={() => window.scrollTo(0, 0)}
              className="relative aspect-[16/9] overflow-hidden rounded-3xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=1200" 
                alt="Featured 1" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12 text-brand-white">
                <span className="text-[10px] font-sans tracking-widest uppercase mb-2 opacity-60">Featured Artist</span>
                <h3 className="text-4xl mb-4">The Art of the Everyday</h3>
                <p className="text-sm font-sans italic opacity-70 max-w-sm">Discover how Elena Vance captures the extraordinary beauty in mundane moments.</p>
              </div>
            </Link>
            <Link 
              to="/photographer/julian-thorne" 
              onClick={() => window.scrollTo(0, 0)}
              className="relative aspect-[16/9] overflow-hidden rounded-3xl group"
            >
              <img 
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?auto=format&fit=crop&q=80&w=1200" 
                alt="Featured 2" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-12 text-brand-white">
                <span className="text-[10px] font-sans tracking-widest uppercase mb-2 opacity-60">Technique Focus</span>
                <h3 className="text-4xl mb-4">Monochrome Mastery</h3>
                <p className="text-sm font-sans italic opacity-70 max-w-sm">Julian Thorne explains his process for high-contrast street photography.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 py-16 flex flex-col lg:flex-row gap-16">
        {/* Mobile Filter Toggle & Sort */}
        <div className="lg:hidden flex gap-4 w-full">
          <button 
            onClick={() => setShowFilters(true)}
            aria-label="Open filters"
            className="flex-1 flex items-center justify-center space-x-2 border border-brand-border py-4 rounded-full font-sans text-xs tracking-widest uppercase focus-visible:ring-2 focus-visible:ring-brand-black outline-none"
          >
            <Filter size={14} />
            <span>Filters</span>
          </button>
          <div className="flex-1 relative">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort by"
              className="w-full h-full bg-brand-white border border-brand-border px-6 py-4 rounded-full font-sans text-xs tracking-widest uppercase appearance-none focus-visible:ring-2 focus-visible:ring-brand-black outline-none"
            >
              <option>Recommended</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Top Rated</option>
            </select>
          </div>
        </div>

        {/* Sidebar Filters */}
        <aside className={`
          fixed inset-0 z-[60] bg-brand-white p-8 overflow-y-auto transition-transform duration-500 lg:relative lg:inset-auto lg:z-auto lg:p-0 lg:w-64 lg:block
          ${showFilters ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="flex justify-between items-center mb-12 lg:hidden">
            <h2 className="text-3xl">Filters</h2>
            <button 
              onClick={() => setShowFilters(false)}
              aria-label="Close filters"
              className="focus-visible:ring-2 focus-visible:ring-brand-black rounded-full p-2 outline-none"
            >
              <X />
            </button>
          </div>

          <div className="space-y-12">
            {/* Sort (Desktop) */}
            <div className="hidden lg:block space-y-6">
              <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Sort By</h4>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-transparent border-b border-brand-border py-2 font-sans text-sm focus:outline-none focus:border-brand-black"
              >
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Top Rated</option>
              </select>
            </div>
            {/* Specialty */}
            <div className="space-y-6">
              <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Specialty</h4>
              <div className="space-y-3">
                {specialties.map(s => (
                  <label key={s} className="flex items-center space-x-3 cursor-pointer group">
                    <div className={`
                      w-4 h-4 border border-brand-black/20 rounded-sm flex items-center justify-center transition-colors
                      ${selectedSpecialties.includes(s) ? 'bg-brand-black border-brand-black' : 'group-hover:border-brand-black'}
                    `}>
                      {selectedSpecialties.includes(s) && <div className="w-1.5 h-1.5 bg-brand-white rounded-full" />}
                    </div>
                    <input type="checkbox" className="hidden" checked={selectedSpecialties.includes(s)} onChange={() => toggleSpecialty(s)} />
                    <span className="text-sm font-sans tracking-wide">{s}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* City */}
            <div className="space-y-6">
              <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">City</h4>
              <select 
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                className="w-full bg-transparent border-b border-brand-border py-2 font-sans text-sm focus:outline-none focus:border-brand-black"
              >
                {cities.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            {/* Price Range */}
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Max Price</h4>
                <span className="text-sm font-sans">€{priceRange}/h</span>
              </div>
              <input 
                type="range" 
                min="50" 
                max="1000" 
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(parseInt(e.target.value))}
                className="w-full accent-brand-black h-1 bg-brand-border rounded-full appearance-none cursor-pointer"
              />
            </div>

            {/* Availability */}
            <div className="flex items-center justify-between">
              <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Available this week</h4>
              <button 
                onClick={() => setShowAvailableOnly(!showAvailableOnly)}
                role="switch"
                aria-checked={showAvailableOnly}
                aria-label="Toggle availability filter"
                className={`
                  w-10 h-5 rounded-full relative transition-colors focus-visible:ring-2 focus-visible:ring-brand-black outline-none
                  ${showAvailableOnly ? 'bg-brand-black' : 'bg-brand-border'}
                `}
              >
                <div className={`
                  absolute top-1 w-3 h-3 bg-brand-white rounded-full transition-transform
                  ${showAvailableOnly ? 'translate-x-6' : 'translate-x-1'}
                `} />
              </button>
            </div>

            {/* Rating */}
            <div className="space-y-6">
              <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Minimum Rating</h4>
              <div className="flex space-x-2">
                {[4, 3, 0].map(r => (
                  <button 
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`
                      px-4 py-2 rounded-full border text-[10px] font-sans tracking-widest uppercase transition-all
                      ${minRating === r ? 'bg-brand-black text-brand-white border-brand-black' : 'border-brand-border hover:border-brand-black'}
                    `}
                  >
                    {r === 0 ? 'Any' : `${r}+ ★`}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={() => {
                setSelectedSpecialties([]);
                setSelectedCity("All Cities");
                setPriceRange(1000);
                setShowAvailableOnly(false);
                setMinRating(0);
                setSearchQuery("");
                setSortBy("Recommended");
              }}
              className="w-full py-4 border border-brand-border rounded-full text-[10px] font-sans tracking-widest uppercase hover:bg-brand-black hover:text-brand-white transition-all flex items-center justify-center space-x-2 outline-none focus-visible:ring-2 focus-visible:ring-brand-black"
            >
              <X size={12} />
              <span>Reset Filters</span>
            </button>
          </div>
        </aside>

        {/* Results Grid */}
        <main className="flex-1">
          {filteredPhotographers.length > 0 ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-12">
              {filteredPhotographers.map((p, i) => (
                <motion.div 
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group"
                >
                  <Link to={`/photographer/${p.name.toLowerCase().split(' ').join('-')}`} className="block space-y-6">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-brand-border">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          toggleFavorite(p.name);
                        }}
                        className="absolute top-6 right-6 z-20 text-brand-white p-2 rounded-full backdrop-blur-md bg-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      >
                        <Heart className={favorites.includes(p.name) ? "fill-brand-white" : ""} size={20} />
                      </button>
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        {p.specialties.map(s => (
                          <span key={s} className="bg-brand-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-sans tracking-widest uppercase">{s}</span>
                        ))}
                        {p.availableThisWeek && (
                          <span className="bg-brand-black text-brand-white px-3 py-1 rounded-full text-[10px] font-sans tracking-widest uppercase">Available</span>
                        )}
                      </div>
                      <div className="absolute bottom-4 right-4 bg-brand-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-sans tracking-widest uppercase flex items-center space-x-1">
                        <Star size={10} fill="currentColor" />
                        <span>{p.rating}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-2xl">{p.name}</h3>
                        <p className="text-xs font-sans tracking-widest uppercase opacity-50">{p.city}</p>
                      </div>
                      <p className="text-sm font-sans font-light">from €{p.pricePerHour}/h</p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="h-96 flex flex-col items-center justify-center text-center space-y-6">
              <p className="text-3xl font-sans italic text-brand-black/40">No photographers match your search.</p>
              <button 
                onClick={() => {
                  setSelectedSpecialties([]);
                  setSelectedCity("All Cities");
                  setPriceRange(1000);
                  setShowAvailableOnly(false);
                  setMinRating(0);
                  setSearchQuery("");
                }}
                className="text-xs font-sans tracking-widest uppercase border-b border-brand-black/20 pb-1 hover:border-brand-black transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}

          {filteredPhotographers.length > 0 && (
            <div className="mt-24 flex justify-center">
              <button className="px-12 py-4 border border-brand-border rounded-full font-sans text-xs tracking-widest uppercase hover:bg-brand-black hover:text-brand-white transition-all">
                Load More
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
