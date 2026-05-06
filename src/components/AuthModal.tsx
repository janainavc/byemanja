import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Mail, Lock, User, ArrowRight } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      onClose();
      setIsSuccess(false);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-black/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-brand-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-brand-black/5 transition-colors z-10"
            >
              <X size={20} className="opacity-40" />
            </button>

            <div className="p-12 space-y-8">
              {isSuccess ? (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-12 space-y-4"
                >
                  <div className="w-16 h-16 bg-brand-black text-brand-white rounded-full flex items-center justify-center mx-auto mb-6">
                    <ArrowRight size={32} />
                  </div>
                  <h2 className="text-3xl tracking-tighter">Welcome to the Collection</h2>
                  <p className="text-sm font-sans opacity-40">Your account has been created successfully.</p>
                </motion.div>
              ) : (
                <>
                  <div className="text-center space-y-2">
                    <h2 className="text-4xl tracking-tighter">
                      {isLogin ? "Welcome Back" : "Join the Community"}
                    </h2>
                    <p className="text-sm font-sans tracking-wide text-brand-black/40 italic">
                      {isLogin ? "Enter your credentials to continue" : "Create an account to start your collection"}
                    </p>
                  </div>

                  <form className="space-y-4" onSubmit={handleSubmit}>
                    {!isLogin && (
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20" size={18} />
                        <input 
                          required
                          type="text" 
                          placeholder="Display Name"
                          className="w-full bg-brand-black/5 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-sans placeholder:opacity-40 focus:ring-1 focus:ring-brand-black/20 outline-none transition-all"
                        />
                      </div>
                    )}
                    
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20" size={18} />
                      <input 
                        required
                        type="email" 
                        placeholder="Email Address"
                        className="w-full bg-brand-black/5 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-sans placeholder:opacity-40 focus:ring-1 focus:ring-brand-black/20 outline-none transition-all"
                      />
                    </div>

                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 opacity-20" size={18} />
                      <input 
                        required
                        type="password" 
                        placeholder="Password"
                        className="w-full bg-brand-black/5 border-none rounded-2xl py-4 pl-12 pr-4 text-sm font-sans placeholder:opacity-40 focus:ring-1 focus:ring-brand-black/20 outline-none transition-all"
                      />
                    </div>

                    <button className="w-full bg-brand-black text-brand-white rounded-2xl py-4 font-sans text-xs tracking-[0.2em] uppercase hover:bg-brand-black/90 transition-all flex items-center justify-center space-x-2 group mt-4">
                      <span>{isLogin ? "Sign In" : "Create Account"}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </form>

                  <div className="text-center pt-4">
                    <button 
                      onClick={() => setIsLogin(!isLogin)}
                      className="text-[10px] font-sans tracking-widest uppercase opacity-40 hover:opacity-100 transition-opacity"
                    >
                      {isLogin ? "New to Byemanja? Create Account" : "Already have an account? Sign In"}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
