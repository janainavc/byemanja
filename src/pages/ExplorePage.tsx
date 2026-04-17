import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Search, Filter, Star, ArrowRight, X } from "lucide-react";
import { PHOTOGRAPHERS } from "../data";

export const ExplorePage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState("All Cities");
  const [priceRange, setPriceRange] = useState(500);
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const specialties = ["Portrait", "Wedding", "Family", "Event", "Street", "Fashion"];
  const cities = ["All Cities", "Paris", "Berlin", "Lisbon", "London", "New York"];

  const filteredPhotographers = PHOTOGRAPHERS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialties.length === 0 || selectedSpecialties.includes(p.specialty);
    const matchesCity = selectedCity === "All Cities" || p.city === selectedCity;
    const matchesPrice = p.pricePerHour <= priceRange;
    const matchesAvailability = !showAvailableOnly || p.availableThisWeek;
    const matchesRating = p.rating >= minRating;

    return matchesSearch && matchesSpecialty && matchesCity && matchesPrice && matchesAvailability && matchesRating;
  });

  const toggleSpecialty = (s: string) => {
    setSelectedSpecialties(prev => 
      prev.includes(s) ? prev.filter(item => item !== s) : [...prev, s]
    );
  };

  return (
    <div className="min-h-screen bg-brand-white">
      {/* Hero */}
      <section className="py-24 px-8 border-b border-brand-border grain-overlay">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <h1 className="">Find your photographer</h1>
          <p className="text-xl font-serif italic text-brand-black/60">Curated artists for your most meaningful moments.</p>
          
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-brand-black/30 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search by name or specialty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-16 pr-6 py-5 rounded-full border border-brand-border focus:outline-none focus:border-brand-black transition-colors font-sans text-sm tracking-wide"
            />
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-8 py-16 flex flex-col lg:flex-row gap-16">
        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setShowFilters(true)}
          className="lg:hidden flex items-center justify-center space-x-2 border border-brand-border py-4 rounded-full font-sans text-xs tracking-widest uppercase"
        >
          <Filter size={14} />
          <span>Filters</span>
        </button>

        {/* Sidebar Filters */}
        <aside className={`
          fixed inset-0 z-[60] bg-brand-white p-8 overflow-y-auto transition-transform duration-500 lg:relative lg:inset-auto lg:z-auto lg:p-0 lg:w-64 lg:block
          ${showFilters ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="flex justify-between items-center mb-12 lg:hidden">
            <h2 className="text-3xl">Filters</h2>
            <button onClick={() => setShowFilters(false)}><X /></button>
          </div>

          <div className="space-y-12">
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
                className={`
                  w-10 h-5 rounded-full relative transition-colors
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
              }}
              className="text-[10px] font-sans tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity underline underline-offset-4"
            >
              Reset all filters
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
                  <Link to={`/photographer/${p.name.toLowerCase().replace(' ', '-')}`} className="block space-y-6">
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-brand-border">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4 flex space-x-2">
                        <span className="bg-brand-white/90 backdrop-blur px-3 py-1 rounded-full text-[10px] font-sans tracking-widest uppercase">{p.specialty}</span>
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
              <p className="text-3xl font-serif italic text-brand-black/40">No photographers match your search.</p>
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
