import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, X } from 'lucide-react';

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      // Show after a short delay so it doesn't block initial load
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'declined');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:right-8 md:max-w-md z-50"
        >
          <div className="bg-charcoal/90 backdrop-blur-2xl border border-gold/20 rounded-3xl p-6 shadow-2xl shadow-black/50">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0">
                <ShieldCheck size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-serif font-bold text-gold">Privacy & Experience</h4>
                  <button onClick={() => setIsVisible(false)} className="text-off-white/30 hover:text-gold transition-colors">
                    <X size={18} />
                  </button>
                </div>
                <p className="text-xs text-off-white/60 leading-relaxed mb-6">
                  We use cookies to enhance your experience and manage your appointments. You can continue exploring Ekol Protez without accepting non-essential cookies.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleAccept}
                    className="flex-1 py-3 bg-gold text-charcoal text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-gold-light transition-all"
                  >
                    Accept All
                  </button>
                  <button
                    onClick={handleDecline}
                    className="flex-1 py-3 bg-white/5 border border-white/10 text-off-white text-[10px] font-bold uppercase tracking-widest rounded-xl hover:bg-white/10 transition-all"
                  >
                    Necessary Only
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
