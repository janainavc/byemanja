import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Check, Star, ArrowRight, ArrowLeft, Camera, Calendar as CalendarIcon, Clock, User } from "lucide-react";
import { PHOTOGRAPHERS, Photographer } from "../data";
import { Calendar } from "../components/Calendar";

export const BookingPage = () => {
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(1);
  const [selectedPhotographer, setSelectedPhotographer] = useState<Photographer | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [duration, setDuration] = useState("1h");
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const photographerId = searchParams.get("photographer");
    if (photographerId) {
      const found = PHOTOGRAPHERS.find(p => p.id === photographerId);
      if (found) setSelectedPhotographer(found);
    }
  }, [searchParams]);

  const timeSlots = ["10:00", "11:30", "14:00", "15:30", "17:00", "18:30"];
  const takenSlots = ["11:30", "17:00"]; // Mock taken slots

  const durations = [
    { label: "1h", multiplier: 1 },
    { label: "2h", multiplier: 1.8 },
    { label: "Half-day", multiplier: 3.5 },
    { label: "Full-day", multiplier: 6 }
  ];

  const totalPrice = selectedPhotographer 
    ? Math.round(selectedPhotographer.pricePerHour * (durations.find(d => d.label === duration)?.multiplier || 1))
    : 0;

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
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
          <p className="text-xl font-serif italic text-brand-black/60 max-w-md mx-auto">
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
      {/* Progress Bar */}
      <div className="max-w-3xl mx-auto px-8 py-12">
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

              <div className="grid md:grid-cols-3 gap-8">
                {PHOTOGRAPHERS.map(p => (
                  <div 
                    key={p.id}
                    onClick={() => setSelectedPhotographer(p)}
                    className={`
                      relative cursor-pointer p-6 rounded-3xl border transition-all duration-500 group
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
                        className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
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
                        <p className="text-xs font-sans tracking-widest uppercase opacity-50">{p.specialty}</p>
                        <p className="text-sm font-sans">from €{p.pricePerHour}/h</p>
                      </div>
                    </div>
                  </div>
                ))}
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
                          {durations.map(d => (
                            <button
                              key={d.label}
                              onClick={() => setDuration(d.label)}
                              className={`
                                py-3 rounded-full text-xs font-sans tracking-widest uppercase transition-all border
                                ${duration === d.label ? 'bg-brand-black text-brand-white border-brand-black' : 'border-brand-border hover:border-brand-black'}
                              `}
                            >
                              {d.label}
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
                      <p className="text-sm font-serif italic text-brand-black/40">Please select a date on the calendar to see available times.</p>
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
                      className="w-20 h-20 rounded-full object-cover grayscale"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="text-2xl">{selectedPhotographer?.name}</h3>
                      <p className="text-xs font-sans tracking-widest uppercase opacity-50">{selectedPhotographer?.specialty}</p>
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
