import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, MapPin, Clock, ArrowRight, X, AlertCircle } from "lucide-react";
import { useApp } from "../context/AppContext";
import { Link } from "react-router-dom";

export const ReservationsPage = () => {
  const { reservations, removeReservation } = useApp();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleDelete = () => {
    if (selectedId) {
      removeReservation(selectedId);
      setSelectedId(null);
    }
  };

  return (
    <div className="min-h-screen bg-brand-white pt-32 pb-32 px-8">
      <div className="max-w-4xl mx-auto space-y-16">
        <header className="space-y-4">
          <h4 className="text-[10px] font-sans tracking-[0.5em] uppercase opacity-40">Personal Dashboard</h4>
          <h1 className="text-6xl md:text-8xl tracking-tighter">My Reservations</h1>
        </header>

        {reservations.length === 0 ? (
          // ... existing empty state ...
          <div className="text-center py-24 border-2 border-dashed border-brand-border rounded-3xl space-y-6">
            <Calendar size={48} className="mx-auto opacity-10" />
            <div className="space-y-2">
              <p className="text-xl italic opacity-40">No reservations yet.</p>
              <p className="text-sm font-sans tracking-wide">Capture your first moment with a professional artist.</p>
            </div>
            <Link to="/photographers" className="inline-block px-12 py-4 bg-brand-black text-brand-white rounded-full font-sans text-xs tracking-widest uppercase">
              Explore Artists
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {reservations.map((res) => (
              <motion.div
                key={res.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group flex flex-col md:flex-row items-center gap-8 p-8 border border-brand-border rounded-3xl hover:border-brand-black/20 transition-all"
              >
                <div className="w-32 h-32 md:w-48 md:h-48 overflow-hidden rounded-2xl grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img 
                    src={res.photographerImage} 
                    alt={res.photographerName} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-1 space-y-6 w-full text-center md:text-left">
                  <div className="space-y-2">
                    <span className="text-[10px] font-sans tracking-widest uppercase bg-brand-black/5 px-3 py-1 rounded-full">
                      {res.status}
                    </span>
                    <h3 className="text-3xl tracking-tight">{res.photographerName}</h3>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div className="space-y-1">
                      <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Date</p>
                      <div className="flex items-center justify-center md:justify-start space-x-2 text-sm">
                        <Calendar size={14} className="opacity-40" />
                        <span>{res.date}</span>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Time</p>
                      <div className="flex items-center justify-center md:justify-start space-x-2 text-sm">
                        <Clock size={14} className="opacity-40" />
                        <span>{res.time}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 md:pt-0">
                  <button 
                    onClick={() => setSelectedId(res.id)}
                    className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
                  >
                    <span>Manage</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-brand-white rounded-3xl overflow-hidden p-12 space-y-8"
            >
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
                  <AlertCircle size={32} />
                </div>
                <h2 className="text-3xl tracking-tighter">Cancel Reservation?</h2>
                <p className="text-sm font-sans text-brand-black/40 italic">
                  This action cannot be undone. You will need to book again if you change your mind.
                </p>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={handleDelete}
                  className="w-full bg-red-500 text-brand-white rounded-2xl py-4 font-sans text-xs tracking-widest uppercase hover:bg-red-600 transition-all"
                >
                  Confirm Cancellation
                </button>
                <button 
                  onClick={() => setSelectedId(null)}
                  className="w-full bg-brand-black/5 rounded-2xl py-4 font-sans text-xs tracking-widest uppercase hover:bg-brand-black/10 transition-all"
                >
                  Keep Booking
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
