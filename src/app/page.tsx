"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Globe, Heart, Share, Copy, ChevronDown, Lock, Shield, Zap, Clock } from 'lucide-react';
import Image from 'next/image'; // استيراد مكون الصورة المحسن
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import VisitorTracker from '@/components/VisitorTracker';
import Contact from '@/components/Contact';
import ScrollToTop from '@/components/ScrollToTop';

const translations = {
  en: {
    dir: 'ltr',
    subtitle: "Your ultimate gateway to elite cybersecurity, next-gen AI, and the hidden web.",
    offerTitle: "Unlock Your Cyber Arsenal",
    openChat: "Open Bot",
    mainTitle: "SOFAINE ROBOT",
    copyBtn: 'Copy @sofainerobot',
    copiedBtn: 'Copied! ✅',
    shareBtn: 'Share Website',
    supportBtn: 'Join Support Channel',
    supportProjectBtn: 'Support the Project',
    contactTitle: 'CONTACT ME',
    contactSubtitle: "Have a question or a collaboration idea? Drop me a message",
    contactName: 'Full Name',
    contactEmail: 'Email Address',
    contactMessage: 'Message',
    contactNamePlaceholder: 'e.g. John Doe',
    contactEmailPlaceholder: 'e.g. you@example.com',
    contactMessagePlaceholder: "Tell me what's on your mind...",
    contactSend: 'Send Message',
    copyLinkAlert: 'Link copied to clipboard: https://sofainerobot.vercel.app',
    copyLinkPrompt: 'Copy this link: https://sofainerobot.vercel.app',
    /* Chat Simulator */
    chatUser: 'Find vulnerabilities in this code',
    chatTyping: 'Sofaine Robot is typing...',
    chatBot: 'Scanning... 3 Zero-Days found',
    chatFooter: 'Encrypted end-to-end • Demo simulation',
    /* Terminal Block */
    terminalInstall: 'npm install sofaine-robot',
    terminalInitializing: 'Initializing secure connection...',
    terminalStatus: 'Status: ONLINE.',
    faqTitle: 'Frequently Asked Questions',
    faqHaveMore: 'Have more questions? Reach out via Telegram.',
    faqs: [
      {
        question: "Is the bot free?",
        answer:
          "Yes. SOFAINE ROBOT is free to use for basic features. Advanced tools, exclusive exploits, and premium AI models require a paid tier.",
      },
      {
        question: "How do I use the bot?",
        answer:
          "Open the bot via Telegram using the \"Open Bot\" button on the landing page, then follow the on-screen commands to start exploring.",
      },
      {
        question: "Is my data secure?",
        answer:
          "Absolutely. All communications are end-to-end encrypted and we never store or log your personal data on our servers.",
      },
      {
        question: "Which platforms are supported?",
        answer:
          "The bot works on Telegram (mobile and desktop), the web, and any device that can run a Telegram client.",
      },
      {
        question: "How do I report a bug or get support?",
        answer:
          "Reach out to us directly via our Telegram support channel linked on the landing page. We respond as fast as possible.",
      },
    ],
    features: [
      { title: "Exclusive Zero-Day & Git Exploits", desc: "Stay ahead with real-time, exclusive access to the latest vulnerabilities and advanced Git exploits." },
      { title: "Next-Gen AI Arsenal", desc: "Supercharge your workflow with state-of-the-art AI models engineered for elite performance." },
      { title: "Deep Web & Hidden Apps", desc: "Navigate the unseen. Discover restricted apps, hidden websites, and exclusive resources beyond the surface web." }
    ]
  },
  fr: {
    dir: 'ltr',
    subtitle: "Votre passerelle ultime vers la cybersécurité d'élite, l'IA de nouvelle génération et le web caché.",
    offerTitle: "Débloquez votre Arsenal Cyber",
    openChat: "Ouvrir le Bot",
    mainTitle: "SOFAINE ROBOT",
    copyBtn: 'Copier @sofainerobot',
    copiedBtn: 'Copié ! ✅',
    shareBtn: 'Partager le site web',
    supportBtn: 'Rejoindre le canal de support',
    supportProjectBtn: 'Soutenir le projet',
    contactTitle: 'CONTACTEZ-MOI',
    contactSubtitle: 'Vous avez une question ou une idée de collaboration ? Envoyez-moi un message',
    contactName: 'Nom complet',
    contactEmail: 'Adresse e-mail',
    contactMessage: 'Message',
    contactNamePlaceholder: 'ex. Jean Dupont',
    contactEmailPlaceholder: 'ex. vous@example.com',
    contactMessagePlaceholder: "Dites-moi ce que vous avez en tête...",
    contactSend: 'Envoyer le message',
    copyLinkAlert: 'Lien copié dans le presse-papiers : https://sofainerobot.vercel.app',
    copyLinkPrompt: 'Copiez ce lien : https://sofainerobot.vercel.app',
    /* Chat Simulator */
    chatUser: 'Trouver des vulnérabilités dans ce code',
    chatTyping: 'Sofaine Robot écrit...',
    chatBot: 'Analyse... 3 Zero-Days trouvés',
    chatFooter: 'Chiffrement de bout en bout • Démonstration',
    /* Terminal Block */
    terminalInstall: 'npm install sofaine-robot',
    terminalInitializing: 'Initialisation de la connexion sécurisée...',
    terminalStatus: 'Statut : EN LIGNE.',
    faqTitle: 'Foire aux questions',
    faqHaveMore: 'Vous avez d\'autres questions ? Contactez-nous sur Telegram.',
    faqs: [
      {
        question: "Le bot est-il gratuit ?",
        answer:
          "Oui. SOFAINE ROBOT est gratuit pour les fonctionnalités de base. Les outils avancés, les exploits exclusifs et les modèles d'IA premium nécessitent un abonnement payant.",
      },
      {
        question: "Comment utiliser le bot ?",
        answer:
          "Ouvrez le bot via Telegram à l'aide du bouton \"Ouvrir le Bot\" sur la page d'accueil, puis suivez les commandes à l'écran pour commencer à explorer.",
      },
      {
        question: "Mes données sont-elles sécurisées ?",
        answer:
          "Absolument. Toutes les communications sont chiffrées de bout en bout et nous ne stockons ni ne consignons jamais vos données personnelles sur nos serveurs.",
      },
      {
        question: "Quelles plateformes sont prises en charge ?",
        answer:
          "Le bot fonctionne sur Telegram (mobile et bureau), le web, et tout appareil capable d'exécuter un client Telegram.",
      },
      {
        question: "Comment signaler un bug ou obtenir de l'aide ?",
        answer:
          "Contactez-nous directement via notre canal de support Telegram lié sur la page d'accueil. Nous répondons dans les plus brefs délais.",
      },
    ],
    features: [
      { title: "Exploits Zero-Day & Git", desc: "Gardez une longueur d'avance avec un accès exclusif aux dernières vulnérabilités et exploits Git." },
      { title: "Arsenal d'IA de Nouvelle Génération", desc: "Boostez votre flux de travail avec des modèles d'IA de pointe conçus pour la performance." },
      { title: "Deep Web & Applications Cachées", desc: "Naviguez dans l'invisible. Découvrez des applications restreintes et des sites web cachés." }
    ]
  },
  ar: {
    dir: 'rtl',
    subtitle: "بوابتك المطلقة للأمن السيبراني، الذكاء الاصطناعي المتقدم، وعالم الويب الخفي.",
    offerTitle: "اكتشف ترسانتك السيبرانية",
    openChat: "افتح البوت",
    mainTitle: "سفيان روبوت",
    copyBtn: 'نسخ @sofainerobot',
    copiedBtn: 'تم النسخ! ✅',
    shareBtn: 'مشاركة الموقع الإلكتروني',
    supportBtn: 'انضم إلى قناة الدعم',
    supportProjectBtn: 'دعم المشروع',
    contactTitle: 'تواصل معي',
    contactSubtitle: 'لديك سؤال أو فكرة تعاون؟ أرسل لي رسالة',
    contactName: 'الاسم الكامل',
    contactEmail: 'البريد الإلكتروني',
    contactMessage: 'الرسالة',
    contactNamePlaceholder: 'مثال: جون دو',
    contactEmailPlaceholder: 'مثال: أنت@مثال.com',
    contactMessagePlaceholder: 'أخبرني بما يدور في ذهنك...',
    contactSend: 'إرسال الرسالة',
    copyLinkAlert: 'تم نسخ الرابط إلى الحافظة: https://sofainerobot.vercel.app',
    copyLinkPrompt: 'انسخ هذا الرابط: https://sofainerobot.vercel.app',
    /* Chat Simulator */
    chatUser: 'ابحث عن ثغرات في هذا الكود',
    chatTyping: 'سفيان روبوت يكتب...',
    chatBot: 'جاري المسح... تم العثور على 3 ثغرات يوم الصفر',
    chatFooter: 'تشفير من طرف إلى طرف • محاكاة توضيحية',
    /* Terminal Block */
    terminalInstall: 'npm install sofaine-robot',
    terminalInitializing: 'جارٍ تهيئة الاتصال الآمن...',
    terminalStatus: 'الحالة:متصل.',
    faqTitle: 'الأسئلة الشائعة',
    faqHaveMore: 'لديك المزيد من الأسئلة؟ تواصل معنا عبر تيليجرام.',
    faqs: [
      {
        question: "هل البوت مجاني؟",
        answer:
          "نعم. SOFAINE ROBOT مجاني للاستخدام للميزات الأساسية. الأدوات المتقدمة والاستضافات الحصرية ونماذج الذكاء الاصطناعي المميزة تتطلب مستوى مدفوع.",
      },
      {
        question: "كيف يمكنني استخدام البوت؟",
        answer:
          "افتح البوت عبر تيليجرام باستخدام زر \"افتح البوت\" في صفحة الهبوط، ثم اتبع الأوامر التي تظهر على الشاشة لبدء الاستكشاف.",
      },
      {
        question: "هل بياناتي آمنة؟",
        answer:
          "بالتأكيد. جميع الاتصالات مشفرة من طرف إلى طرف، ونحن لا نخزن أو نسجل أي بيانات شخصية على خوادمنا.",
      },
      {
        question: "أي المنصات مدعومة؟",
        answer:
          "يعمل البوت على تيليجرام (الهاتف وسطح المكتب)، والويب، وأي جهاز يمكنه تشغيل عميل تيليجرام.",
      },
      {
        question: "كيف أبلغ عن عطل أو أحصل على الدعم؟",
        answer:
          "تواصل معنا مباشرة عبر قناة الدعم على تيليجرام المرتبطة في صفحة الهبوط. نحن نستجيب بأسرع ما يمكن.",
      },
    ],
    features: [
      { title: "ثغرات حصرية ومتقدمة", desc: "ابق في الطليعة مع وصول فوري وحصري لأحدث الثغرات وتحديثات Git المتقدمة." },
      { title: "ترسانة الذكاء الاصطناعي", desc: "ضاعف إنتاجيتك باستخدام أحدث نماذج الذكاء الاصطناعي المصممة للأداء الاحترافي." },
      { title: "الويب المظلم والتطبيقات الخفية", desc: "استكشف المجهول. اكتشف تطبيقات مقيدة، ومواقع خفية، وموارد حصرية تتجاوز الويب السطحي." }
    ]
  }
};

/* ------------------------------------------------------------------ */
/* Feature 1: Subtle Matrix Animated Background                       */
/* Lightweight HTML5 Canvas falling binary code (cyan/blue), z-index: -1 */
/* Performance-optimized: ~30fps cap, fewer columns on mobile,        */
/* visibility-pause, lightweight trails — no battery drain.           */
/* ------------------------------------------------------------------ */
function MatrixBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<ReturnType<typeof requestAnimationFrame> | null>(null);
  const activeRef = useRef(true);
  const lastTimeRef = useRef(0);
  // Disable the canvas entirely on very small screens to prevent lag on low-end phones.
  const [enabled, setEnabled] = useState(window.innerWidth >= 480);

  useEffect(() => {
    const onResize = () => setEnabled(window.innerWidth >= 480);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!enabled) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const isMobile = window.innerWidth < 768;
    // Larger glyphs on mobile => fewer columns => less fillText work per frame.
    const fontSize = isMobile ? 18 : 15;
    const minSpeed = isMobile ? 0.6 : 1.5;
    const maxSpeed = isMobile ? 1.2 : 3.0;
    // Cap frame rate: ~25fps on mobile, ~30fps on desktop, to save battery.
    const frameInterval = isMobile ? 40 : 33;

    let width = 0;
    let height = 0;
    let columns: number[] = [];
    let speeds: number[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = canvas.width = parent?.clientWidth ?? window.innerWidth;
      height = canvas.height = parent?.clientHeight ?? window.innerHeight;
      const colCount = Math.max(1, Math.ceil(width / fontSize));
      columns = Array.from({ length: colCount }, () => Math.random() * (height / fontSize));
      speeds = Array.from({ length: colCount }, () => minSpeed + Math.random() * (maxSpeed - minSpeed));
    };

    const binary = '01';
    const draw = (timestamp = 0) => {
      if (!activeRef.current) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }
      // Frame-rate cap: skip frames until enough time has elapsed.
      if (timestamp - lastTimeRef.current < frameInterval) {
        rafRef.current = requestAnimationFrame(draw);
        return;
      }
      lastTimeRef.current = timestamp;

      // Faint clear so characters leave a short trail without heavy redraws.
      ctx.fillStyle = 'rgba(5, 5, 5, 0.28)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `bold ${fontSize}px monospace`;
      ctx.textBaseline = 'middle';
      for (let i = 0; i < columns.length; i++) {
        const char = binary[Math.floor(Math.random() * binary.length)];
        const x = i * fontSize;
        const y = columns[i] * fontSize;
        const isHead = y > height * 0.8;
        ctx.fillStyle = isHead ? '#22d3ee' : 'rgba(34, 211, 238, 0.22)';
        ctx.fillText(char, x, y);
        columns[i] += speeds[i];
        if (columns[i] * fontSize > height && Math.random() > 0.98) columns[i] = 0;
      }
      rafRef.current = requestAnimationFrame(draw);
    };

    const onVisibilityChange = () => {
      activeRef.current = !document.hidden;
      if (activeRef.current) lastTimeRef.current = 0;
    };

    resize();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full z-[-1] pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Feature 3: Mock Telegram Chat Simulator                            */
/* ------------------------------------------------------------------ */
function TelegramChatSimulator({
  t,
}: {
  t: {
    chatUser: string;
    chatTyping: string;
    chatBot: string;
    chatFooter: string;
  };
}) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 700); // user message
    const t2 = setTimeout(() => setStep(2), 2600); // typing indicator
    const t3 = setTimeout(() => setStep(3), 4800); // bot response
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <section className="w-full max-w-md mx-auto mb-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 15 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-xs mx-auto"
      >
        {/* Phone screen */}
        <div className="bg-[#0a0a0a]/75 backdrop-blur-md border border-white/10 rounded-[2rem] p-4 shadow-2xl max-h-[70vh] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-3 py-1.5 text-[10px] text-gray-400 mb-3">
            <div className="flex gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            </div>
            <span className="mx-auto font-mono text-xs">Sofaine Robot</span>
            <div className="w-6" />
          </div>
          <div className="flex-1 overflow-y-auto pr-2 pb-1">
            <div className="flex flex-col gap-3 p-3">
              <AnimatePresence mode="wait">
                {step >= 1 && (
                  <motion.div
                    key="user"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="flex justify-end"
                  >
                    <div className="bg-cyan-500/20 border border-cyan-500/30 rounded-2xl rounded-tr-none px-3 py-2.5 text-cyan-100 text-xs max-w-[82%] shadow-sm">
                      {t.chatUser}
                    </div>
                    <div className="text-[10px] text-gray-500 text-right mt-1">You • now</div>
                  </motion.div>
                )}
                {step === 2 && (
                  <motion.div
                    key="typing"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-start gap-2 px-3 py-1"
                  >
                    <span className="text-[10px] text-gray-500 self-end">{t.chatTyping}</span>
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          className="w-1.5 h-1.5 rounded-full bg-gray-500"
                          animate={{ scale: [1, 1.35, 1] }}
                          transition={{
                            duration: 0.75,
                            repeat: Infinity,
                            repeatType: 'loop',
                            delay: i * 0.18,
                          }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
                {step >= 3 && (
                  <motion.div
                    key="bot"
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                    className="flex justify-start"
                  >
                    <div className="bg-white/5 border border-white/10 rounded-2xl rounded-tl-none px-3 py-2.5 text-gray-200 text-xs max-w-[82%] shadow-sm">
                      {t.chatBot}
                    </div>
                    <div className="text-[10px] text-gray-600 mt-1">Sofaine Robot • now</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          <div className="px-3 pb-2 text-[10px] text-gray-600 text-center">
            {t.chatFooter}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default function Page() {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [lang, setLang] = useState<'en' | 'fr' | 'ar'>('en');

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  const changeLang = (l: 'en' | 'fr' | 'ar') => {
    setLang(l);
    setIsLangOpen(false);
  };

  const [copied, setCopied] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleCopyUsername = async () => {
    try {
      await navigator.clipboard.writeText('@sofainerobot');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy username:', err);
    }
  };

  /* Scroll-reveal refs & hooks (framer-motion useInView) */
  const titleRef = useRef<HTMLHeadingElement>(null);
  const titleVisible = useInView(titleRef, { once: true, amount: 0.2 });

  const openBotRef = useRef<HTMLDivElement>(null);
  const openBotVisible = useInView(openBotRef, { once: true, amount: 0.2 });

  const featuresRef = useRef<HTMLDivElement>(null);
  const featuresVisible = useInView(featuresRef, { once: true, amount: 0.2 });

  const reveal = (visible: boolean, y: number) => ({
    initial: { opacity: 0, y },
    animate: visible ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { duration: 0.6, ease: 'easeOut' as const },
  });

  const handleShare = async () => {
    const shareData = {
      title: 'Sofaine Robot',
      text: 'Check out Sofaine Robot — your ultimate gateway to elite cybersecurity, next-gen AI, and the hidden web.',
      url: 'https://sofainerobot.vercel.app',
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (error) {
        // User cancelled the share or an error occurred; fall back to clipboard.
        await fallbackCopy();
      }
    } else {
      await fallbackCopy();
    }
  };

  const fallbackCopy = async () => {
    try {
      await navigator.clipboard.writeText('https://sofainerobot.vercel.app');
      alert(t.copyLinkAlert);
    } catch (err) {
      // Last resort: show the URL in a prompt so the user can copy it manually.
      window.prompt(t.copyLinkPrompt, 'https://sofainerobot.vercel.app');
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center relative overflow-x-hidden z-0">
      {/* Feature 1: full-screen matrix canvas behind everything */}
      <MatrixBackground />
      
      <VisitorTracker />
      <ScrollToTop />
      <header className="w-full flex items-center justify-between px-6 py-6 max-w-4xl mx-auto z-50 relative">
        <div className="flex items-center gap-5 md:gap-6">
          <div className="relative">
            <button 
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="w-12 h-12 rounded-full border border-red-500/50 flex items-center justify-center bg-[#0a0a0a] hover:bg-[#1a1a1a] transition-colors"
            >
              <Globe className="text-cyan-400 w-6 h-6" />
            </button>
            {isLangOpen && (
              <div className="absolute top-full mt-2 w-40 bg-[#121212] border border-gray-700 rounded-2xl overflow-hidden shadow-2xl z-50 ltr:left-0 rtl:right-0">
                <button onClick={() => changeLang('ar')} className={`w-full text-right px-5 py-4 hover:bg-white/5 font-bold text-lg ${lang === 'ar' ? 'text-red-500' : 'text-white'}`} dir="rtl">العربية</button>
                <button onClick={() => changeLang('fr')} className={`w-full text-left px-5 py-4 hover:bg-white/5 font-bold text-lg ${lang === 'fr' ? 'text-red-500' : 'text-white'}`} dir="ltr">Français</button>
                <button onClick={() => changeLang('en')} className={`w-full text-left px-5 py-4 hover:bg-white/5 font-bold text-lg ${lang === 'en' ? 'text-red-500' : 'text-white'}`} dir="ltr">English</button>
              </div>
            )}
          </div>
          <div className="text-2xl md:text-3xl font-bold tracking-widest font-[family-name:var(--font-orbitron)]">
            <span className="text-white">CYBER</span>
            <span className="text-red-600">NEXUS</span>
          </div>
        </div>
        <div className="w-12 h-12 pointer-events-none"></div>
      </header>

      <div className="flex flex-col items-center justify-start w-full px-4 pb-4 z-10 mt-8">
        
        {/* استخدام Next Image لضغط الصورة وتحسين التحميل */}
        <div className="mb-8 animate-float transform-gpu">
          <Image 
            src="/logo.jpg" 
            alt="Logo" 
            width={150} 
            height={150} 
            priority // تحميل سريع للصورة الأولى
            className="rounded-full object-cover mx-auto ring-4 ring-cyan-500 shadow-[0_0_40px_rgba(6,182,212,0.5)] transform-gpu" 
          />
        </div>

        <motion.h1
          ref={titleRef}
          {...reveal(titleVisible, 30)}
          className="text-3xl sm:text-4xl md:text-5xl mb-12 text-center uppercase animated-gradient-text faint-glow font-[family-name:var(--font-orbitron)] whitespace-nowrap"
        >
          {t.mainTitle}
        </motion.h1>
        <p className="text-sm text-gray-400 text-center mb-8">{t.subtitle}</p>

        <motion.div
          ref={openBotRef}
          {...reveal(openBotVisible, 30)}
          transition={{ delay: 0.1 }}
          className="text-center mb-6 flex flex-col items-center gap-3"
        >
          <a href="https://t.me/sofainerobot" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center">
            <img src="/open-bot.png" alt="Open Bot" loading="eager" fetchPriority="high" className="w-64 md:w-72 h-auto mx-auto" />
          </a>
          {/* Feature 2: Security Trust Badges */}
          <div className="flex flex-wrap gap-2 justify-center">
            {[
              { icon: <Lock className="w-3 h-3" />, label: 'SSL Secured' },
              { icon: <Shield className="w-3 h-3" />, label: 'Zero-Trust' },
              { icon: <Zap className="w-3 h-3" />, label: 'Next.js 16' },
              { icon: <Clock className="w-3 h-3" />, label: 'Rate-Limited' },
            ].map((badge) => (
              <span
                key={badge.label}
                className="text-xs bg-white/5 border border-white/10 px-3 py-1 rounded-full flex items-center gap-1.5 text-cyan-300/90 backdrop-blur-sm"
              >
                {badge.icon} {badge.label}
              </span>
            ))}
          </div>
          <button
            onClick={handleCopyUsername}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white/10 border border-white/20 rounded-full text-xs font-semibold text-white hover:bg-white/20 transition-all active:scale-95"
          >
            <Copy className="w-3 h-3" />
            {copied ? t.copiedBtn : t.copyBtn}
          </button>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-5 max-w-lg mt-4 mb-12">
          <a href="https://www.instagram.com/w6to_?fqnt=YWUzcXJvZjRkNmRs" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-pink-500/20 hover:text-pink-400 transition-all border border-white/10">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
          </a>
          <a href="https://www.facebook.com/share/18dstWZPr6/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-blue-600/20 hover:text-blue-500 transition-all border border-white/10">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
          </a>
          <a href="https://t.me/sofaineroboot" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-sky-500/20 hover:text-sky-400 transition-all border border-white/10">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          </a>
          <a href="https://www.tiktok.com/@sofainerobot?" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/20 hover:text-white transition-all border border-white/10">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
          </a>
          <a href="https://youtube.com/@sofainerobot" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-red-600/20 hover:text-red-500 transition-all border border-white/10">
            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
          </a>
          <a href="https://x.com/sofainerobot" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-gray-500/20 hover:text-gray-300 transition-all border border-white/10">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
          </a>
        </div>

        {/* Share Website */}
        <button
          onClick={handleShare}
          className="w-full max-w-lg inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-semibold text-sm shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:from-purple-600 hover:to-pink-600 transition-all"
        >
          <Share className="w-4 h-4" />
          {t.shareBtn}
        </button>

        <motion.div
          ref={featuresRef}
          {...reveal(featuresVisible, 40)}
          transition={{ delay: 0.2 }}
          className="w-full max-w-lg bg-[#0a0a0a]/90 border border-white/10 rounded-2xl p-6 text-left shadow-lg" dir={t.dir}
        >
          <h2 className="text-xl font-bold text-white mb-6 text-center">{t.offerTitle}</h2>
          <div className="flex flex-col gap-5 text-gray-300 text-sm">
            <div className="flex items-start gap-4">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-red-400 shrink-0 mt-0.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              <div><strong className="text-white block mb-1">{t.features[0].title}</strong><p>{t.features[0].desc}</p></div>
            </div>
            <div className="flex items-start gap-4">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400 shrink-0 mt-0.5"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
              <div><strong className="text-white block mb-1">{t.features[1].title}</strong><p>{t.features[1].desc}</p></div>
            </div>
            <div className="flex items-start gap-4">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-purple-400 shrink-0 mt-0.5"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
              <div><strong className="text-white block mb-1">{t.features[2].title}</strong><p>{t.features[2].desc}</p></div>
            </div>
          </div>
        </motion.div>

        {/* Feature 4: macOS Style Terminal Block */}
        <div className="w-full max-w-lg mt-12 mb-10">
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 bg-[#252525] border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="p-6 bg-black/60 text-green-400 font-mono text-sm leading-relaxed overflow-x-auto">
              <div className="whitespace-pre-wrap break-words">&gt; {t.terminalInstall}</div>
              <div className="whitespace-pre-wrap break-words">&gt; {t.terminalInitializing}</div>
              <div className="whitespace-pre-wrap break-words">&gt; {t.terminalStatus}<span className="animate-blink">_</span></div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="w-full max-w-2xl mt-16 mb-12 px-4">
          <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-1 shadow-[0_0_40px_rgba(0,0,0,0.6)] overflow-hidden group">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-purple-500/10 to-pink-500/10 blur-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10 tracking-widest font-[family-name:var(--font-orbitron)] uppercase">
              {t.faqTitle}
            </h2>
            <div className="space-y-2.5 px-4">
              {t.faqs.map((faq, index) => (
                <div
                  key={index}
                  className="border border-white/10 rounded-xl bg-white/5 transition-all duration-300 group/item hover:border-purple-500/40 hover:bg-white/10"
                >
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    aria-expanded={openIndex === index}
                    className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-medium text-gray-200 hover:text-white transition-colors focus:outline-none"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                        openIndex === index ? 'rotate-180 text-purple-400' : ''
                      }`}
                    />
                  </button>
                  {openIndex === index && (
                    <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed border-t border-white/5">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <p className="mt-6 text-center text-xs text-gray-500 uppercase tracking-wider">
            {t.faqHaveMore}
          </p>
        </section>

        {/* Feature 3: Mock Telegram Chat Simulator */}
        <TelegramChatSimulator t={t} />

        {/* Contact Section */}
        <Contact t={t} />

        {/* Join Support Channel */}
        <a
          href="https://t.me/sofaineroboot"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 mb-8 inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-white font-bold text-sm shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:scale-105 hover:shadow-[0_0_35px_rgba(6,182,212,0.7)] transition-all"
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M5.275 1.84A7.98 7.98 0 0 0 1.195 8.597c0 2.844 1.584 5.325 3.998 6.773l-.065.183c-.376 1.055-.442 1.794-.225 2.273q.185.412.75.412h.002l.001-.001.07-.001c.418 0 .743-.301.831-.75l.218-1.057c.092-.446.797-.542 1.221-.221l.413.314q.295.213.724.212.757 0 1.29-.585c.44-.482.487-.84.158-1.43l-.183-.326c-.26-.464-.22-.744.074-1.056l.57-.607c.326-.346.716-.28 1.168-.127l.44.146c.396.133.681.418.816.816l.107.312c.098.291.407.825.407.825q.197.579 1.13.432c.685-.112.83-.236 1.083-.332l.294-.111c.45-.169.878-.082 1.178.07l.47.24c.482.253.729.764.523 1.227l-.183.41c-.158.358-.236.636-.17.838l.053.158c.186.602.243.884-.041 1.118l-.44.365c-.535.443-.837.564-1.219.412l-.47-.186c-.393-.155-.75-.524-.98-1.025l-.182-.395c-.186-.402-.13-.756.148-1.062l.545-.604c.399-.443.583-.647.347-1.042l-.084-.146c-.205-.345-.31-.536-.293-.693l.009-.08c.02-.142.034-.268.034-.382q0-.121-.009-.236l-.007-.076c-.013-.146-.04-.299-.088-.461l-.053-.184c-.11-.377-.212-.75-.134-1.05l.012-.047c.032-.204.08-.406.167-.614l.084-.203c.117-.287.12-.384.021-.594l-.027-.058c-.088-.186-.307-.547-.604-.816l-.156-.142c-.388-.346-.621-.397-1.099-.321l-.36.058c-.658.104-1.292.491-1.696 1.248l-.11.206c-.249.466-.152.699-.066.83l.016.024c.256.398.099.776-.036.987l-.212.33c-.358.556-.368.95-.013 1.36l.184.215c.292.334.441.511.384.772l-.027.128c-.047.219-.037.442.03.66l.049.154c.106.333.286.723.38.96l.034.084c.064.157.07.215.053.267l-.008.026c-.024.079-.059.186-.108.3l-.06.142c-.083.204-.126.23-.228.257l-.078.021c-.134.035-.188.019-.276-.038l-.13-.085c-.217-.14-.592-.567-.897-1.328l-.054-.134c-.12-.3-.204-.634-.217-1.002l-.003-.066c-.004-.071-.007-.138-.009-.205l-.001-.036c0-.105.006-.215.018-.325l.01-.089c.007-.087.017-.178.033-.272l.017-.095c.035-.193.06-.352.074-.483l.014-.136c.01-.125.011-.243.003-.357l-.002-.038c-.002-.03-.008-.066-.012-.099l-.004-.032c-.01-.092-.017-.188-.02-.286l-.001-.03c-.001-.035-.006-.073-.009-.109l-.004-.036c-.005-.056-.009-.113-.012-.17l-.002-.047c-.002-.04-.005-.08-.006-.12l-.001-.03c0-.016-.001-.033-.002-.05l-.001-.014c-.001-.012-.002-.023-.002-.035l-.001-.01c-.001-.009-.001-.018-.001-.027V8.597c0-2.091-.8-4.027-2.167-5.471C4.09 1.527 4.675 1.84 5.275 1.84z" />
          </svg>
          {t.supportBtn}
        </a>

        {/* Support the Project */}
        <div className="mt-12 mb-8 flex flex-col items-center gap-3">
          <a
            href="#"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-semibold text-sm shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:from-purple-600 hover:to-pink-600 transition-all"
          >
            <Heart className="w-4 h-4" />
            {t.supportProjectBtn}
          </a>
          <Image
            src="/sa-logo.png"
            alt="SA"
            width={100}
            height={100}
            priority
            className="rounded-full object-contain ring-4 ring-cyan-500/30 shadow-[0_0_30px_rgba(168,85,247,0.3)]"
          />
        </div>

      </div>
    </main>
  );
}
