import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Check, Star, ArrowRight, ArrowLeft, Camera, Calendar as CalendarIcon, Clock, User, Search, MapPin, Mail, MessageSquare } from "lucide-react";
import { PHOTOGRAPHERS, Photographer } from "../data";
import { Calendar } from "../components/Calendar";
import { useApp } from "../context/AppContext";

export const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [selectedPhotographer, setSelectedPhotographer] = useState<Photographer | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [duration, setDuration] = useState("1h");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { addReservation } = useApp();
  const [bookingFilters, setBookingFilters] = useState({
    search: "",
    specialty: "",
    city: ""
  });

  const specs = ["Portrait", "Wedding", "Family", "Event", "Street", "Fashion"];
  const cities = ["Paris", "Berlin", "Lisbon", "London", "New York", "Moscow", "Rome", "Tokyo", "Milan", "Rio de Janeiro"];

  const filteredPhotographers = PHOTOGRAPHERS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(bookingFilters.search.toLowerCase());
    const matchesSpec = !bookingFilters.specialty || p.specialties.includes(bookingFilters.specialty);
    const matchesCity = !bookingFilters.city || p.city === bookingFilters.city;
    return matchesSearch && matchesSpec && matchesCity;
  });

  const addons = [
    { id: "rush", label: "Express Editing (24h)", price: 50 },
    { id: "extra", label: "Extra 10 photos", price: 30 },
    { id: "raw", label: "RAW Files delivery", price: 100 }
  ];

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  useEffect(() => {
    const photographerId = searchParams.get("photographer");
    if (photographerId) {
      const found = PHOTOGRAPHERS.find(p => p.id === photographerId);
      if (found) {
        setSelectedPhotographer(found);
        setStep(2); // Auto-advance to schedule if photographer is specified in URL
      }
    }
  }, [searchParams]);

  const timeSlots = ["10:00", "11:30", "14:00", "15:30", "17:00", "18:30"];
  // Mock logic: some photographers have specific slots taken on specific days
  const takenSlots = selectedDate && selectedDate.getDate() % 2 === 0 ? ["11:30", "17:00"] : []; 
  const isDayFullyFree = takenSlots.length === 0;

  const durations = [
    { label: "1h", multiplier: 1 },
    { label: "2h", multiplier: 1.8 },
    { label: "Half-day", multiplier: 3.5, recursiveCheck: true },
    { label: "Full-day", multiplier: 6, recursiveCheck: true }
  ];

  const totalPrice = selectedPhotographer 
    ? Math.round(selectedPhotographer.pricePerHour * (durations.find(d => d.label === duration)?.multiplier || 1)) +
      selectedAddons.reduce((acc, id) => acc + (addons.find(a => a.id === id)?.price || 0), 0)
    : 0;

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedPhotographer && selectedDate && selectedTime) {
      addReservation({
        photographerName: selectedPhotographer.name,
        photographerImage: selectedPhotographer.image,
        date: selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        time: selectedTime
      });
      setIsSubmitted(true);
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-8 grain-overlay">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-8"
        >
          <div className="w-24 h-24 bg-brand-black text-brand-white rounded-full flex items-center justify-center mx-auto">
            <Check size={40} />
          </div>
          <h1 className="">Your moment is booked.</h1>
          <p className="text-xl font-sans italic text-brand-black/60 max-w-md mx-auto">
            A confirmation has been sent to your email. Your photographer will reach out shortly.
          </p>
          <Link to="/" className="inline-block px-12 py-4 border border-brand-black rounded-full font-sans text-xs tracking-widest uppercase hover:bg-brand-black hover:text-brand-white transition-all">
            Return Home
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-white pb-32">
      {/* Hero Header - Conditional Size */}
      {!selectedPhotographer || step === 1 ? (
        <section className="relative py-16 md:py-24 px-8 bg-brand-black text-brand-white grain-overlay overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img 
              src="https://images.unsplash.com/photo-1493733441175-fb14434ef9fd?auto=format&fit=crop&q=80&w=1920" 
              alt="Booking Background" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale"
            />
          </div>
          <div className="max-w-3xl mx-auto text-center relative z-10 space-y-4">
            <h1 className="text-4xl md:text-7xl">Reserve your Session</h1>
            <p className="text-[10px] font-sans tracking-[0.3em] uppercase opacity-60">Seamless coordination for your visual story</p>
          </div>
        </section>
      ) : (
        // Mini Header when photographer is selected and on schedule/confirm steps
        <section className="bg-brand-black text-brand-white py-8 px-8 border-b border-brand-white/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-white/20">
                <img src={selectedPhotographer.image} alt={selectedPhotographer.name} className="w-full h-full object-cover" />
              </div>
              <div className="space-y-0.5">
                <h2 className="text-xl tracking-tighter">{selectedPhotographer.name}</h2>
                <p className="text-[8px] font-sans tracking-widest uppercase opacity-50 underline decoration-brand-white/20 cursor-pointer" onClick={() => { setSelectedPhotographer(null); setStep(1); }}>Change Artist</p>
              </div>
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Step {step} of 3</p>
              <h3 className="text-sm tracking-widest uppercase font-medium">{step === 2 ? 'Scheduling' : 'Confirmation'}</h3>
            </div>
          </div>
        </section>
      )}

      {/* Progress Bar - More compact */}
      <div className={`${!selectedPhotographer || step === 1 ? 'max-w-3xl' : 'max-w-5xl'} mx-auto px-8 py-8`}>
        <div className="flex justify-between items-center mb-4">
          {[1, 2, 3].map(s => (
            <div key={s} className="flex flex-col items-center space-y-2">
              <div className={`
                w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-sans transition-all
                ${step >= s ? 'bg-brand-black text-brand-white' : 'bg-brand-black/5 text-brand-black/30'}
              `}>
                {s}
              </div>
              <span className={`text-[10px] font-sans tracking-widest uppercase ${step >= s ? 'opacity-100' : 'opacity-30'}`}>
                {s === 1 ? 'Artist' : s === 2 ? 'Schedule' : 'Confirm'}
              </span>
            </div>
          ))}
        </div>
        <div className="relative h-px bg-brand-black/5 w-full">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-brand-black"
            initial={{ width: "0%" }}
            animate={{ width: step === 1 ? "0%" : step === 2 ? "50%" : "100%" }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8">
        <AnimatePresence mode="wait">
          {/* Step 1: Choose Photographer */}
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-16"
            >
              <div className="text-center">
                <h2 className="text-5xl mb-4">Choose your artist</h2>
                <p className="text-brand-black/50 font-sans tracking-widest uppercase text-xs">Select the vision that speaks to you</p>
              </div>

              <div className="space-y-8">
                {selectedPhotographer ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-2xl mx-auto p-12 border border-brand-black rounded-3xl bg-brand-black text-brand-white space-y-8 flex flex-col items-center text-center"
                  >
                    <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-brand-white/20">
                      <img 
                        src={selectedPhotographer.image} 
                        alt={selectedPhotographer.name} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-4xl tracking-tighter">{selectedPhotographer.name}</h3>
                      <p className="text-xs font-sans tracking-widest uppercase opacity-60">Selected Artist — {selectedPhotographer.specialties.join(", ")}</p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-4">
                      <button 
                        onClick={handleNext}
                        className="flex-1 px-8 py-4 bg-brand-white text-brand-black rounded-full font-sans text-xs tracking-widest uppercase hover:bg-brand-white/90 transition-all font-medium"
                      >
                        Continue with {selectedPhotographer.name.split(' ')[0]}
                      </button>
                      <button 
                        onClick={() => setSelectedPhotographer(null)}
                        className="flex-1 px-8 py-4 border border-brand-white/20 rounded-full font-sans text-xs tracking-widest uppercase hover:bg-brand-white/10 transition-all"
                      >
                        Choose another artist
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <>
                    <div className="grid md:grid-cols-3 gap-4">
                      <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-black/30 w-4 h-4" />
                        <input 
                          type="text"
                          placeholder="Search name..."
                          className="w-full bg-brand-black/5 border-none rounded-full py-3 pl-12 pr-6 text-sm focus:ring-1 focus:ring-brand-black outline-none"
                          value={bookingFilters.search}
                          onChange={(e) => setBookingFilters(prev => ({ ...prev, search: e.target.value }))}
                        />
                      </div>
                      <select 
                        className="w-full bg-brand-black/5 border-none rounded-full py-3 px-6 text-sm focus:ring-1 focus:ring-brand-black outline-none appearance-none"
                        value={bookingFilters.specialty}
                        onChange={(e) => setBookingFilters(prev => ({ ...prev, specialty: e.target.value }))}
                      >
                        <option value="">All Specialties</option>
                        {specs.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <select 
                        className="w-full bg-brand-black/5 border-none rounded-full py-3 px-6 text-sm focus:ring-1 focus:ring-brand-black outline-none appearance-none"
                        value={bookingFilters.city}
                        onChange={(e) => setBookingFilters(prev => ({ ...prev, city: e.target.value }))}
                      >
                        <option value="">All Cities</option>
                        {cities.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                      {filteredPhotographers.map(p => (
                        <button 
                          key={p.id}
                          onClick={() => setSelectedPhotographer(p)}
                          aria-pressed={selectedPhotographer?.id === p.id}
                          className={`
                            text-left relative w-full p-6 rounded-3xl border transition-all duration-500 group outline-none focus-visible:ring-2 focus-visible:ring-brand-black
                            ${selectedPhotographer?.id === p.id ? 'border-brand-black ring-1 ring-brand-black' : 'border-brand-border hover:border-brand-black/40'}
                          `}
                        >
                          {selectedPhotographer?.id === p.id && (
                            <div className="absolute top-4 right-4 z-10 w-6 h-6 bg-brand-black text-brand-white rounded-full flex items-center justify-center">
                              <Check size={14} />
                            </div>
                          )}
                          <div className="aspect-square overflow-hidden rounded-2xl mb-6">
                            <img 
                              src={p.image} 
                              alt={p.name} 
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between items-center">
                              <h3 className="text-2xl">{p.name}</h3>
                              <div className="flex items-center space-x-1 text-[10px] font-sans">
                                <Star size={10} fill="currentColor" />
                                <span>{p.rating}</span>
                              </div>
                            </div>
                            <div className="flex justify-between items-end">
                              <p className="text-xs font-sans tracking-widest uppercase opacity-50">{p.specialties.join(", ")}</p>
                              <p className="text-sm font-sans">from €{p.pricePerHour}/h</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="flex justify-center">
                <button 
                  disabled={!selectedPhotographer}
                  onClick={handleNext}
                  className={`
                    px-16 py-5 rounded-full font-sans text-xs tracking-widest uppercase transition-all
                    ${selectedPhotographer ? 'bg-brand-black text-brand-white hover:opacity-90' : 'bg-brand-black/5 text-brand-black/20 cursor-not-allowed'}
                  `}
                >
                  Continue to Schedule
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-5xl mx-auto space-y-16"
            >
              <div className="text-center">
                <h2 className="text-5xl mb-4">Pick a date & time</h2>
                <p className="text-brand-black/50 font-sans tracking-widest uppercase text-xs">When shall we capture your story?</p>
              </div>

              <div className="grid lg:grid-cols-2 gap-24">
                <div className="space-y-12">
                  <Calendar 
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    unavailableDates={selectedPhotographer?.unavailableDates}
                  />
                </div>

                <div className="space-y-12">
                  {selectedDate ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
                      <div className="space-y-6">
                        <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Available Slots</h4>
                        <div className="grid grid-cols-3 gap-4">
                          {timeSlots.map(t => (
                            <button
                              key={t}
                              disabled={takenSlots.includes(t)}
                              onClick={() => setSelectedTime(t)}
                              className={`
                                py-3 rounded-full text-xs font-sans tracking-widest uppercase transition-all border
                                ${takenSlots.includes(t) ? 'opacity-20 cursor-not-allowed border-brand-border' : 
                                  selectedTime === t ? 'bg-brand-black text-brand-white border-brand-black' : 'border-brand-border hover:border-brand-black'}
                              `}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-6">
                        <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Session Duration</h4>
                        <div className="grid grid-cols-2 gap-4">
                          {durations.map(d => {
                            const isDisabled = (d.label === "Half-day" || d.label === "Full-day") && !isDayFullyFree;
                            return (
                              <button
                                key={d.label}
                                disabled={isDisabled}
                                onClick={() => setDuration(d.label)}
                                aria-pressed={duration === d.label}
                                className={`
                                  py-3 rounded-full text-xs font-sans tracking-widest uppercase transition-all border outline-none focus-visible:ring-2 focus-visible:ring-brand-black
                                  ${isDisabled ? 'opacity-20 cursor-not-allowed border-brand-border' : 
                                    duration === d.label ? 'bg-brand-black text-brand-white border-brand-black' : 'border-brand-border hover:border-brand-black'}
                                `}
                              >
                                {d.label}
                                {isDisabled && <span className="block text-[8px] opacity-60">Day not fully free</span>}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="space-y-6">
                        <h4 className="text-[10px] font-sans tracking-widest uppercase opacity-40">Optional Add-ons</h4>
                        <div className="space-y-3">
                          {addons.map(addon => (
                            <button
                              key={addon.id}
                              onClick={() => toggleAddon(addon.id)}
                              aria-pressed={selectedAddons.includes(addon.id)}
                              className={`
                                w-full flex justify-between items-center px-6 py-3 rounded-xl border transition-all text-xs font-sans tracking-widest uppercase outline-none focus-visible:ring-2 focus-visible:ring-brand-black
                                ${selectedAddons.includes(addon.id) ? 'bg-brand-black/5 border-brand-black' : 'border-brand-border hover:border-brand-black'}
                              `}
                            >
                              <span>{addon.label}</span>
                              <span className="opacity-60">+€{addon.price}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-8 border-t border-brand-border flex justify-between items-end">
                        <div className="space-y-1">
                          <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Estimated Total</p>
                          <p className="text-4xl">€{totalPrice}</p>
                        </div>
                        <button 
                          disabled={!selectedTime}
                          onClick={handleNext}
                          className={`
                            px-12 py-4 rounded-full font-sans text-xs tracking-widest uppercase transition-all
                            ${selectedTime ? 'bg-brand-black text-brand-white hover:opacity-90' : 'bg-brand-black/5 text-brand-black/20 cursor-not-allowed'}
                          `}
                        >
                          Review Booking
                        </button>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="h-full flex items-center justify-center text-center border border-dashed border-brand-border rounded-3xl p-12">
                      <p className="text-sm font-sans italic text-brand-black/40">Please select a date on the calendar to see available times.</p>
                    </div>
                  )}
                </div>
              </div>

              <button onClick={handleBack} className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity">
                <ArrowLeft size={14} />
                <span>Back to artists</span>
              </button>
            </motion.div>
          )}

          {/* Step 3: Summary & Confirmation */}
          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-24"
            >
              <div className="space-y-12">
                <h2 className="text-5xl">Review Details</h2>
                
                <div className="bg-brand-black/5 p-8 rounded-3xl space-y-8">
                  <div className="flex items-center space-x-6">
                    <img 
                      src={selectedPhotographer?.image} 
                      alt={selectedPhotographer?.name} 
                      className="w-20 h-20 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="text-2xl">{selectedPhotographer?.name}</h3>
                      <p className="text-xs font-sans tracking-widest uppercase opacity-50">{selectedPhotographer?.specialties.join(", ")}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 pt-8 border-t border-brand-black/10">
                    <div className="space-y-2">
                      <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Date</p>
                      <div className="flex items-center space-x-2 text-sm">
                        <CalendarIcon size={14} className="opacity-40" />
                        <span>{selectedDate?.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-sans tracking-widest uppercase opacity-40">Time</p>
                      <div className="flex items-center space-x-2 text-sm">
                        <Clock size={14} className="opacity-40" />
                        <span>{selectedTime} • {duration}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-8 border-t border-brand-black/10 flex justify-between items-center">
                    <p className="text-sm font-sans tracking-widest uppercase opacity-40">Total Price</p>
                    <p className="text-3xl">€{totalPrice}</p>
                  </div>
                </div>

                <button onClick={handleBack} className="flex items-center space-x-2 text-xs font-sans tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity">
                  <ArrowLeft size={14} />
                  <span>Back to schedule</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-sans tracking-widest uppercase opacity-40">First Name</label>
                    <input required type="text" className="w-full bg-transparent border-b border-brand-border py-2 focus:outline-none focus:border-brand-black transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-sans tracking-widest uppercase opacity-40">Last Name</label>
                    <input required type="text" className="w-full bg-transparent border-b border-brand-border py-2 focus:outline-none focus:border-brand-black transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-sans tracking-widest uppercase opacity-40">Email Address</label>
                  <input required type="email" className="w-full bg-transparent border-b border-brand-border py-2 focus:outline-none focus:border-brand-black transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-sans tracking-widest uppercase opacity-40">Phone Number</label>
                  <input required type="tel" className="w-full bg-transparent border-b border-brand-border py-2 focus:outline-none focus:border-brand-black transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-sans tracking-widest uppercase opacity-40">Special Requests</label>
                  <textarea rows={4} className="w-full bg-transparent border border-brand-border rounded-xl p-4 focus:outline-none focus:border-brand-black transition-colors resize-none" />
                </div>
                
                <button type="submit" className="w-full py-5 bg-brand-black text-brand-white rounded-full font-sans text-xs tracking-widest uppercase hover:opacity-90 transition-opacity flex items-center justify-center space-x-4">
                  <span>Confirm Booking</span>
                  <ArrowRight size={16} />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
