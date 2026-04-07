import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scissors, 
  Clock, 
  Globe, 
  Award, 
  Instagram, 
  Phone, 
  MapPin, 
  ChevronRight,
  Menu,
  X,
  Star,
  Facebook,
  MessageCircle,
  Youtube,
  Music,
  Mail
} from 'lucide-react';
import { testCloudbaseConnection } from '../lib/cloudbase';
import { TRANSLATIONS, TEAM } from '../constants';
import BookingSystem from './BookingSystem';
import CookieConsent from './CookieConsent';
import TransformationSection from './TransformationSection';
import SectionHeading from './SectionHeading';

export default function LandingPage() {
  const [lang, setLang] = useState<'tr' | 'en' | 'de' | 'fr' | 'ar'>('tr');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [testStatus, setTestStatus] = useState<'success' | 'error' | ''>('');
  const [testMessage, setTestMessage] = useState('');
  const t = TRANSLATIONS[lang];

  const languages = [
    { code: 'tr', name: 'TR' },
    { code: 'en', name: 'EN' },
    { code: 'de', name: 'DE' },
    { code: 'fr', name: 'FR' },
    { code: 'ar', name: 'AR' }
  ];

  const cycleLang = () => {
    const currentIndex = languages.findIndex(l => l.code === lang);
    const nextIndex = (currentIndex + 1) % languages.length;
    setLang(languages[nextIndex].code as any);
  };

  // Helper function to get translated team member description
  const getTeamMemberDescription = (memberName: string, fallbackDescription: string) => {
    const nameToKeyMap: { [key: string]: string } = {
      "Ali Ardıç": "ali_description",
      "Mehmet Derin": "mehmet_description", 
      "İsmail Ardıç": "ismail_description",
      "Özge Koç": "ozge_description",
      "Ömer Yağıcı": "omer_description",
      "Hasan Kılıçsal": "hasan_description"
    };
    
    const key = nameToKeyMap[memberName];
    return key ? t.team[key] : fallbackDescription; // fallback to hardcoded if key not found
  };

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.services, href: '#services' },
    { name: t.nav.transformations, href: '#transformations' },
    { name: t.nav.team, href: '#team' },
    { name: t.nav.booking, href: '#booking' },
    { name: t.nav.contact, href: '#contact' }
  ];

  return (
    <div 
      className={`min-h-screen bg-charcoal text-off-white selection:bg-gold selection:text-charcoal ${lang === 'ar' ? 'font-sans' : ''}`}
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-charcoal/85 backdrop-blur-xl border-b border-white/[0.06]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 h-[4.5rem] md:h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/logo/ekol-logo.jpg" 
              alt="Ekol Protez Logo" 
              className="h-12 w-auto object-contain brightness-110"
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <div className="hidden flex items-center gap-2">
              <span className="text-2xl font-serif font-bold gold-text-gradient tracking-tighter">EKOL</span>
              <div className="h-4 w-px bg-white/20 mx-2" />
              <span className="text-xs uppercase tracking-[0.3em] text-off-white/60">Protez</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex flex-1 flex-wrap items-center justify-end gap-x-5 lg:gap-x-7 gap-y-2 text-[10px] lg:text-[11px] uppercase tracking-[0.18em] font-medium text-off-white/85">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="hover:text-gold transition-colors">{link.name}</a>
            ))}
            <a
              href="/login"
              className="px-4 py-2 rounded-full border border-gold/30 bg-gold/10 text-gold hover:bg-gold/20 transition-all text-[10px] font-bold uppercase tracking-widest"
            >
              Admin Login
            </a>
            <button 
              onClick={cycleLang}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 hover:border-gold/50 transition-all text-[10px] font-bold uppercase tracking-widest"
            >
              <Globe size={14} className="text-gold" />
              {lang.toUpperCase()}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center gap-4">
            <button onClick={cycleLang} className="p-2 text-gold">
              <Globe size={20} />
            </button>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gold">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-30 bg-charcoal pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8 text-xl font-serif text-center">
              {navLinks.map(link => (
                <a key={link.name} href={link.href} onClick={() => setIsMenuOpen(false)} className="text-gold">{link.name}</a>
              ))}
              <a href="/login" className="text-gold uppercase tracking-[0.2em] font-bold" onClick={() => setIsMenuOpen(false)}>
                Admin Login
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[100dvh] flex items-center justify-start overflow-hidden pt-[4.5rem] md:pt-20">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: "url('/assets/hero-banner.jpeg')" }}
        />
        <div className="absolute inset-0 bg-charcoal/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/35 to-transparent" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} className="w-full lg:w-1/2 max-w-xl text-left lg:pl-8 xl:pl-12">
            <p className="text-gold text-[11px] font-semibold uppercase tracking-[0.35em] mb-6">Ekol Protez · Afyonkarahisar</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-[1.02] tracking-tight text-off-white">
              {t.hero.title}
            </h1>
            <p className="text-off-white/75 text-base sm:text-lg md:text-xl mb-10 leading-relaxed">{t.hero.subtitle}</p>
            <div className="flex flex-col sm:flex-row items-start justify-start gap-4 sm:gap-5">
              <a
                href="#booking"
                className="group inline-flex items-center justify-center gap-2 px-10 py-4 rounded-full bg-gold text-charcoal text-sm font-semibold uppercase tracking-[0.15em] shadow-2xl shadow-black/20 transition-transform duration-300 hover:-translate-y-0.5"
              >
                {t.hero.cta}
                <ChevronRight size={18} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#transformations"
                className="text-off-white/70 hover:text-gold text-sm font-semibold uppercase tracking-[0.12em] border-b border-white/20 hover:border-gold/60 pb-0.5 transition-colors"
              >
                {t.nav.transformations}
              </a>
            </div>
          </motion.div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row items-start sm:items-center">
            <button
              type="button"
              onClick={async () => {
                setTestingConnection(true);
                setTestStatus('');
                setTestMessage('');
                const result = await testCloudbaseConnection();
                setTestStatus(result.ok ? 'success' : 'error');
                setTestMessage(result.message);
                setTestingConnection(false);
              }}
              disabled={testingConnection}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-off-white transition hover:bg-white/10 disabled:opacity-50"
            >
              {testingConnection ? 'Testing...' : 'Test Connection'}
            </button>
            {testMessage && (
              <div className={`rounded-3xl px-5 py-4 text-sm ${testStatus === 'success' ? 'border border-green-500/20 bg-green-500/10 text-green-200' : 'border border-red-500/20 bg-red-500/10 text-red-200'}`}>
                {testMessage}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="scroll-mt-24 py-20 md:py-28 relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Award Badge - Prominent */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-12 -left-12 bg-gradient-to-br from-gold to-gold/80 p-8 rounded-3xl shadow-2xl z-20 hidden md:block border-2 border-gold/50"
              >
                <div className="text-xs font-bold text-charcoal uppercase tracking-widest mb-2">🏆 {t.about.awardWinner}</div>
                <div className="text-lg font-serif font-bold text-charcoal">{t.about.specialist}</div>
              </motion.div>

              {/* Main Image - Professional Award Photo */}
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-gold/30 to-gold/10 rounded-[3rem] z-10 group-hover:from-gold/50 group-hover:to-gold/20 transition-all duration-500" />
                <div className="aspect-[3/4] rounded-[3rem] overflow-hidden border-4 border-gold shadow-2xl shadow-gold/40 relative z-0">
                  <img 
                    src="/assets/team/team-best.jpg" 
                    alt={`Ali Ardıç - ${t.about.awardWinner} ${t.about.specialist}`} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop';
                    }}
                  />
                </div>
                
                {/* Golden Shine Effect */}
                <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-yellow-200/0 via-yellow-200/0 to-yellow-200/30 z-20 pointer-events-none" />
              </div>

              {/* Experience Badge - Enhanced */}
              <motion.div 
                whileHover={{ scale: 1.1 }}
                className="absolute -bottom-16 -right-12 bg-gradient-to-br from-gold via-yellow-400 to-gold p-10 rounded-[2.5rem] hidden md:block shadow-2xl border-4 border-gold/80 z-20"
              >
                <div className="text-charcoal font-serif font-bold text-6xl mb-2">20+</div>
                <div className="text-charcoal text-xs font-bold uppercase tracking-wider">{t.about.experience}</div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Premium Badge */}
              <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-gold/20 to-gold/10 border border-gold/50 rounded-full">
                <span className="text-2xl">🏆</span>
                <div>
                  <div className="text-xs font-bold text-gold uppercase tracking-widest">{t.about.awardWinner}</div>
                  <div className="text-[10px] text-off-white/60">{t.about.specialist}</div>
                </div>
              </div>

              {/* Title with Icon */}
              <div className="flex items-center gap-3 mb-2">
                <Award size={32} className="text-gold" />
                <h2 className="text-5xl md:text-6xl font-serif font-bold leading-tight">{t.about.title}</h2>
              </div>

              {/* Subtitle */}
              <p className="text-off-white/40 text-sm uppercase tracking-widest font-bold mb-6">Ali Ardıç - {t.about.awardWinner} {t.about.specialist}</p>

              {/* Main Description */}
              <p className="text-off-white/60 text-lg leading-relaxed mb-12 border-l-4 border-gold pl-6 italic">
                "{t.about.description}"
              </p>
              
              {/* Feature Cards with Premium Styling */}
              <div className="grid grid-cols-2 gap-6 mb-12">
                <motion.div
                  whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(255,215,0,0.3)" }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-gold/15 to-gold/5 border-2 border-gold/40 hover:border-gold/70 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center text-gold mb-4 group-hover:scale-110 transition-transform">
                    <Award size={24} />
                  </div>
                  <h4 className="font-bold text-gold mb-2 text-lg">{t.about.internationalAward}</h4>
                  <p className="text-xs text-off-white/50">{t.about.awardWinner}</p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(255,215,0,0.3)" }}
                  className="p-6 rounded-2xl bg-gradient-to-br from-gold/15 to-gold/5 border-2 border-gold/40 hover:border-gold/70 transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center text-gold mb-4 group-hover:scale-110 transition-transform">
                    <Star size={24} />
                  </div>
                  <h4 className="font-bold text-gold mb-2 text-lg">{t.about.clientsCount}</h4>
                  <p className="text-xs text-off-white/50">{t.about.trustedExcellence}</p>
                </motion.div>
              </div>

              {/* CTA Button - Premium */}
              <motion.a 
                href="#booking"
                whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(255,215,0,0.4)" }}
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-gold to-yellow-400 text-charcoal rounded-full font-bold uppercase tracking-widest text-sm shadow-lg hover:shadow-2xl transition-all group border-2 border-gold/80"
              >
                <span>{t.about.learnMore}</span>
                <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform" />
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="scroll-mt-24 py-20 md:py-28 bg-white/[0.02] border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t.services.subtitle} title={t.services.title} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {t.services.list.map((service, idx) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06, duration: 0.4 }}
                className="p-7 md:p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-gold/25 transition-colors duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:bg-gold/15 transition-colors">
                  {idx === 0 && <Scissors size={22} />}
                  {idx === 1 && <Award size={22} />}
                  {idx === 2 && <Star size={22} />}
                  {idx === 3 && <Scissors size={22} />}
                </div>
                <h3 className="text-lg font-serif font-semibold mb-2 text-off-white">{service.title}</h3>
                <p className="text-off-white/45 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TransformationSection lang={lang} copy={t.gallery} />

      {/* Testimonials Cover Section */}
      <section className="relative overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-charcoal/95" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(248,217,107,0.12),_transparent_18%),radial-gradient(circle_at_bottom_right,_rgba(255,255,255,0.06),_transparent_18%)]" />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-gold text-[11px] font-semibold uppercase tracking-[0.35em] mb-4">{t.testimonials.eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-off-white tracking-tight leading-tight">{t.testimonials.title}</h2>
            <p className="mt-5 text-off-white/60 text-base md:text-lg leading-relaxed">Gerçek müşterilerimizin dönüşümleri ve güven dolu yorumları, Ekol Protez farkını anlatıyor.</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {t.testimonials.list.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08, duration: 0.45 }}
                className="relative overflow-hidden rounded-[2rem] border border-white/[0.08] bg-white/5 p-8 shadow-[0_30px_80px_-35px_rgba(0,0,0,0.8)] backdrop-blur-xl"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold via-gold/80 to-gold/0 opacity-80" />
                <div className="flex gap-2 text-gold mb-6">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-off-white/80 text-base leading-relaxed mb-8">“{item.comment}”</p>
                <div className="text-off-white font-semibold text-lg">{item.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="scroll-mt-24 py-20 md:py-28 bg-white/[0.01] border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t.team.subtitle} title={t.team.title} />

          {/* Owner */}
          <div className="mb-24 md:mb-28">
            <h3 className="text-sm font-serif font-semibold text-gold/50 uppercase tracking-[0.28em] mb-10 text-center border-b border-white/[0.06] pb-4">
              {t.team.owner}
            </h3>
            <div className="max-w-4xl mx-auto">
              {TEAM.filter(m => m.category === 'owner').map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="flex flex-col md:flex-row gap-12 items-center"
                >
                  <div className="w-full md:w-1/2 aspect-[3/4] rounded-[3rem] overflow-hidden border border-gold/20 relative group">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
                  </div>
                  <div className="w-full md:w-1/2 text-center md:text-left">
                    <h4 className="text-4xl font-serif font-bold text-gold mb-4">{member.name}</h4>
                    <p className="text-xs uppercase tracking-[0.3em] text-off-white/60 font-bold mb-6">{member.role}</p>
                    <p className="text-off-white/60 leading-relaxed text-lg italic">"{getTeamMemberDescription(member.name, member.description)}"</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Management */}
          <div className="mb-24 md:mb-28">
            <h3 className="text-sm font-serif font-semibold text-gold/50 uppercase tracking-[0.28em] mb-10 text-center border-b border-white/[0.06] pb-4">
              {t.team.management}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {TEAM.filter(m => m.category === 'management').map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group text-center"
                >
                  <div className="aspect-[3/4] rounded-[2rem] overflow-hidden border border-white/10 mb-6 relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
                  </div>
                  <h4 className="text-xl font-serif font-bold text-gold mb-2">{member.name}</h4>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-off-white/60 font-bold mb-4">{member.role}</p>
                  <p className="text-off-white/30 text-xs leading-relaxed">{getTeamMemberDescription(member.name, member.description)}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Hair Artists */}
          <div>
            <h3 className="text-sm font-serif font-semibold text-gold/50 uppercase tracking-[0.28em] mb-10 text-center border-b border-white/[0.06] pb-4">
              {t.team.artists}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              {TEAM.filter(m => m.category === 'artist').map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group text-center"
                >
                  <div className="aspect-[3/4] rounded-[2rem] overflow-hidden border border-white/10 mb-6 relative">
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400';
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-60" />
                  </div>
                  <h4 className="text-xl font-serif font-bold text-gold mb-2">{member.name}</h4>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-off-white/60 font-bold mb-4">{member.role}</p>
                  <p className="text-off-white/30 text-xs leading-relaxed">{getTeamMemberDescription(member.name, member.description)}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="booking" className="scroll-mt-24 py-20 md:py-28 relative bg-white/[0.02] border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-start">
            <div>
              <p className="text-gold text-[11px] font-semibold uppercase tracking-[0.28em] mb-4">{t.booking.subtitle}</p>
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6 leading-tight">{t.booking.title}</h2>
              <p className="text-off-white/55 text-base md:text-lg leading-relaxed mb-10">
                {t.booking.description}
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                    <Clock size={20} />
                  </div>
                  <span className="text-off-white/80">{t.booking.hours}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                    <MapPin size={20} />
                  </div>
                  <span className="text-off-white/80">{t.contact.address}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                    <Phone size={20} />
                  </div>
                  <a href={`tel:${t.contact.phone}`} className="text-off-white/80 hover:text-gold transition-colors">{t.contact.phone}</a>
                </div>
              </div>
            </div>
            <BookingSystem lang={lang} />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="scroll-mt-24 py-20 md:py-28 border-t border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={t.contact.eyebrow} title={t.contact.title} />

          <div className="grid md:grid-cols-3 gap-5 md:gap-6">
            <div className="p-8 md:p-10 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center hover:border-gold/15 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold mx-auto mb-6">
                <MapPin size={28} />
              </div>
              <h4 className="text-xl font-bold mb-4">{t.contact.location}</h4>
              <p className="text-off-white/40 text-sm leading-relaxed">{t.contact.address}</p>
            </div>
            <div className="p-8 md:p-10 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center hover:border-gold/15 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold mx-auto mb-6">
                <Phone size={28} />
              </div>
              <h4 className="text-xl font-bold mb-4">{t.contact.platforms.phone}</h4>
              <a href={`tel:${t.contact.phone}`} className="text-gold hover:underline font-semibold text-lg">{t.contact.phone}</a>
            </div>
            <div className="p-8 md:p-10 rounded-2xl bg-white/[0.03] border border-white/[0.06] text-center hover:border-gold/15 transition-colors">
              <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-gold mx-auto mb-6">
                <Mail size={28} />
              </div>
              <h4 className="text-xl font-bold mb-4">{t.contact.platforms.email}</h4>
              <a href={`mailto:${t.contact.email}`} className="text-gold hover:underline font-semibold">{t.contact.email}</a>
            </div>
          </div>

          {/* Social Links */}
          <div className="mt-20 text-center">
            <h3 className="text-2xl font-serif font-bold text-gold/40 uppercase tracking-[0.3em] mb-12">{t.contact.followUs}</h3>
            <div className="flex flex-wrap gap-6 justify-center">
              <a 
                href="https://www.instagram.com/ekolprotez" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-off-white/40 hover:text-gold hover:bg-gold/10 transition-all border border-white/5 group"
              >
                <Instagram size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.facebook.com/ekolprotez" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-off-white/40 hover:text-gold hover:bg-gold/10 transition-all border border-white/5 group"
              >
                <Facebook size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.tiktok.com/@ekolprotez" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-off-white/40 hover:text-gold hover:bg-gold/10 transition-all border border-white/5 group"
              >
                <Music size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://www.youtube.com/@ekolprotez" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-off-white/40 hover:text-gold hover:bg-gold/10 transition-all border border-white/5 group"
              >
                <Youtube size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="https://wa.me/905444527105" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-16 h-16 rounded-full bg-[#25D366]/20 flex items-center justify-center text-[#25D366] hover:bg-[#25D366]/30 transition-all border border-[#25D366]/50 group"
              >
                <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-20 flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="https://wa.me/905444527105" 
              className="px-12 py-6 bg-[#25D366] text-white rounded-full font-bold uppercase tracking-widest hover:scale-105 transition-all flex items-center justify-center gap-3"
            >
              <MessageCircle size={24} />
              {t.footer.whatsapp}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 md:py-20 border-t border-white/[0.06] bg-white/[0.005]">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 items-start">
            {/* Brand */}
            <div className="flex flex-col gap-6 items-center text-center md:items-start md:text-left">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center border border-gold/20">
                  <Scissors className="text-gold" size={20} />
                </div>
                <span className="text-xl font-serif font-bold tracking-tighter text-gold">EKOL PROTEZ</span>
              </div>
              <p className="text-off-white/30 text-xs leading-relaxed max-w-[200px]">
                {t.footer.brand}
              </p>
            </div>
            
            {/* Services */}
            <div className="flex flex-col gap-6 items-center text-center md:items-start md:text-left">
              <h4 className="text-[10px] uppercase tracking-widest text-gold font-bold">{t.footer.services}</h4>
              <div className="flex flex-col gap-4 text-[10px]">
                <a href="#services" className="text-off-white/40 hover:text-gold transition-colors">{t.services.list[0].title}</a>
                <a href="#services" className="text-off-white/40 hover:text-gold transition-colors">{t.services.list[1].title}</a>
                <a href="#services" className="text-off-white/40 hover:text-gold transition-colors">{t.services.list[2].title}</a>
                <a href="#services" className="text-off-white/40 hover:text-gold transition-colors">{t.services.list[3].title}</a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col gap-6 items-center text-center md:items-start md:text-left">
              <h4 className="text-[10px] uppercase tracking-widest text-gold font-bold">{t.footer.quickLinks}</h4>
              <div className="flex flex-col gap-4 text-[10px]">
                <a href="#about" className="text-off-white/40 hover:text-gold transition-colors">{t.nav.about}</a>
                <a href="#team" className="text-off-white/40 hover:text-gold transition-colors">{t.nav.team}</a>
                <a href="#transformations" className="text-off-white/40 hover:text-gold transition-colors">{t.nav.transformations}</a>
                <a href="#contact" className="text-off-white/40 hover:text-gold transition-colors">{t.nav.contact}</a>
              </div>
            </div>

            {/* Social */}
            <div className="flex flex-col gap-6 items-center text-center md:items-start md:text-left">
              <h4 className="text-[10px] uppercase tracking-widest text-gold font-bold">{t.footer.social}</h4>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <a href="https://instagram.com/ekolprotez" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-off-white/40 hover:text-gold text-[10px]">IG</a>
                <a href="https://facebook.com/ekolprotez" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-off-white/40 hover:text-gold text-[10px]">FB</a>
                <a href="https://tiktok.com/@ekolprotez" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-off-white/40 hover:text-gold text-[10px]">TK</a>
                <a href="https://youtube.com/@ekolprotez" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-off-white/40 hover:text-gold text-[10px]">YT</a>
              </div>
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-white/5 text-center text-off-white/30 text-[10px] uppercase tracking-widest">
            © 2026 Ekol Protez. {t.footer.rights}
          </div>
        </div>
      </footer>

      <CookieConsent lang={lang} />
    </div>
  );
}
