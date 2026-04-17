import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Star, MapPin, Languages, Clock, Camera, Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import { PHOTOGRAPHERS, Photographer } from "../data";
import { Calendar } from "../components/Calendar";

export const ProfilePage = () => {
  const { name } = useParams();
  const [photographer, setPhotographer] = useState<Photographer | null>(null);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const found = PHOTOGRAPHERS.find(p => p.name.toLowerCase().replace(' ', '-') === name);
    if (found) setPhotographer(found);
    window.scrollTo(0, 0);
  }, [name]);

  if (!photographer) return null;

  const galleryFilters = ["All", "Portrait", "Wedding", "Street", "Event"];

  return (
    <div className="min-h-screen bg-brand-white">
      {/* Hero */}
      <section className="relative h-[80vh] overflow-hidden grain-overlay">
        <img 
          src={photographer.heroImage} 
          alt={photographer.name} 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
        <div className="absolute bottom-16 left-8 md:left-24 space-y-6 text-brand-white">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 px-4 py-1 rounded-full border border-brand-white/20 backdrop-blur-sm text-[10px] font-sans tracking-widest uppercase`}>
              <div className={`w-1.5 h-1.5 rounded-full ${photographer.availableThisWeek ? 'bg-green-400' : 'bg-brand-white/40'}`} />
              <span>{photographer.availableThisWeek ? 'Available this week' : 'Fully Booked'}</span>
            </div>
            <div className="flex items-center space-x-1 px-4 py-1 rounded-full border border-brand-white/20 backdrop-blur-sm text-[10px] font-sans tracking-widest uppercase">
              <Star size={10} fill="currentColor" />
              <span>{photographer.rating}</span>
            </div>
          </div>
          <h1 className="leading-none">{photographer.name}</h1>
          <div className="flex flex-wrap gap-4">
            <span className="text-sm font-sans tracking-widest uppercase opacity-70 flex items-center gap-2">
              <MapPin size={14} /> {photographer.city}
            </span>
            <span className="text-sm font-sans tracking-widest uppercase opacity-70 border border-brand-white/20 px-3 py-1 rounded-full">
              {photographer.specialty}
            </span>
          </div>
        </div>
      </section>

      {/* Bio & Stats */}
      <section className="py-32 px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-24">
        <div className="space-y-12">
          <div className="space-y-6">
            <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">The Artist</h4>
            <p className="text-3xl font-serif italic leading-relaxed text-brand-black/80">
              {photographer.bio}
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-brand-border">
            {[
              { label: "Experience", value: photographer.stats.experience, icon: Camera },
              { label: "Shoots", value: photographer.stats.shoots, icon: Check },
              { label: "Languages", value: photographer.stats.languages.join(", "), icon: Languages },
              { label: "Response", value: photographer.stats.responseTime, icon: Clock }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <stat.icon size={16} strokeWidth={1} className="opacity-30" />
                <p className="text-xl">{stat.value}</p>
                <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-brand-black/5 p-12 rounded-3xl space-y-8">
          <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40 text-center">Availability</h4>
          <Calendar 
            readOnly 
            unavailableDates={photographer.unavailableDates} 
            onSelectDate={() => {}} 
          />
          <Link 
            to={`/book?photographer=${photographer.id}`}
            className="block w-full py-5 bg-brand-black text-brand-white rounded-full text-center font-sans text-xs tracking-widest uppercase hover:opacity-90 transition-opacity"
          >
            Book this photographer
          </Link>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="py-32 bg-brand-black/5">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 space-y-8 md:space-y-0">
            <h2 className="text-5xl">Portfolio</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {galleryFilters.map(f => (
                <button 
                  key={f}
                  onClick={() => setActiveGalleryFilter(f)}
                  className={`
                    px-6 py-2 rounded-full text-[10px] font-sans tracking-widest uppercase transition-all
                    ${activeGalleryFilter === f ? 'bg-brand-black text-brand-white' : 'border border-brand-border hover:border-brand-black'}
                  `}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="masonry-grid">
            {photographer.portfolio.map((img, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="masonry-item group relative cursor-zoom-in overflow-hidden rounded-xl"
                onClick={() => setLightboxImage(img)}
              >
                <img 
                  src={img} 
                  alt={`Portfolio ${i}`} 
                  className="w-full grayscale transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 border-0 group-hover:border-[12px] border-brand-white/10 transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-32 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h2 className="text-5xl md:text-6xl mb-4">Packages</h2>
          <p className="text-brand-black/50 font-sans tracking-widest uppercase text-xs">Tailored for your vision</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {photographer.packages.map((pkg, i) => (
            <div 
              key={i}
              className="group p-12 border border-brand-border rounded-3xl space-y-8 hover:bg-brand-black hover:text-brand-white transition-all duration-500"
            >
              <div className="space-y-2">
                <h3 className="text-3xl">{pkg.name}</h3>
                <p className="text-sm font-sans tracking-widest uppercase opacity-50">{pkg.duration}</p>
              </div>
              <p className="text-4xl">€{pkg.price}</p>
              <ul className="space-y-4 text-sm font-serif italic opacity-70">
                <li>• {pkg.photos}</li>
                <li>• Online gallery</li>
                <li>• High-res downloads</li>
                <li>• Commercial usage rights</li>
              </ul>
              <Link 
                to={`/book?photographer=${photographer.id}&package=${pkg.name}`}
                className="block w-full py-4 border border-brand-black group-hover:border-brand-white rounded-full text-center font-sans text-[10px] tracking-widest uppercase transition-colors"
              >
                Select Package
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section className="py-32 bg-brand-black/5">
        <div className="max-w-4xl mx-auto px-8">
          <h2 className="text-5xl text-center mb-24">Kind Words</h2>
          <div className="space-y-16">
            {photographer.reviews.map((review, i) => (
              <div key={i} className="space-y-8 pb-16 border-b border-brand-border last:border-0">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={12} fill={j < review.rating ? "currentColor" : "none"} className={j < review.rating ? "text-brand-black" : "text-brand-black/20"} />
                  ))}
                </div>
                <p className="font-display-quote leading-relaxed">"{review.quote}"</p>
                <div className="flex justify-between items-center text-[10px] font-sans tracking-widest uppercase opacity-40">
                  <span>{review.author}</span>
                  <span>{review.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-black flex items-center justify-center p-8"
          >
            <button 
              onClick={() => setLightboxImage(null)}
              className="absolute top-8 right-8 text-brand-white hover:opacity-50 transition-opacity"
            >
              <X size={32} />
            </button>
            <button className="absolute left-8 top-1/2 -translate-y-1/2 text-brand-white hover:opacity-50 transition-opacity">
              <ChevronLeft size={48} strokeWidth={1} />
            </button>
            <button className="absolute right-8 top-1/2 -translate-y-1/2 text-brand-white hover:opacity-50 transition-opacity">
              <ChevronRight size={48} strokeWidth={1} />
            </button>
            <img 
              src={lightboxImage} 
              alt="Lightbox" 
              className="max-w-full max-h-full object-contain grayscale"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
