// Team Data
export const TEAM = [
  {
    name: "Ali Ardıç",
    role: "Kurucu & Usta Uzman",
    roleKey: "owner_role",
    description: "Türkiye'nin en çok konuşulan saç protezi uzmanı, uluslararası şampiyonlukları ve ödülleriyle tanınan.",
    descriptionKey: "owner_desc",
    image: "/assets/team/ali-ardic.jpg",
    category: "owner"
  },
  {
    name: "Ömer Yağıcı",
    role: "Saç Protezi Uzmanı",
    roleKey: "specialist_role",
    description: "Saç protezi ve tasarım konusunda uzman, müşteri memnuniyetinde lider.",
    descriptionKey: "specialist_desc",
    image: "/assets/team/omer-yagici.jpg",
    category: "artist"
  },
  {
    name: "Mehmet Derin",
    role: "Protez Saç Danışma Müdürü",
    roleKey: "consultant_role",
    description: "Müşteri danışmanlığı ve hizmet kalitesinden sorumlu, deneyimli profesyonel.",
    descriptionKey: "consultant_desc",
    image: "/assets/team/mehmet-derin.jpg",
    category: "management"
  },
  {
    name: "Hasan Kılıçsal",
    role: "Saç Sanatçısı",
    roleKey: "artist_role",
    description: "Orijinal ve yaratıcı saç tasarımında uzman, her stile uygun çözümler sunar.",
    descriptionKey: "artist_desc",
    image: "/assets/team/hasan-kilicsal.jpg",
    category: "artist"
  },
  {
    name: "İsmail Ardıç",
    role: "Protez Sistem Yöneticisi",
    roleKey: "manager_role",
    description: "Protez sistemlerin yönetimi ve kalite kontrolünden sorumlu.",
    descriptionKey: "manager_desc",
    image: "/assets/team/ismail-ardic.jpg",
    category: "management"
  },
  {
    name: "Özge Koç",
    role: "Protez Sistem Yöneticisi",
    roleKey: "manager_role",
    description: "Operasyonel yönetim ve müşteri hizmetlerinde deneyimli profesyonel.",
    descriptionKey: "manager_desc",
    image: "/assets/team/ozge-koc.jpg",
    category: "management"
  }
];

/** Before/after pairs — files live in `public/transformations/` */
/** JPEGs in `public/transformations/` — pairs: a/b, c/d, e/f (before / after) */
export const TRANSFORMATIONS = [
  { id: 1, before: "/transformations/transformation_a.jpeg", after: "/transformations/transformation_b.jpeg" },
  { id: 2, before: "/transformations/transformation_c.jpeg", after: "/transformations/transformation_d.jpeg" },
  { id: 3, before: "/transformations/transformation_e.jpeg", after: "/transformations/transformation_f.jpeg" }
] as const;

export const TRANSLATIONS = {
  tr: {
    nav: {
      home: "Ana Sayfa",
      about: "Biz Kimiz?",
      services: "Hizmetler",
      transformations: "Dönüşümler",
      team: "Ekibimiz",
      booking: "Randevu Al",
      contact: "İletişim"
    },
    hero: {
      title: "Profesyonel Saç & Protez Hizmetleri",
      subtitle: "Tarzınızı Yenileyin, Güveninizi Artırın",
      cta: "Randevu Al"
    },
    about: {
      title: "Biz Kimiz?",
      description: "Ekol Protez, Ali Ardıç liderliğinde Afyonkarahisar'da lüks saç protezi ve elit berberlik hizmetleri sunan öncü bir merkezdir. Türkiye'nin en çok konuşulan ve en çok izlenen saç protezi uzmanı Ali Ardıç, 60 dakikada özgüveninizi geri kazandırıyor. Uluslararası şampiyonlukları ve ödülleriyle saç protezi sanatını zirveye taşıyor.",
      experience: "Yılların Tecrübesi",
      specialist: "Usta Uzman",
      internationalAward: "Uluslararası",
      awardWinner: "Ödül Sahibi",
      clientsCount: "10bin+ Müşteri",
      trustedExcellence: "Güvenilir Mükemmellik",
      learnMore: "Daha Fazla Bilgi"
    },
    services: {
      title: "Hizmetlerimiz",
      subtitle: "Size Özel Çözümler",
      list: [
        {
          title: "Saç Kesimi",
          description: "Yüz hatlarınıza ve tarzınıza en uygun, hassas kesimler."
        },
        {
          title: "Sakal Tasarımı",
          description: "Modern ve klasik sakal şekillendirme, sıcak havlu bakımı."
        },
        {
          title: "Saç Protezi",
          description: "Doğal görünümlü, cerrahi olmayan elit saç sistemleri."
        },
        {
          title: "Kişisel Stil Danışmanlığı",
          description: "Görünümünüzü mükemmelleştirmek için profesyonel öneriler."
        }
      ]
    },
    booking: {
      title: "Randevu Sistemi",
      subtitle: "Hızlı ve Kolay Rezervasyon",
      description: "Profesyonel saç ve protez hizmetlerini deneyimlemek için randevunuzu alın. Uzman ekibimiz istediğiniz görünümü elde etmenize yardımcı olmaya hazır.",
      hours: "Pazartesi - Cumartesi: 09:00 - 22:00",
      fields: {
        name: "Adınız Soyadınız",
        phone: "Telefon Numaranız",
        service: "Hizmet Seçin",
        date: "Tarih Seçin",
        time: "Saat Seçin",
        barber: "Uzman Seçin"
      },
      submit: "Gönder",
      success: "Randevunuz Alındı!",
      successDesc: "Teşekkürler, randevunuz başarıyla kaydedildi. Sizinle en kısa sürede iletişime geçeceğiz."
    },
    bookingSystem: {
      title: "Randevu Sistemi",
      step: "Adım",
      session: "seans",
      steps: {
        barber: "Uzman Seçin",
        service: "Hizmet Seçin",
        dateTime: "Tarih ve Saat Seçin",
        contact: "İletişim Bilgileri"
      },
      labels: {
        date: "Tarih Seçin",
        time: "Saat Seçin",
        name: "Adınız Soyadınız",
        phone: "Telefon Numaranız",
        email: "E-posta Adresiniz"
      },
      cta: "Randevuyu Onayla",
      success: {
        title: "Randevu Onaylandı!",
        thankYou: "Teşekkürler",
        emailInfo: "Onay e-postası gönderildi. Randevunuzdan 24 saat önce otomatik hatırlatma alacaksınız.",
        bookAnother: "Başka Bir Randevu Al"
      },
      whatsapp: {
        message: "Merhaba, randevu almak istiyorum.",
        specialist: "Uzman",
        service: "Hizmet",
        date: "Tarih",
        time: "Saat",
        name: "İsim",
        phone: "Telefon"
      }
    },
    common: {
      back: "Geri",
      continue: "Devam Et"
    },
    chatbot: {
      title: "Ekol Asistan",
      online: "Çevrimiçi | Uzman",
      welcome: "Merhaba! Ben Ali Ardıç'ın dijital asistanıyım. 60 dakikada özgüveninizi geri kazandırmaya hazır mısınız? Size nasıl yardımcı olabilirim?",
      placeholder: "Saç sistemleri hakkında sorun...",
      whatsapp: "Doğrudan WhatsApp Danışmanlığı"
    },
      team: {
        title: "Ekibimiz",
        subtitle: "Profesyonel Uzmanlarımız",
        owner: "Kurucu & Usta Uzman",
        management: "Yönetim & Danışmanlık",
        artists: "Saç Sanatçıları",
        ali_description: "Ekol Protez'in kurucusu ve ödüllü saç protezi uzmanı. 20 yılı aşkın tecrübesiyle sektöre yön veriyor.",
        mehmet_description: "Saç protezi süreçleri ve müşteri danışmanlığı konusunda uzman, operasyonel süreçlerin yöneticisi.",
        ismail_description: "Protez sistemlerinin teknik yönetimi ve kalite kontrol süreçlerinden sorumlu uzman.",
        ozge_description: "Müşteri memnuniyeti ve protez sistemlerinin koordinasyonunu sağlayan deneyimli yönetici.",
        omer_description: "Modern kesim teknikleri ve saç protezi uygulamalarında uzmanlaşmış profesyonel stilist.",
        hasan_description: "Yenilikçi saç tasarımları ve artistik kesimlerle tarzınızı en üst seviyeye taşıyan sanatçı."
      },
    gallery: {
      title: "Dönüşüm Galerisi",
      subtitle: "Önce & Sonra",
      before: "Önce",
      after: "Sonra",
      dragHint: "Sürükleyerek karşılaştırın"
    },
    testimonials: {
      title: "Müşteri Yorumları",
      eyebrow: "Geri Bildirim",
      list: [
        {
          name: "Ahmet Yılmaz",
          comment: "Saç protezi konusunda tek adres. Ali Bey gerçekten işinin ehli.",
          rating: 5
        },
        {
          name: "Murat Kaya",
          comment: "60 dakikada bu kadar büyük bir değişim beklemiyordum. Harika!",
          rating: 5
        },
        {
          name: "Selim Demir",
          comment: "Hizmet kalitesi ve profesyonellik üst düzeyde. Kesinlikle tavsiye ederim.",
          rating: 5
        }
      ]
    },
    contact: {
      title: "İletişim",
      eyebrow: "İletişime Geçin",
      address: "Marulcu Mah. Afyonkarahisar, Türkiye",
      phone: "+90 544 452 71 05",
      email: "info@ekolprotez.com",
      whatsapp: "WhatsApp'tan Yazın",
      instagram: "Instagram'da Takip Et",
      facebook: "Facebook'ta Takip Et",
      tiktok: "TikTok'ta Takip Et",
      youtube: "YouTube'da Takip Et",
      location: "Konum",
      followUs: "Bizi Takip Edin",
      platforms: {
        instagram: "Instagram",
        facebook: "Facebook",
        whatsapp: "WhatsApp",
        tiktok: "TikTok",
        youtube: "YouTube",
        phone: "Telefon",
        email: "E-posta"
      }
    },
    footer: {
      rights: "Tüm Hakları Saklıdır.",
      brand: "Profesyonel saç ve protez hizmetleri mükemmelliği",
      services: "Hizmetler",
      quickLinks: "Hızlı Bağlantılar",
      social: "Sosyal Medya",
      whatsapp: "WhatsApp'tan Yazın"
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About Us",
      services: "Services",
      transformations: "Transformations",
      team: "Our Team",
      booking: "Book Now",
      contact: "Contact"
    },
    hero: {
      title: "Professional Hair & Prosthesis Services",
      subtitle: "Renew Your Style, Boost Your Confidence",
      cta: "Book Now"
    },
    about: {
      title: "Who Are We?",
      description: "Ekol Protez, led by Ali Ardıç, is a leading center in Afyonkarahisar offering luxury hair prosthesis and elite barbering services. As Turkey's most watched and talked-about specialist, Ali Ardıç restores your confidence in just 60 minutes. With international championships and awards, he brings the art of hair prosthesis to the top.",
      experience: "Years of Experience",
      specialist: "Master Specialist",
      internationalAward: "International",
      awardWinner: "Award Winner",
      clientsCount: "10k+ Clients",
      trustedExcellence: "Trusted Excellence",
      learnMore: "Learn More"
    },
    services: {
      title: "Our Services",
      subtitle: "Custom Solutions for You",
      list: [
        {
          title: "Haircut",
          description: "Precision cuts tailored to your facial features and style."
        },
        {
          title: "Beard Design",
          description: "Modern and classic beard shaping with hot towel care."
        },
        {
          title: "Hair Prosthesis",
          description: "Natural-looking, non-surgical elite hair systems."
        },
        {
          title: "Personal Style Consulting",
          description: "Professional suggestions to perfect your look."
        }
      ]
    },
    booking: {
      title: "Booking System",
      subtitle: "Fast and Easy Reservation",
      fields: {
        name: "Full Name",
        phone: "Phone Number",
        service: "Select Service",
        date: "Select Date",
        time: "Select Time",
        barber: "Select Specialist"
      },
      submit: "Submit",
      success: "Booking Confirmed!",
      successDesc: "Thank you, your booking has been successfully saved. We will contact you shortly."
    },
    bookingSystem: {
      title: "Booking System",
      step: "Step",
      session: "session",
      steps: {
        barber: "Select Specialist",
        service: "Select Service",
        dateTime: "Select Date & Time",
        contact: "Contact Details"
      },
      labels: {
        date: "Select Date",
        time: "Select Time",
        name: "Full Name",
        phone: "Phone Number",
        email: "Email Address"
      },
      cta: "Confirm Booking",
      success: {
        title: "Booking Confirmed!",
        thankYou: "Thank you",
        emailInfo: "A confirmation email has been sent. You will also receive an automated reminder 24 hours before your appointment.",
        bookAnother: "Book Another Session"
      },
      whatsapp: {
        message: "Hello, I would like to book an appointment.",
        specialist: "Specialist",
        service: "Service",
        date: "Date",
        time: "Time",
        name: "Name",
        phone: "Phone"
      }
    },
    common: {
      back: "Back",
      continue: "Continue"
    },
    chatbot: {
      title: "Ekol Assistant",
      online: "Online | Expert",
      welcome: "Hello! I am Ali Ardıç's digital assistant. Are you ready to regain your confidence in just 60 minutes? How can I help you today?",
      placeholder: "Ask about hair systems...",
      whatsapp: "Direct WhatsApp Consultation"
    },
    team: {
      title: "Our Team",
      subtitle: "Our Professional Experts",
      owner: "Founder & Master Specialist",
      management: "Management & Consultation",
      artists: "Hair Artists",
      ali_description: "Founder of Ekol Protez and award-winning hair prosthesis specialist. Leading the industry with 20+ years of experience.",
      mehmet_description: "Expert in hair prosthesis processes and customer consultation, manager of operational processes.",
      ismail_description: "Specialist responsible for technical management and quality control processes of prosthesis systems.",
      ozge_description: "Experienced manager providing customer satisfaction and coordination of prosthesis systems.",
      omer_description: "Professional stylist specialized in modern cutting techniques and hair prosthesis applications.",
      hasan_description: "Artist who takes your style to the highest level with innovative hair designs and artistic cuts."
    },
    gallery: {
      title: "Transformation Gallery",
      subtitle: "Before & After",
      before: "Before",
      after: "After",
      dragHint: "Drag to compare"
    },
    testimonials: {
      title: "Customer Reviews",
      eyebrow: "Feedback",
      list: [
        {
          name: "Ahmet Yılmaz",
          comment: "The only address for hair prosthesis. Mr. Ali is truly an expert.",
          rating: 5
        },
        {
          name: "Murat Kaya",
          comment: "I didn't expect such a big change in 60 minutes. Great!",
          rating: 5
        },
        {
          name: "Selim Demir",
          comment: "Service quality and professionalism are top-notch. Highly recommended.",
          rating: 5
        }
      ]
    },
    contact: {
      title: "Contact",
      eyebrow: "Get In Touch",
      address: "Marulcu Neighborhood, Afyonkarahisar, Turkey",
      phone: "+90 544 452 71 05",
      email: "info@ekolprotez.com",
      whatsapp: "Chat on WhatsApp",
      instagram: "Follow on Instagram",
      facebook: "Follow on Facebook",
      tiktok: "Follow on TikTok",
      youtube: "Follow on YouTube",
      platforms: {
        instagram: "Instagram",
        facebook: "Facebook",
        whatsapp: "WhatsApp",
        tiktok: "TikTok",
        youtube: "YouTube"
      }
    },
    footer: {
      rights: "All Rights Reserved.",
      quickLinks: "Quick Links",
      social: "Social Media"
    }
  },
  de: {
    nav: {
      home: "Startseite",
      about: "Über uns",
      services: "Dienstleistungen",
      transformations: "Transformationen",
      team: "Unser Team",
      booking: "Termin buchen",
      contact: "Kontakt"
    },
    hero: {
      title: "Professionelle Haar- & Prothesendienste",
      subtitle: "Erneuern Sie Ihren Stil, steigern Sie Ihr Vertrauen",
      cta: "Jetzt buchen"
    },
    about: {
      title: "Wer sind wir?",
      description: "Ekol Protez unter der Leitung von Ali Ardıç ist ein führendes Zentrum in Afyonkarahisar, das luxuriöse Haarprothesen und erstklassige Friseurdienstleistungen anbietet. Als meistgesehener Spezialist der Türkei stellt Ali Ardıç Ihr Vertrauen in nur 60 Minuten wieder her.",
      experience: "Jahre an Erfahrung",
      specialist: "Meisterspezialist",
      internationalAward: "International",
      awardWinner: "Preisträger",
      clientsCount: "10k+ Kunden",
      trustedExcellence: "Vertrauensvolle Exzellenz",
      learnMore: "Mehr erfahren"
    },
    services: {
      title: "Unsere Leistungen",
      subtitle: "Individuelle Lösungen für Sie",
      list: [
        {
          title: "Haarschnitt",
          description: "Präzisionsschnitte, die auf Ihren Stil zugeschnitten sind."
        },
        {
          title: "Bartdesign",
          description: "Modernes und klassisches Bartstyling mit heißer Handtuchpflege."
        },
        {
          title: "Haarprothese",
          description: "Natürlich aussehende, nicht-chirurgische Haarsysteme."
        },
        {
          title: "Stilberatung",
          description: "Professionelle Vorschläge zur Perfektionierung Ihres Looks."
        }
      ]
    },
    booking: {
      title: "Buchungssystem",
      subtitle: "Schnelle und einfache Reservierung",
      fields: {
        name: "Vollständiger Name",
        phone: "Telefonnummer",
        service: "Leistung wählen",
        date: "Datum wählen",
        time: "Uhrzeit wählen",
        barber: "Spezialist wählen"
      },
      submit: "Absenden",
      success: "Buchung bestätigt!",
      successDesc: "Vielen Dank, Ihre Buchung wurde erfolgreich gespeichert."
    },
    bookingSystem: {
      title: "Buchungssystem",
      step: "Schritt",
      session: "Sitzung",
      steps: {
        barber: "Spezialist wählen",
        service: "Leistung wählen",
        dateTime: "Datum & Uhrzeit wählen",
        contact: "Kontaktdaten"
      },
      labels: {
        date: "Datum wählen",
        time: "Uhrzeit wählen",
        name: "Vollständiger Name",
        phone: "Telefonnummer",
        email: "E-Mail-Adresse"
      },
      cta: "Buchung bestätigen",
      success: {
        title: "Buchung bestätigt!",
        thankYou: "Vielen Dank",
        emailInfo: "Eine Bestätigungs-E-Mail wurde gesendet.",
        bookAnother: "Weiteren Termin buchen"
      },
      whatsapp: {
        message: "Hallo, ich möchte einen Termin buchen.",
        specialist: "Spezialist",
        service: "Leistung",
        date: "Datum",
        time: "Uhrzeit",
        name: "Name",
        phone: "Telefon"
      }
    },
    common: {
      back: "Zurück",
      continue: "Weiter"
    },
    chatbot: {
      title: "Ekol Assistent",
      online: "Online | Experte",
      welcome: "Hallo! Ich bin der digitale Assistent von Ali Ardıç. Sind Sie bereit, Ihr Selbstvertrauen in nur 60 Minuten zurückzugewinnen?",
      placeholder: "Fragen Sie nach Haarsystemen...",
      whatsapp: "Direkte WhatsApp-Beratung"
    },
    team: {
      title: "Unser Team",
      subtitle: "Unsere professionellen Experten",
      owner: "Gründer & Meisterspezialist",
      management: "Management & Beratung",
      artists: "Haarkünstler",
      ali_description: "Gründer von Ekol Protez und preisgekrönter Spezialist für Haarprothesen. Branchenführend mit über 20 Jahren Erfahrung.",
      mehmet_description: "Experte für Haarprothesenprozesse und Kundenberatung, Leiter operativer Prozesse.",
      ismail_description: "Spezialist für technisches Management und Qualitätskontrolle von Prothesensystemen.",
      ozge_description: "Erfahrene Managerin für Kundenzufriedenheit und Koordination von Prothesensystemen.",
      omer_description: "Professioneller Stylist, spezialisiert auf moderne Schnitttechniken und Haarprothesenanwendungen.",
      hasan_description: "Künstler, der Ihren Stil mit innovativen Haardesigns und künstlerischen Schnitten auf das höchste Niveau hebt."
    },
    gallery: {
      title: "Transformationsgalerie",
      subtitle: "Vorher & Nachher",
      before: "Vorher",
      after: "Nachher",
      dragHint: "Zum Vergleichen ziehen"
    },
    testimonials: {
      title: "Kundenbewertungen",
      eyebrow: "Feedback",
      list: [
        {
          name: "Ahmet Yılmaz",
          comment: "Die einzige Adresse für Haarprothesen. Herr Ali ist wirklich ein Experte.",
          rating: 5
        }
      ]
    },
    contact: {
      title: "Kontakt",
      eyebrow: "Kontakt aufnehmen",
      address: "Marulcu Viertel, Afyonkarahisar, Türkei",
      phone: "+90 544 452 71 05",
      email: "info@ekolprotez.com",
      whatsapp: "Auf WhatsApp chatten",
      instagram: "Auf Instagram folgen",
      facebook: "Auf Facebook folgen",
      tiktok: "Auf TikTok folgen",
      youtube: "Auf YouTube folgen",
      platforms: {
        instagram: "Instagram",
        facebook: "Facebook",
        whatsapp: "WhatsApp",
        tiktok: "TikTok",
        youtube: "YouTube"
      }
    },
    footer: {
      rights: "Alle Rechte vorbehalten.",
      quickLinks: "Schnelllinks",
      social: "Soziale Medien"
    }
  },
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      transformations: "Transformations",
      team: "Notre équipe",
      booking: "Réserver",
      contact: "Contact"
    },
    hero: {
      title: "Services professionnels de coiffure et prothèses",
      subtitle: "Renouvelez votre style, boostez votre confiance",
      cta: "Réserver maintenant"
    },
    about: {
      title: "Qui sommes-nous ?",
      description: "Ekol Protez, dirigé par Ali Ardıç, est un centre de premier plan à Afyonkarahisar offrant des prothèses capillaires de luxe et des services de coiffure d'élite. Ali Ardıç restaure votre confiance en seulement 60 minutes.",
      experience: "Années d'expérience",
      specialist: "Maître spécialiste",
      internationalAward: "International",
      awardWinner: "Lauréat de prix",
      clientsCount: "10k+ Clients",
      trustedExcellence: "Excellence de confiance",
      learnMore: "En savoir plus"
    },
    services: {
      title: "Nos services",
      subtitle: "Solutions personnalisées pour vous",
      list: [
        {
          title: "Coupe de cheveux",
          description: "Coupes de précision adaptées à votre style."
        },
        {
          title: "Design de barbe",
          description: "Stylisme de barbe moderne et classique avec soin à la serviette chaude."
        },
        {
          title: "Prothèse capillaire",
          description: "Systèmes capillaires d'élite non chirurgicaux d'aspect naturel."
        },
        {
          title: "Conseil en style",
          description: "Suggestions professionnelles pour parfaire votre look."
        }
      ]
    },
    booking: {
      title: "Système de réservation",
      subtitle: "Réservation rapide et facile",
      fields: {
        name: "Nom complet",
        phone: "Numéro de téléphone",
        service: "Choisir le service",
        date: "Choisir la date",
        time: "Choisir l'heure",
        barber: "Choisir le spécialiste"
      },
      submit: "Envoyer",
      success: "Réservation confirmée !",
      successDesc: "Merci, votre réservation a été enregistrée avec succès."
    },
    bookingSystem: {
      title: "Système de réservation",
      step: "Étape",
      session: "session",
      steps: {
        barber: "Choisir le spécialiste",
        service: "Choisir le service",
        dateTime: "Choisir date et heure",
        contact: "Coordonnées"
      },
      labels: {
        date: "Choisir la date",
        time: "Choisir l'heure",
        name: "Nom complet",
        phone: "Numéro de téléphone",
        email: "Adresse e-mail"
      },
      cta: "Confirmer la réservation",
      success: {
        title: "Réservation confirmée !",
        thankYou: "Merci",
        emailInfo: "Un e-mail de confirmation a été envoyé.",
        bookAnother: "Réserver une autre session"
      },
      whatsapp: {
        message: "Bonjour, je souhaite prendre rendez-vous.",
        specialist: "Spécialiste",
        service: "Service",
        date: "Date",
        time: "Heure",
        name: "Nom",
        phone: "Téléphone"
      }
    },
    common: {
      back: "Retour",
      continue: "Continuer"
    },
    chatbot: {
      title: "Assistant Ekol",
      online: "En ligne | Expert",
      welcome: "Bonjour ! Je suis l'assistant numérique d'Ali Ardıç. Êtes-vous prêt à retrouver votre confiance en seulement 60 minutes ?",
      placeholder: "Posez vos questions sur les systèmes capillaires...",
      whatsapp: "Consultation directe via WhatsApp"
    },
    team: {
      title: "Notre équipe",
      subtitle: "Nos experts professionnels",
      owner: "Fondateur & Maître spécialiste",
      management: "Gestion & Consultation",
      artists: "Artistes capillaires",
      ali_description: "Fondateur d'Ekol Protez et spécialiste primé des prothèses capillaires. Leader de l'industrie avec plus de 20 ans d'expérience.",
      mehmet_description: "Expert en processus de prothèses capillaires et conseil client, responsable des processus opérationnels.",
      ismail_description: "Spécialiste responsable de la gestion technique et des processus de contrôle qualité des systèmes de prothèses.",
      ozge_description: "Responsable expérimentée assurant la satisfaction client et la coordination des systèmes de prothèses.",
      omer_description: "Styliste professionnel spécialisé dans les techniques de coupe modernes et les applications de prothèses capillaires.",
      hasan_description: "Artiste qui porte votre style au plus haut niveau avec des designs capillaires innovants et des coupes artistiques."
    },
    gallery: {
      title: "Galerie de transformation",
      subtitle: "Avant & Après",
      before: "Avant",
      after: "Après",
      dragHint: "Glisser pour comparer"
    },
    testimonials: {
      title: "Avis clients",
      eyebrow: "Avis",
      list: [
        {
          name: "Ahmet Yılmaz",
          comment: "La seule adresse pour les prothèses capillaires. M. Ali est vraiment un expert.",
          rating: 5
        }
      ]
    },
    contact: {
      title: "Contact",
      eyebrow: "Contactez-nous",
      address: "Quartier Marulcu, Afyonkarahisar, Turquie",
      phone: "+90 544 452 71 05",
      email: "info@ekolprotez.com",
      whatsapp: "Discuter sur WhatsApp",
      instagram: "Suivre sur Instagram",
      facebook: "Suivre sur Facebook",
      tiktok: "Suivre sur TikTok",
      youtube: "Suivre sur YouTube",
      platforms: {
        instagram: "Instagram",
        facebook: "Facebook",
        whatsapp: "WhatsApp",
        tiktok: "TikTok",
        youtube: "YouTube"
      }
    },
    footer: {
      rights: "Tous droits réservés.",
      quickLinks: "Liens rapides",
      social: "Médias sociaux"
    }
  },
  ar: {
    nav: {
      home: "الصفحة الرئيسية",
      about: "من نحن",
      services: "الخدمات",
      transformations: "التحولات",
      team: "فريقنا",
      booking: "احجز الآن",
      contact: "اتصل بنا"
    },
    hero: {
      title: "خدمات الشعر والتعويضات المهنية",
      subtitle: "جدد أسلوبك، وعزز ثقتك بنفسك",
      cta: "احجز الآن"
    },
    about: {
      title: "من نحن؟",
      description: "إيكول بروتيز، بقيادة علي أرديتش، هو مركز رائد في أفيون قره حصار يقدم تعويضات شعر فاخرة وخدمات حلاقة متميزة. يستعيد علي أرديتش ثقتك في 60 دقيقة فقط.",
      experience: "سنوات من الخبرة",
      specialist: "خبير رئيسي",
      internationalAward: "دولي",
      awardWinner: "حائز على جائزة",
      clientsCount: "10 ألف+ عميل",
      trustedExcellence: "تميز موثوق",
      learnMore: "اعرف المزيد"
    },
    services: {
      title: "خدماتنا",
      subtitle: "حلول مخصصة لك",
      list: [
        {
          title: "قص الشعر",
          description: "قصات دقيقة مصممة لتناسب ملامح وجهك وأسلوبك."
        },
        {
          title: "تصميم اللحية",
          description: "تشكيل اللحية الحديث والكلاسيكي مع العناية بالمنشفة الساخنة."
        },
        {
          title: "تعويضات الشعر",
          description: "أنظمة شعر نخبوية غير جراحية ذات مظهر طبيعي."
        },
        {
          title: "استشارات الأسلوب الشخصي",
          description: "اقتراحات مهنية لإتقان مظهرك."
        }
      ]
    },
    booking: {
      title: "نظام الحجز",
      subtitle: "حجز سريع وسهل",
      fields: {
        name: "الاسم الكامل",
        phone: "رقم الهاتف",
        service: "اختر الخدمة",
        date: "اختر التاريخ",
        time: "اختر الوقت",
        barber: "اختر الخبير"
      },
      submit: "إرسال",
      success: "تم تأكيد الحجز!",
      successDesc: "شكراً لك، تم حفظ حجزك بنجاح."
    },
    bookingSystem: {
      title: "نظام الحجز",
      step: "خطوة",
      session: "جلسة",
      steps: {
        barber: "اختر الخبير",
        service: "اختر الخدمة",
        dateTime: "اختر التاريخ والوقت",
        contact: "تفاصيل الاتصال"
      },
      labels: {
        date: "اختر التاريخ",
        time: "اختر الوقت",
        name: "الاسم الكامل",
        phone: "رقم الهاتف",
        email: "البريد الإلكتروني"
      },
      cta: "تأكيد الحجز",
      success: {
        title: "تم تأكيد الحجز!",
        thankYou: "شكراً لك",
        emailInfo: "تم إرسال بريد إلكتروني للتأكيد.",
        bookAnother: "حجز جلسة أخرى"
      },
      whatsapp: {
        message: "مرحباً، أود حجز موعد.",
        specialist: "الخبير",
        service: "الخدمة",
        date: "التاريخ",
        time: "الوقت",
        name: "الاسم",
        phone: "الهاتف"
      }
    },
    common: {
      back: "رجوع",
      continue: "استمرار"
    },
    chatbot: {
      title: "مساعد إيكول",
      online: "متصل | خبير",
      welcome: "مرحباً! أنا المساعد الرقمي لعلي أرديتش. هل أنت مستعد لاستعادة ثقتك في 60 دقيقة فقط؟",
      placeholder: "اسأل عن أنظمة الشعر...",
      whatsapp: "استشارة مباشرة عبر واتساب"
    },
    team: {
      title: "فريقنا",
      subtitle: "خبراؤنا المحترفون",
      owner: "المؤسس والخبير الرئيسي",
      management: "الإدارة والاستشارات",
      artists: "فناني الشعر",
      ali_description: "مؤسس إيكول بروتيز وخبير تعويضات شعر حائز على جوائز. يقود الصناعة بخبرة تزيد عن 20 عاماً.",
      mehmet_description: "خبير في عمليات تعويضات الشعر واستشارات العملاء، مدير العمليات التشغيلية.",
      ismail_description: "خبير مسؤول عن الإدارة الفنية وعمليات مراقبة الجودة لأنظمة التعويضات.",
      ozge_description: "مديرة من ذوي الخبرة توفر رضا العملاء وتنسيق أنظمة التعويضات.",
      omer_description: "مصفف شعر محترف متخصص في تقنيات القص الحديثة وتطبيقات تعويضات الشعر.",
      hasan_description: "فنان يرتقي بأسلوبك إلى أعلى مستوى بتصاميم شعر مبتكرة وقصات فنية."
    },
    gallery: {
      title: "معرض التحول",
      subtitle: "قبل وبعد",
      before: "قبل",
      after: "بعد",
      dragHint: "اسحب للمقارنة"
    },
    testimonials: {
      title: "آراء العملاء",
      eyebrow: "التقييمات",
      list: [
        {
          name: "أحمد يلماز",
          comment: "العنوان الوحيد لتعويضات الشعر. السيد علي خبير حقاً.",
          rating: 5
        }
      ]
    },
    contact: {
      title: "اتصل بنا",
      eyebrow: "تواصل معنا",
      address: "حي مارولجو، أفيون قره حصار، تركيا",
      phone: "+90 544 452 71 05",
      email: "info@ekolprotez.com",
      whatsapp: "تحدث عبر واتساب",
      instagram: "تابعنا على إنستغرام",
      facebook: "تابعنا على فيسبوك",
      tiktok: "تابعنا على تيك توك",
      youtube: "تابعنا على يوتيوب",
      platforms: {
        instagram: "إنستغرام",
        facebook: "فيسبوك",
        whatsapp: "واتساب",
        tiktok: "تيك توك",
        youtube: "يوتيوب"
      }
    },
    footer: {
      rights: "جميع الحقوق محفوظة.",
      quickLinks: "روابط سريعة",
      social: "وسائل التواصل الاجتماعي"
    }
  }
};



export const EKOL_KNOWLEDGE_BASE = {
  specialist: {
    name: "Ali Ardıç",
    born: 1984,
    birthplace: "Afyonkarahisar, Cavusbas",
    location: "Marulcu, Afyonkarahisar, Turkey",
    experience: "Master Specialist with 20+ years professional experience. Started at an early age.",
    awards: [
      "2022 Golden Angel Awards: Turkey's Best Hair Prosthesis Specialist",
      "2018 Turkey Local Hair Models: 3rd Place",
      "Turkey Coloring and Cutting: 3rd Place",
      "Arab United Emirates Champion"
    ],
    travels: ["Turkey", "Germany", "Netherlands", "Belgium", "Saudi Arabia", "Jordan"]
  },
  products: {
    main: "Elite Hair Prosthesis",
    speed: "Confidence in 60 minutes",
    services: ["Haircut", "Beard Design", "Hair Prosthesis", "Personal Style Consulting", "Coloring", "Elite Styling"]
  },
  contact: {
    phone: "+90 544 452 71 05",
    whatsapp: "https://wa.me/905444527105",
    instagram: "https://www.instagram.com/ekolprotez?igsh=MTZseDh0ZzVoaW8wYw==",
    facebook: "https://www.facebook.com/share/1L13qPrXyC/?mibextid=wwXIfr",
    tiktok: "https://www.tiktok.com/@ekolprotez?_r=1&_t=ZS-959ITlEsA5J",
    youtube: "https://youtube.com/@ekolprotez?si=Sh50yEuh_OfWJIzp"
  }
};
