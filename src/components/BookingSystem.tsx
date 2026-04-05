import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, ChevronRight, ChevronLeft, CheckCircle2, Scissors, Sparkles, Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { TRANSLATIONS, TEAM } from '../constants';

interface BookingSystemProps {
  lang?: 'tr' | 'en' | 'de' | 'fr' | 'ar';
}

export default function BookingSystem({ lang = 'tr' }: BookingSystemProps) {
  const [step, setStep] = useState(1);
  const t = TRANSLATIONS[lang].bookingSystem;
  const common = TRANSLATIONS[lang].common;

  const getFriendlyErrorMessage = (error: any) => {
    const message = error?.message || '';
    if (/api.*key|invalid.*api|invalid.*key/i.test(message)) {
      return lang === 'tr'
        ? 'Sistem yapılandırmasında bir sorun var. Lütfen daha sonra tekrar deneyin veya WhatsApp üzerinden bize ulaşın: +90 544 452 71 05.'
        : 'There is a problem with the service configuration. Please try again later or contact us via WhatsApp: +90 544 452 71 05.';
    }
    return message || (lang === 'tr' ? 'Randevu kaydedilemedi. Lütfen tekrar deneyin.' : 'Failed to save booking. Please try again.');
  };
  
  const SERVICES = [
    { id: 'haircut', title: TRANSLATIONS[lang].services.list[0].title, icon: <Scissors size={20} />, duration: '30m' },
    { id: 'beard', title: TRANSLATIONS[lang].services.list[1].title, icon: <Scissors size={20} />, duration: '30m' },
    { id: 'styling', title: TRANSLATIONS[lang].services.list[2].title, icon: <Sparkles size={20} />, duration: '120m' },
    { id: 'premium', title: TRANSLATIONS[lang].services.list[3].title, icon: <Star size={20} />, duration: '90m' }
  ];

  const TIME_SLOTS = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
    '13:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
    '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30',
    '21:00', '21:30'
  ];

  const [formData, setFormData] = useState({
    barber: '',
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setError('');
    
    if (!supabase) {
      const whatsappMessage = `${t.whatsapp.message}%0A%0A` +
        `${t.whatsapp.specialist}: ${formData.barber}%0A` +
        `${t.whatsapp.service}: ${formData.service}%0A` +
        `${t.whatsapp.date}: ${formData.date}%0A` +
        `${t.whatsapp.time}: ${formData.time}%0A` +
        `${t.whatsapp.name}: ${formData.name}%0A` +
        `${t.whatsapp.phone}: ${formData.phone}`;
      
      window.open(`https://wa.me/905444527105?text=${whatsappMessage}`, '_blank');
      setIsSuccess(true);
      setStep(5);
      setIsSubmitting(false);
      return;
    }

    try {
      const { error: dbError } = await supabase
        .from('bookings')
        .insert([
          {
            barber: formData.barber,
            service: formData.service,
            appointment_date: formData.date,
            appointment_time: formData.time,
            customer_name: formData.name,
            customer_phone: formData.phone,
            customer_email: formData.email,
            status: 'pending',
            reminder_sent: false
          }
        ]);

      if (dbError) throw dbError;
      
      // Trigger confirmation email via server
      try {
        await fetch('/api/send-confirmation', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formData.email,
            name: formData.name,
            barber: formData.barber,
            service: formData.service,
            date: formData.date,
            time: formData.time,
            lang
          })
        });
      } catch (emailErr) {
        console.warn('Could not send confirmation email:', emailErr);
      }
      
      setIsSuccess(true);
      setStep(5);
    } catch (err: any) {
      console.error('Booking Error:', err);
      setError(getFriendlyErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-serif font-bold text-gold mb-6">{t.steps.barber}</h3>
            <div className="grid gap-4">
              {TEAM.map(member => (
                <button
                  key={member.name}
                  onClick={() => {
                    setFormData({ ...formData, barber: member.name });
                    handleNext();
                  }}
                  className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                    formData.barber === member.name 
                      ? 'bg-gold/20 border-gold shadow-lg shadow-gold/10' 
                      : 'bg-white/5 border-white/10 hover:border-gold/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-gold/20">
                      <img src={member.image} alt={member.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="text-left">
                      <div className="font-bold text-sm">{member.name}</div>
                      <div className="text-[10px] text-off-white/50 uppercase tracking-widest">{TRANSLATIONS[lang].team[member.roleKey]}</div>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gold/50" />
                </button>
              ))}
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-serif font-bold text-gold mb-6">{t.steps.service}</h3>
            <div className="grid gap-4">
              {SERVICES.map(service => (
                <button
                  key={service.id}
                  onClick={() => {
                    setFormData({ ...formData, service: service.title });
                    handleNext();
                  }}
                  className={`flex items-center justify-between p-6 rounded-2xl border transition-all ${
                    formData.service === service.title 
                      ? 'bg-gold/20 border-gold shadow-lg shadow-gold/10' 
                      : 'bg-white/5 border-white/10 hover:border-gold/50'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                      {service.icon}
                    </div>
                    <div className="text-left">
                      <div className="font-bold">{service.title}</div>
                      <div className="text-xs text-off-white/50">{service.duration} {t.session}</div>
                    </div>
                  </div>
                  <ChevronRight size={18} className="text-gold/50" />
                </button>
              ))}
            </div>
            <button onClick={handleBack} className="w-full py-4 border border-white/10 rounded-xl text-xs uppercase tracking-widest hover:bg-white/5 transition-colors mt-4">
              {common.back}
            </button>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-serif font-bold text-gold">{t.steps.dateTime}</h3>
            <div className="space-y-6">
              <div>
                <label className="text-[10px] uppercase tracking-widest text-off-white/40 block mb-3">{t.labels.date}</label>
                <input
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-gold/50 transition-colors text-off-white"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest text-off-white/40 block mb-3">{t.labels.time}</label>
                <div className="grid grid-cols-3 gap-3">
                  {TIME_SLOTS.map(slot => (
                    <button
                      key={slot}
                      onClick={() => setFormData({ ...formData, time: slot })}
                      className={`py-3 rounded-xl border text-sm font-medium transition-all ${
                        formData.time === slot
                          ? 'bg-gold text-charcoal border-gold'
                          : 'bg-white/5 border-white/10 hover:border-gold/30'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-4 pt-6">
              <button onClick={handleBack} className="flex-1 py-4 border border-white/10 rounded-xl text-sm uppercase tracking-widest hover:bg-white/5 transition-colors">
                {common.back}
              </button>
              <button
                disabled={!formData.date || !formData.time}
                onClick={handleNext}
                className="flex-[2] py-4 bg-gold text-charcoal rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-gold-light transition-all disabled:opacity-50"
              >
                {common.continue}
              </button>
            </div>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <h3 className="text-xl font-serif font-bold text-gold">{t.steps.contact}</h3>
            <div className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                <input
                  type="text"
                  placeholder={t.labels.name}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                <input
                  type="tel"
                  placeholder={t.labels.phone}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
                />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                <input
                  type="email"
                  placeholder={t.labels.email}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-6 py-4 focus:outline-none focus:border-gold/50 transition-colors"
                />
              </div>
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-xs text-center">
                {error}
              </div>
            )}

            <div className="flex gap-4 pt-6">
              <button onClick={handleBack} className="flex-1 py-4 border border-white/10 rounded-xl text-sm uppercase tracking-widest hover:bg-white/5 transition-colors">
                {common.back}
              </button>
              <button
                disabled={!formData.name || !formData.phone || isSubmitting}
                onClick={handleSubmit}
                className="flex-[2] py-4 bg-gold text-charcoal rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-gold-light transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="w-5 h-5 border-2 border-charcoal border-t-transparent rounded-full"
                  />
                ) : t.cta}
              </button>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-10 space-y-6"
          >
            <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center text-gold mx-auto mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h3 className="text-3xl font-serif font-bold text-gold">{t.success.title}</h3>
            <p className="text-off-white/60 leading-relaxed">
              {t.success.thankYou}, <span className="text-off-white font-bold">{formData.name}</span>. <br />
              {formData.service} - <span className="text-gold font-bold">{formData.barber}</span> <br />
              <span className="text-gold font-bold">{formData.date} - {formData.time}</span>
            </p>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4 text-xs text-off-white/60 max-w-sm mx-auto">
              <p>{t.success.emailInfo}</p>
            </div>
            <button
              onClick={() => {
                setStep(1);
                setFormData({ barber: '', service: '', date: '', time: '', name: '', phone: '', email: '' });
                setIsSuccess(false);
              }}
              className="mt-8 px-10 py-4 border border-gold/30 text-gold rounded-full text-sm uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-all"
            >
              {t.success.bookAnother}
            </button>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto bg-white/[0.02] border border-white/10 rounded-[2.5rem] p-8 md:p-12 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-12">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold">
            <Calendar size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-serif font-bold">{t.title}</h2>
            <div className="flex gap-1 mt-1">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`h-1 rounded-full transition-all ${i === step ? 'w-6 bg-gold' : i < step ? 'w-3 bg-gold/50' : 'w-3 bg-white/10'}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="text-[10px] uppercase tracking-[0.2em] text-off-white/30">{t.step} {step} / 4</div>
      </div>

      <AnimatePresence mode="wait">
        {renderStep()}
      </AnimatePresence>
    </div>
  );
}
