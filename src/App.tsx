/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Facebook, 
  ChevronRight, 
  Menu, 
  X, 
  Truck, 
  ShoppingBag, 
  Scissors, 
  Sparkles,
  ArrowRight,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LOGO_URL = "https://iili.io/BZ7fExe.md.jpg";

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const deliveries = [
    "Grodków", "Ząbkowice Śląskie", "Wrocław", "Strzelin", "Bielawa", 
    "Jelcz-Laskowice gmina", "Dzierżoniów", "Oława", "Brzeg", "Opole"
  ];

  const hours = [
    { day: "Poniedziałek", time: "09:00 - 17:00" },
    { day: "Wtorek", time: "09:00 - 17:00" },
    { day: "Środa", time: "09:00 - 17:00" },
    { day: "Czwartek", time: "09:00 - 17:00" },
    { day: "Piątek", time: "09:00 - 17:00" },
    { day: "Sobota", time: "10:00 - 13:00" },
    { day: "Niedziela", time: "ZAMKNIĘTE", textClass: "text-zinc-400" },
  ];

  const NavLink = ({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: () => void }) => (
    <a 
      id={`nav-${href.replace('#', '')}`}
      href={href} 
      onClick={onClick}
      className="text-sm font-medium tracking-widest uppercase hover:text-zinc-500 transition-colors duration-300"
    >
      {children}
    </a>
  );

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-black selection:text-white overflow-x-hidden">
      {/* Header */}
      <header 
        id="header"
        className={`fixed w-full z-50 transition-all duration-500 border-b ${
          scrolled ? 'bg-white/90 backdrop-blur-md py-3 border-zinc-200' : 'bg-transparent py-6 border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <img 
              id="logo-img"
              src={LOGO_URL} 
              alt="Minel Logo" 
              className={`transition-all duration-500 object-contain ${scrolled ? 'h-8 w-8 md:h-10 md:w-10' : 'h-12 w-12 md:h-16 md:w-16'}`}
            />
            <div className="flex flex-col">
              <span id="brand-name" className="text-xl font-black tracking-tighter leading-none">MINEL</span>
              <span className="text-[10px] tracking-[0.2em] font-light text-zinc-500 uppercase">Hurtownia Fryzjerska</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            <NavLink href="#produkty">Produkty</NavLink>
            <NavLink href="#informacje">O Nas</NavLink>
            <NavLink href="#lokalizacja">Lokalizacja</NavLink>
            <a 
              id="fb-header-btn"
              href="https://www.facebook.com/hurtownia.minel" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 border border-black hover:bg-black hover:text-white transition-all duration-300 rounded-full"
            >
              <Facebook size={18} />
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            id="mobile-menu-toggle"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-white md:hidden pt-32 px-10"
          >
            <nav className="flex flex-col gap-8 text-2xl font-bold uppercase tracking-tighter">
              <NavLink href="#produkty" onClick={() => setIsMenuOpen(false)}>Produkty</NavLink>
              <NavLink href="#informacje" onClick={() => setIsMenuOpen(false)}>O Nas</NavLink>
              <NavLink href="#lokalizacja" onClick={() => setIsMenuOpen(false)}>Lokalizacja</NavLink>
              <div className="pt-8 flex gap-6">
                <a 
                  id="fb-mobile-link"
                  href="https://www.facebook.com/hurtownia.minel" 
                  className="flex items-center gap-2 text-sm tracking-widest border-b border-black pb-1"
                >
                  FOLLOW US ON FACEBOOK <ArrowRight size={16} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* Hero Section */}
        <section id="hero" className="relative min-h-[90vh] flex items-center pt-20">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white text-[10px] tracking-[0.2em] font-bold uppercase mb-6 rounded-full">
                <Truck size={12} /> Dowozimy do Twojego salonu
              </div>
              <h1 id="hero-title" className="text-4xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-8">
                PROFESJONALNA <br /> PIELĘGNACJA.
              </h1>
              <p className="text-lg text-zinc-600 max-w-md mb-10 leading-relaxed">
                Hurtownia Minel to Twój zaufany partner w świecie fryzjerstwa. Oferujemy najwyższej jakości kosmetyki, farby i produkty do stylizacji, które spełnią oczekiwania najbardziej wymagających profesjonalistów.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  id="call-now-btn"
                  href="tel:665780054" 
                  className="px-8 py-4 bg-black text-white text-sm font-bold tracking-widest uppercase hover:bg-zinc-800 transition-all rounded-full flex items-center gap-3 group"
                >
                  <Phone size={18} /> Zadzwoń: 665 780 054
                </a>
                <a 
                  href="#produkty" 
                  className="px-8 py-4 border border-black text-sm font-bold tracking-widest uppercase hover:bg-black hover:text-white transition-all rounded-full flex items-center gap-3"
                >
                  Odkryj Ofertę <ChevronRight size={18} />
                </a>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-square flex items-center justify-center"
            >
              <div className="absolute inset-0 border-2 border-dashed border-zinc-200 rounded-full animate-[spin_60s_linear_infinite]"></div>
              <img 
                id="hero-img"
                src={LOGO_URL} 
                alt="Stylizacja włosów" 
                className="w-4/5 h-4/5 object-contain grayscale hover:grayscale-0 transition-all duration-700" 
              />
              <div className="absolute top-10 right-10 bg-white p-6 shadow-2xl rounded-2xl border border-zinc-100 hidden lg:block">
                <div className="flex items-center gap-4 mb-2">
                  <div className="w-10 h-10 bg-zinc-100 flex items-center justify-center rounded-lg">
                    <Scissors className="text-black" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest">Wysoka Jakość</div>
                    <div className="text-xs text-zinc-500">Polecane przez mistrzów</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Benefits Bar */}
        <section className="bg-black text-white py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center gap-4 group">
                <div className="w-16 h-16 border border-white/20 flex items-center justify-center rounded-full group-hover:bg-white group-hover:text-black transition-all">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-1">Farby i Stylizacja</h3>
                  <p className="text-xs text-zinc-400">Pełna gama kolorystyczna i utrwalenie</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-4 group">
                <div className="w-16 h-16 border border-white/20 flex items-center justify-center rounded-full group-hover:bg-white group-hover:text-black transition-all">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-1">Pielęgnacja & Manicure</h3>
                  <p className="text-xs text-zinc-400">Wszytko, czego potrzebuje Twój salon</p>
                </div>
              </div>
              <div className="flex flex-col items-center gap-4 group">
                <div className="w-16 h-16 border border-white/20 flex items-center justify-center rounded-full group-hover:bg-white group-hover:text-black transition-all">
                  <Truck size={24} />
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-widest mb-1">Szybki Dowóz</h3>
                  <p className="text-xs text-zinc-400">Obsługujemy 10 miast w regionie</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Highlights */}
        <section id="produkty" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
              <div>
                <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-zinc-400 mb-4 block">Bestsellery</span>
                <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">Polecane <br /> Produkty</h2>
              </div>
              <p className="max-w-md text-zinc-500 leading-relaxed text-sm">
                Starannie wyselekcjonowane marki, które pokochali fryzjerzy i ich klienci. Sprawdź nasze aktualne hity sprzedażowe.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
              {/* Product 1 - Maska Latte */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100 mb-8 rounded-2xl relative">
                  <img 
                    src="https://iili.io/BZ5t15v.md.jpg" 
                    alt="Maska Latte Crema" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded">
                    Hit Pielęgnacji
                  </div>
                </div>
                <h3 className="text-2xl font-black tracking-tight mb-4 uppercase">Muuu…-sisz ją mieć!</h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  Maska Latte Crema to prawdziwa bomba odżywcza dla włosów. Intensywnie nawilża, wygładza oraz nadaje miękkość i blask. Duże opakowanie = jeszcze więcej pielęgnacji!
                </p>
                <ul className="space-y-2 mb-8 border-t border-zinc-100 pt-6">
                  <li className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest"><ChevronRight size={14} /> Intensywne nawilżenie</li>
                  <li className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest"><ChevronRight size={14} /> Wygładzenie</li>
                  <li className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest"><ChevronRight size={14} /> Blask i miękkość</li>
                </ul>
              </motion.div>

              {/* Product 2 - MONDY */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100 mb-8 rounded-2xl relative">
                  <img 
                    src="https://iili.io/BZ5ma19.md.jpg" 
                    alt="Maski MONDY" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded">
                    Kultowe Maski
                  </div>
                </div>
                <h3 className="text-2xl font-black tracking-tight mb-4 uppercase">Kultowe maski MONDY</h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  Każde włosy są inne — i właśnie dlatego pomożemy Ci dobrać idealną maskę pod Twoje potrzeby. Miękkie, zdrowe i odżywione włosy już po pierwszym użyciu.
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8 border-t border-zinc-100 pt-6">
                  <div className="bg-zinc-50 p-4 rounded-xl text-center group-hover:bg-zinc-100 transition-colors">
                    <div className="text-[10px] font-bold tracking-widest uppercase">Regeneracja</div>
                  </div>
                  <div className="bg-zinc-50 p-4 rounded-xl text-center group-hover:bg-zinc-100 transition-colors">
                    <div className="text-[10px] font-bold tracking-widest uppercase">Odbudowa</div>
                  </div>
                </div>
              </motion.div>

              {/* Product 3 - Men Section */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden bg-zinc-100 mb-8 rounded-2xl relative">
                  <img 
                    src="https://iili.io/BZ7dden.md.jpg" 
                    alt="Strefa Męska" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 text-[10px] font-bold tracking-widest uppercase rounded">
                    Strefa Męska
                  </div>
                </div>
                <h3 className="text-2xl font-black tracking-tight mb-4 uppercase">Specjalnie pod Panów</h3>
                <p className="text-zinc-600 text-sm leading-relaxed mb-6">
                  Zadbaj o świeżość, styl i pewność siebie. Znajdziesz u nas wszystko do codziennej pielęgnacji i stylizacji męskiej — profesjonalny efekt gwarantowany.
                </p>
                <div className="flex flex-wrap gap-2 mb-8 border-t border-zinc-100 pt-6">
                  {["Pudry", "Woski", "Żele", "Wody", "Szampony"].map((tag) => (
                    <span key={tag} className="px-2 py-1 bg-zinc-100 text-[10px] font-bold tracking-widest uppercase rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Info & Delivery Section */}
        <section id="informacje" className="bg-[#fcfcfc] py-32 border-y border-zinc-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-24 items-start">
              <div>
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                >
                  <h2 className="text-5xl font-black tracking-tighter uppercase mb-12">Godziny i Kontakt</h2>
                  <div className="space-y-1 mb-16">
                    {hours.map((item) => (
                      <div key={item.day} className="flex justify-between py-4 border-b border-zinc-100">
                        <span className="text-sm font-bold uppercase tracking-widest">{item.day}</span>
                        <span className={`text-sm tracking-widest font-medium ${item.textClass || ''}`}>{item.time}</span>
                      </div>
                    ))}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-8">
                    <div className="p-8 bg-white border border-zinc-100 rounded-3xl">
                      <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-full mb-6">
                        <Phone size={20} />
                      </div>
                      <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-2">Telefon</div>
                      <a href="tel:665780054" className="text-lg font-black tracking-tight hover:text-zinc-500 transition-colors">665 780 054</a>
                    </div>
                    <div className="p-8 bg-white border border-zinc-100 rounded-3xl">
                      <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded-full mb-6">
                        <Mail size={20} />
                      </div>
                      <div className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-2">Email</div>
                      <a href="mailto:minel.fryz@gmail.com" className="text-lg font-black tracking-tight hover:text-zinc-500 transition-colors break-all">minel.fryz@gmail.com</a>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div>
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-black text-white p-12 rounded-[3rem] sticky top-32"
                >
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-black text-[10px] font-bold uppercase mb-8 rounded-full">
                    <Truck size={14} /> Logistyka i dostawy
                  </div>
                  <h3 className="text-4xl font-black tracking-tighter uppercase mb-6 leading-none">Dowozimy <br /> Do Salonów!</h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-10">
                    Wiemy jak cenny jest czas w branży beauty. Dlatego oferujemy profesjonalną usługę dowozu bezpośrednio pod drzwi Twojego salonu w całym regionie.
                  </p>
                  
                  <div className="text-[10px] font-bold tracking-[0.2em] uppercase mb-6 text-white/50">Miejscowości w zasięgu:</div>
                  <div className="flex flex-wrap gap-2">
                    {deliveries.map((city) => (
                      <span 
                        key={city} 
                        className="px-4 py-2 border border-white/20 hover:border-white transition-colors text-[11px] font-bold uppercase tracking-widest rounded-full"
                      >
                        {city}
                      </span>
                    ))}
                  </div>

                  <div className="mt-12 pt-10 border-t border-white/10">
                    <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest opacity-80 mb-4">
                      Obserwuj naszą aktywność:
                    </div>
                    <a 
                      id="fb-section-btn"
                      href="https://www.facebook.com/hurtownia.minel" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 px-6 py-4 bg-white text-black text-xs font-black tracking-widest uppercase rounded-full hover:bg-zinc-200 transition-all"
                    >
                      <Facebook size={18} /> FACEBOOK MINEL
                    </a>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section id="lokalizacja" className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-zinc-400 mb-4 block">Gdzie nas znaleźć?</span>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">Lokalizacja</h2>
              <div className="flex items-center justify-center gap-3 text-lg font-bold tracking-tight">
                <MapPin className="text-black" /> ul. 1 Maja 19, 49-305 Brzeg
              </div>
            </div>

            <div className="relative group grayscale">
              <div className="absolute inset-0 bg-black/5 pointer-events-none group-hover:bg-transparent transition-all duration-700"></div>
              <div className="aspect-video w-full rounded-[2rem] overflow-hidden border border-zinc-100 shadow-2xl">
                <iframe 
                  id="google-map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2518.9535425254535!2d17.462507212615183!3d50.85054455835705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47103020675f390d%3A0x6e55dd1bbd2cc801!2s1%20Maja%2019%2C%2049-305%20Brzeg!5e0!3m2!1spl!2spl!4v1778065447325!5m2!1spl!2spl" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-[2rem]"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Headline */}
        <section className="bg-black py-40 overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <motion.h2 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="text-4xl md:text-8xl font-black leading-tight tracking-tighter text-white uppercase drop-shadow-2xl break-words"
            >
              PROFESJONALNY <br /> WORKFLOW.
            </motion.h2>
            <div className="mt-12">
              <a 
                id="contact-cta-btn"
                href="tel:665780054" 
                className="inline-flex items-center gap-4 px-8 md:px-10 py-5 md:py-6 bg-white text-black text-sm md:text-base font-black tracking-[0.2em] uppercase rounded-full hover:scale-105 transition-all"
              >
                SKONTAKTUJ SIĘ TERAZ <ArrowRight size={24} />
              </a>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none select-none">
            <div className="text-[10rem] md:text-[20rem] font-black flex gap-20 animate-[marquee_20s_linear_infinite] whitespace-nowrap text-zinc-400">
              MINEL MINEL MINEL MINEL MINEL MINEL MINEL MINEL MINEL MINEL MINEL
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer id="footer" className="bg-white border-t border-zinc-100 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-24">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-3 mb-8">
                <img src={LOGO_URL} alt="Logo" className="h-10 w-10 object-contain" />
                <span className="text-2xl font-black tracking-tighter">MINEL</span>
              </div>
              <p className="text-zinc-500 text-sm max-w-sm leading-relaxed">
                Najlepsza hurtownia fryzjerska w regionie. Dostarczamy nie tylko produkty, ale również wiedzę i wsparcie dla Twojego biznesu.
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase mb-8">Nawigacja</h4>
              <ul className="space-y-4 text-sm font-medium uppercase tracking-widest text-zinc-400">
                <li><a href="#produkty" className="hover:text-black transition-colors">Produkty</a></li>
                <li><a href="#informacje" className="hover:text-black transition-colors">O Nas</a></li>
                <li><a href="#lokalizacja" className="hover:text-black transition-colors">Lokalizacja</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase mb-8">Legal</h4>
              <ul className="space-y-4 text-sm font-medium uppercase tracking-widest text-zinc-400">
                <li><a href="#" className="hover:text-black transition-colors">Prywatność</a></li>
                <li><a href="https://www.facebook.com/hurtownia.minel" target="_blank" className="hover:text-black transition-colors flex items-center gap-2">Facebook <ExternalLink size={14} /></a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">
              © {new Date().getFullYear()} Hurtownia Fryzjerska Minel. All rights reserved.
            </div>
            <div className="flex gap-8 text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-400">
              <span>ul. 1 Maja 19, 49-305 Brzeg</span>
              <span>Made with Precision</span>
            </div>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
