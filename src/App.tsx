import React, { useState, useEffect } from "react";
import { Terminal, Leaf, Info, HelpCircle, MapPin, Mail, ChevronLeft, ChevronRight, FileText, CheckCircle, Compass, List, BookOpen, AlertCircle, ShoppingBag, Eye, EyeOff, LayoutTemplate, Map, Ship, Menu, X, ShoppingCart } from "lucide-react";
import { PremiumPages, PageID, PAGES_BLUEPRINTS } from "./components/PremiumPages";
import { motion, AnimatePresence } from "motion/react";

const ANNOUNCEMENTS = [
  {
    text: "WORLDWIDE AIR DISPATCH — DIRECT FROM THE JAFFNA PENINSULA ORIGIN BY DHL/FEDEX EXPRESS CARGO",
    tag: "LOGISTICS",
  },
  {
    text: "100% PURE BOTANICALS — CULTIVATED IN POROUS ALKALINE MIOCENE LIMESTONE SOILS FOR POTENT TRACE MINERALS",
    tag: "TERROIR",
  },
  {
    text: "EXQUISITE GLASS VESSEL PROTECTION — HOUSED IN THICK AMBER APOTHECARY GLASS TO LOCK POTENCY",
    tag: "PRESERVATION",
  },
  {
    text: "CERTIFIED LABORATORY PURITY — INDEPENDENTLY TESTED TO ENSURE ZERO EXTRACTS, ADDITIVES, OR FILLERS",
    tag: "VERIFIED",
  },
  {
    text: "TRADITIONAL SHADE DEHYDRATION — SLOW-DRIED UNDER 38°C TO SHIELD SENSITIVE ACTIVE GREEN ENZYMES",
    tag: "ARTISAN",
  },
  {
    text: "REGENERATIVE COMMUNITY FORESTRY — SUPPORTING DIRECT TRADE CO-OP GROWERS ACROSS NORTHERN SRI LANKA",
    tag: "COMMUNITY",
  }
];

export default function App() {
  const [activePage, setActivePage] = useState<PageID>("home");
  const [showBlueprintPane, setShowBlueprintPane] = useState(false);
  const [showSitemapModal, setShowSitemapModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simulation log to track checkout and form events
  const [simulationLogs, setSimulationLogs] = useState<string[]>([]);
  const [showLogsToast, setShowLogsToast] = useState(false);

  // Rotating index for announcements
  const [announcementIndex, setAnnouncementIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSimulatedFormSubmit = (message: string) => {
    setSimulationLogs((prev) => [
      `[${new Date().toLocaleTimeString()}] ${message.trim()}`,
      ...prev,
    ]);
    setShowLogsToast(true);
    // Auto collapse after a few seconds
    setTimeout(() => {
      setShowLogsToast(false);
    }, 8000);
  };

  const currentBlueprint = PAGES_BLUEPRINTS[activePage];

  return (
    <div className="font-sans text-[#1A1A1A] bg-[#FDFCFB] min-h-screen flex flex-col selection:bg-[#C19A6B]/30 select-none">
      
      {/* 1. THIN ANNOUNCEMENT BAR (Premium rotating items with animation) */}
      <div className="bg-[#2D4635] text-[#E5E2DA]/90 px-4 py-2 border-b border-[#E5E2DA]/10 flex items-center justify-between select-none font-mono text-[9px] tracking-[0.12em] z-45 relative font-medium min-h-[36px] overflow-hidden">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          
          {/* Previous Button */}
          <button 
            id="announcement-prev-btn"
            onClick={() => setAnnouncementIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)}
            className="hover:text-white p-1 transition-colors hidden sm:block cursor-pointer outline-none"
            title="Previous Announcement"
          >
            <ChevronLeft size={11} className="stroke-[2.5]" />
          </button>

          {/* Animating Announcement Area */}
          <div className="flex-1 flex justify-center items-center h-full relative overflow-hidden px-2 py-0.5 min-h-[20px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={announcementIndex}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="flex items-center gap-2.5 text-center leading-normal justify-center"
              >
                <span className="bg-[#C19A6B] text-stone-900 border border-[#C19A6B] px-1.5 py-0.2 text-[8px] uppercase font-bold rounded-[2px] tracking-[0.08em] shrink-0">
                  {ANNOUNCEMENTS[announcementIndex].tag}
                </span>
                <span className="text-center truncate max-w-[240px] xs:max-w-[320px] sm:max-w-[550px] md:max-w-[700px] lg:max-w-[900px] text-[9.5px]">
                  {ANNOUNCEMENTS[announcementIndex].text}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Next Button */}
          <button 
            id="announcement-next-btn"
            onClick={() => setAnnouncementIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
            className="hover:text-white p-1 transition-colors hidden sm:block cursor-pointer outline-none"
            title="Next Announcement"
          >
            <ChevronRight size={11} className="stroke-[2.5]" />
          </button>

        </div>
      </div>

      {/* 3. EXPANDABLE BLUEPRINT BLUEPRINT PANE */}
      {showBlueprintPane && (
        <div className="bg-[#FDFCFB] border-b border-[#E5E2DA] p-5 sm:p-6 animate-fade-in space-y-4">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 pb-2">
            
            {/* Goal Card */}
            <div className="md:col-span-4 p-4.5 bg-[#2D4635]/5 border border-[#2D4635]/15 space-y-2">
              <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Page Strategic Goal</span>
              <h4 className="font-serif text-[#2D4635] font-bold text-sm">{currentBlueprint.title} Objective</h4>
              <p className="text-xs text-[#52504A] leading-relaxed">{currentBlueprint.goal}</p>
            </div>

            {/* Headline and Blocks Column */}
            <div className="md:col-span-5 space-y-3 text-xs">
              <div>
                <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Suggested Headlines</span>
                <ul className="list-disc pl-4 space-y-1 mt-1 text-[#52504A]">
                  {currentBlueprint.headlineIdeas.map((h, i) => (
                    <li key={i}>"{h}"</li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-[#E5E2DA] pt-2">
                <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Recommended Content Blocks</span>
                <div className="grid grid-cols-1 gap-1 mt-1">
                  {currentBlueprint.contentBlocks.map((b, i) => (
                    <div key={i} className="text-[#52504A]">• {b}</div>
                  ))}
                </div>
              </div>
            </div>

            {/* Structure & CTA info */}
            <div className="md:col-span-3 space-y-3.5 text-xs">
              <div>
                <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Recommended CTAs</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {currentBlueprint.ctas.map((c, i) => (
                    <span key={i} className="bg-stone-100 border border-stone-200 text-stone-700 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wide">
                      ✦ {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-[#E5E2DA] pt-2">
                <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Internal Blueprints</span>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {currentBlueprint.internalLinks.map((l, i) => (
                    <button
                      key={i}
                      onClick={() => setActivePage(l.to)}
                      className="bg-[#2D4635] text-white hover:bg-[#C19A6B] px-2 py-0.5 text-[9px] tracking-widest font-mono uppercase transition-colors font-bold cursor-pointer"
                    >
                      Go to {l.label} 
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
          <div className="max-w-7xl mx-auto border-t border-[#E5E2DA] pt-2.5 text-center">
            <span className="text-[9px] font-mono text-[#8C887D]">
              *Each page layout mirrors real e-commerce standards, omitting faux trust badges or disease-treatment claims.
            </span>
          </div>
        </div>
      )}

      {/* 4. ACTIVE WELLNESS BOUTIQUE HEADER */}
      <header className="sticky top-0 z-40 bg-[#FDFCFB]/95 backdrop-blur-md border-b border-[#E5E2DA] select-none shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 md:py-6 flex justify-between items-center gap-4">
          
          {/* Brand Logo Identity: Clickable and linked to the home layout */}
          <button
            onClick={() => {
              setActivePage("home");
              setMobileMenuOpen(false);
              window.scrollTo(0, 0);
            }}
            className="flex items-center gap-3.5 transition-transform hover:scale-[1.005] text-left cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-none bg-[#2D4635] flex items-center justify-center text-white border border-[#C19A6B]/20 shrink-0 transition-colors group-hover:bg-[#1a2c1f]">
              <Leaf size={18} className="stroke-[2] text-[#C19A6B]" />
            </div>
            <div>
              <span className="font-serif text-[16px] font-bold tracking-[0.08em] text-[#2D4635] block leading-none">MORVICA</span>
              <span className="text-[7.5px] font-mono tracking-[0.08em] text-[#C19A6B] uppercase font-bold mt-1 block">Premium moringa leaf powder from jaffna</span>
            </div>
          </button>

          {/* Minimalist Horizontal Top Navigation (Low contrast, uppercase tracking) */}
          <nav className="hidden md:flex items-center gap-x-8 text-[11px] font-mono uppercase tracking-[0.15em] text-stone-500 font-medium">
            <button
              onClick={() => { setActivePage("shop"); }}
              className={`pb-1 transition-all duration-200 cursor-pointer ${
                activePage === "shop" 
                  ? "text-[#2D4635] font-bold border-b border-[#C19A6B]" 
                  : "hover:text-[#2D4635] border-b border-transparent hover:border-stone-300"
              }`}
            >
              Shop
            </button>
            <button
              onClick={() => { setActivePage("about"); }}
              className={`pb-1 transition-all duration-200 cursor-pointer ${
                activePage === "about" 
                  ? "text-[#2D4635] font-bold border-b border-[#C19A6B]" 
                  : "hover:text-[#2D4635] border-b border-transparent hover:border-stone-300"
              }`}
            >
              About
            </button>
            <button
              onClick={() => { setActivePage("faq"); }}
              className={`pb-1 transition-all duration-200 cursor-pointer ${
                activePage === "faq" 
                  ? "text-[#2D4635] font-bold border-b border-[#C19A6B]" 
                  : "hover:text-[#2D4635] border-b border-transparent hover:border-stone-300"
              }`}
            >
              FAQ
            </button>
            <button
              onClick={() => { setActivePage("contact"); }}
              className={`pb-1 transition-all duration-200 cursor-pointer ${
                activePage === "contact" 
                  ? "text-[#2D4635] font-bold border-b border-[#C19A6B]" 
                  : "hover:text-[#2D4635] border-b border-transparent hover:border-stone-300"
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Far Right Action & Indicators (Cart & Mobile trigger) */}
          <div className="flex items-center gap-4">
            
            {/* Simple, modern Cart Icon */}
            <button
              onClick={() => {
                setActivePage("shop");
                setMobileMenuOpen(false);
                window.scrollTo(0, 0);
                setTimeout(() => {
                  const el = document.getElementById("retail-simulator");
                  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                }, 300);
              }}
              className="relative p-2.5 text-[#52504A] hover:text-[#2D4635] transition-colors duration-200 cursor-pointer flex items-center justify-center gap-1.5"
              title="Cart / Shop Checkout"
              id="cart-icon-btn"
            >
              <ShoppingCart size={18} className="stroke-[1.8] text-stone-600 hover:text-[#2D4635] transition-colors" />
              <span className="hidden sm:inline font-mono text-[9px] tracking-widest uppercase font-bold text-stone-500">Cart</span>
              {/* Subtle badge indicating transaction item */}
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#C19A6B]"></span>
            </button>

            {/* Mobile Hamburger menu */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#52504A] hover:text-[#2D4635] transition-colors duration-200 cursor-pointer flex items-center justify-center"
              aria-label="Toggle navigation menu"
              id="mobile-menu-trigger"
            >
              {mobileMenuOpen ? <X size={20} className="stroke-[1.8] text-[#2D4635]" /> : <Menu size={20} className="stroke-[1.8]" />}
            </button>
          </div>

        </div>

        {/* Minimal Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E5E2DA] bg-[#FDFCFB] animate-fade-in divide-y divide-[#E5E2DA] select-none">
            <div className="px-6 py-5 flex flex-col gap-4 font-mono text-xs uppercase tracking-[0.15em] text-stone-500">
              <button
                onClick={() => {
                  setActivePage("shop");
                  setMobileMenuOpen(false);
                  window.scrollTo(0, 0);
                }}
                className={`py-1 text-left transition-colors ${activePage === "shop" ? "text-[#2D4635] font-bold" : "hover:text-[#2D4635]"}`}
              >
                ✦ Shop Packs / Cart
              </button>
              <button
                onClick={() => {
                  setActivePage("about");
                  setMobileMenuOpen(false);
                  window.scrollTo(0, 0);
                }}
                className={`py-1 text-left transition-colors ${activePage === "about" ? "text-[#2D4635] font-bold" : "hover:text-[#2D4635]"}`}
              >
                ✦ About
              </button>
              <button
                onClick={() => {
                  setActivePage("faq");
                  setMobileMenuOpen(false);
                  window.scrollTo(0, 0);
                }}
                className={`py-1 text-left transition-colors ${activePage === "faq" ? "text-[#2D4635] font-bold" : "hover:text-[#2D4635]"}`}
              >
                ✦ FAQ
              </button>
              <button
                onClick={() => {
                  setActivePage("contact");
                  setMobileMenuOpen(false);
                  window.scrollTo(0, 0);
                }}
                className={`py-1 text-left transition-colors ${activePage === "contact" ? "text-[#2D4635] font-bold" : "hover:text-[#2D4635]"}`}
              >
                ✦ Contact
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 5. PRIMARY MASTER WORKSPACE */}
      <div className="flex-1 bg-[#FDFCFB]">
        <PremiumPages
          activePage={activePage}
          setActivePage={(p) => {
            setActivePage(p);
            window.scrollTo(0, 0);
          }}
          onFormSubmit={handleSimulatedFormSubmit}
        />
      </div>

      {/* 6. GLOBAL RECLAMATION FOOTER & LEGAL links (No fake trust badges) */}
      <footer className="bg-stone-900 text-stone-300 border-t border-stone-800 pt-16 pb-12 select-none">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-4 gap-10 leading-relaxed text-xs">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-none bg-[#C19A6B] flex items-center justify-center text-stone-950 font-bold shrink-0">
                <Leaf size={14} />
              </div>
              <div>
                <span className="font-serif text-slate-100 font-bold uppercase tracking-wider block text-xs">Morvica</span>
                <span className="text-[8px] font-mono text-[#C19A6B] uppercase font-bold mt-0.5 block tracking-widest">Premium moringa leaf powder from jaffna</span>
              </div>
            </div>
            <p className="text-stone-400 text-[11px] leading-relaxed">
              Committed strictly to natural slow shade-drying and chemical-free handpicking standard in Northern Sri Lanka. Exporting pure premium botanicals globally since 2024.
            </p>
          </div>

          {/* Sitemap navigation categories */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase font-black tracking-widest block border-b border-stone-800 pb-1">
              B2C Sitemap Directory
            </span>
            <div className="grid grid-cols-2 gap-2 text-[11px] text-stone-400">
              <button onClick={() => { setActivePage("home"); }} className="text-left hover:text-white transition-colors cursor-pointer">1. Home Page</button>
              <button onClick={() => { setActivePage("shop"); }} className="text-left hover:text-white transition-colors cursor-pointer">2. Shop Boutique</button>
              <button onClick={() => { setActivePage("product"); window.scrollTo(0,0); }} className="text-left hover:text-white transition-colors cursor-pointer">3. Product Specs</button>
              <button onClick={() => { setActivePage("use"); }} className="text-left hover:text-white transition-colors cursor-pointer">4. How to Use</button>
              <button onClick={() => { setActivePage("recipes"); window.scrollTo(0,0); }} className="text-left hover:text-white transition-colors cursor-pointer">5. Recipes Page</button>
              <button onClick={() => { setActivePage("about"); }} className="text-left hover:text-white transition-colors cursor-pointer">6. Sourcing Story</button>
              <button onClick={() => { setActivePage("faq"); }} className="text-left hover:text-white transition-colors cursor-pointer">7. FAQ Support</button>
              <button onClick={() => { setActivePage("shipping"); }} className="text-left hover:text-white transition-colors cursor-pointer">8. Shipping Terms</button>
              <button onClick={() => { setActivePage("contact"); }} className="text-left hover:text-white transition-colors cursor-pointer">9. Support Contact</button>
            </div>
          </div>

          {/* Compliance & legal pages requested by user instructions */}
          <div className="space-y-3">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase font-black tracking-widest block border-b border-stone-800 pb-1">
              Legal Compliance
            </span>
            <div className="flex flex-col gap-2 text-[11px] text-stone-400">
              <button onClick={() => { setActivePage("privacy"); window.scrollTo(0,0); }} className="text-left hover:text-white transition-colors cursor-pointer">10. Privacy Policy Guidelines</button>
              <button onClick={() => { setActivePage("terms"); window.scrollTo(0,0); }} className="text-left hover:text-white transition-colors cursor-pointer">11. Terms & Sale Conditions</button>
              <button onClick={() => { setActivePage("returns"); window.scrollTo(0,0); }} className="text-left hover:text-white transition-colors cursor-pointer">12. Returns & Food Sanitaries</button>
            </div>
          </div>

          {/* Freight notice */}
          <div className="space-y-3 bg-stone-950 p-4 border border-stone-800">
            <span className="text-[9px] font-mono text-amber-500 uppercase font-black tracking-widest block">
              International Freight Notice
            </span>
            <p className="text-[10px] text-stone-400 leading-relaxed">
              Global logistics run exclusively via commercial air (DHL and FedEx Express priority paths). <strong className="text-stone-200 font-semibold">Carriage costs are paid by the buyer at checkout.</strong> Any localized border customs taxes or tariffs assessed at destination checkpoints are the sole financial responsibility of the importing consumer.
            </p>
          </div>

        </div>

        {/* Advisory footers */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 border-t border-stone-800 mt-12 pt-8 text-center space-y-4">
          <p className="text-[10px] text-stone-500 max-w-2xl mx-auto leading-relaxed">
            *Agricultural Advisory Statement: Moringa Oleifera leaf powder is an ancient, nutrient-dense culinary plant garnish. Information on this website is for educational reference. It is not intended to diagnose, treat, prevent, or cure any clinical health conditions.
          </p>
          <p className="text-[10px] font-mono text-stone-600 font-bold tracking-widest uppercase">
            © 2026 MORVICA. ALL TRANSACTIONS PROCESSED SECURELY IN USD.
          </p>
        </div>
      </footer>

      {/* 7. INTERACTIVE SITEMAP MODAL VIEW (Shows Sitemap and fully details Navigation Structure and Footer) */}
      {showSitemapModal && (
        <div className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in select-none">
          <div className="bg-white border-2 border-stone-900 w-full max-w-2xl p-6 md:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            
            <div className="flex justify-between items-start border-b border-stone-200 pb-3">
              <div>
                <span className="text-[10px] font-mono text-[#C19A6B] uppercase font-bold tracking-[0.16em] block">JAFFNA STRATEGY KIT</span>
                <h3 className="text-2xl font-serif text-[#2D4635] font-normal">B2C Sitemap & Architecture Spec</h3>
              </div>
              <button
                onClick={() => setShowSitemapModal(false)}
                className="w-8 h-8 bg-stone-100 hover:bg-stone-200 text-stone-700 flex items-center justify-center font-bold text-lg border border-stone-200 cursor-pointer"
              >
                ×
              </button>
            </div>

            <div className="space-y-4 text-xs text-stone-600 leading-relaxed">
              
              {/* Sitemap list */}
              <div>
                <h4 className="font-mono text-[10px] uppercase font-bold text-stone-800 tracking-wider">1. The Complete B2C Sitemap (12 Pages)</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 bg-stone-50 p-4.5 border border-stone-200">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("home"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 1: Home (Trust & Terroir)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("shop"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 2: Shop Boutique (Cart & Sizes)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("product"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 3: Product Specs (Purity, Mesh)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("use"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 4: How to Use (Dosing System)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("recipes"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 5: Recipes / Ideas (Culinary Cards)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("about"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 6: About Us (Soil, Terroir Story)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("faq"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 7: FAQ (8 Core Questions)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("shipping"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 8: Shipping (Air Priority, Customs)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#C19A6B]" />
                    <button onClick={() => { setActivePage("contact"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-[#2D4635] cursor-pointer">Page 9: Contact (Support, WhatsApp)</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                    <button onClick={() => { setActivePage("privacy"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-stone-700 cursor-pointer">Page 10: Privacy Policy</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                    <button onClick={() => { setActivePage("terms"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-stone-700 cursor-pointer">Page 11: Terms & Conditions</button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-400" />
                    <button onClick={() => { setActivePage("returns"); setShowSitemapModal(false); window.scrollTo(0,0); }} className="hover:underline font-bold text-stone-700 cursor-pointer">Page 12: Returns (Sanitary Safety)</button>
                  </div>
                </div>
              </div>

              {/* Navigation Structure */}
              <div className="border-t border-stone-200 pt-4">
                <h4 className="font-mono text-[10px] uppercase font-bold text-stone-800 tracking-wider">2. Navigation Architecture</h4>
                <p className="mt-1">
                  Our system maintains a single-header top panel routing between all 9 primary user-facing views in one elegant tap. Mobile layouts scale dynamically with auto-wrapping options.
                </p>
              </div>

              {/* Footer specs */}
              <div className="border-t border-stone-200 pt-4">
                <h4 className="font-mono text-[10px] uppercase font-bold text-stone-800 tracking-wider">3. Footer Columns Structure</h4>
                <p className="mt-1">
                  The footer includes: Col 1: Brand Trust Summary; Col 2: Interactive B2C Sitemap Directory (Direct hyperlinks to each page); Col 3: Compliance (Privacy, Terms, Returns links); Col 4: Air Freight & Customs Policy highlights.
                </p>
              </div>

            </div>

            <div className="pt-4 border-t border-stone-200 flex justify-between items-center text-[10px] font-mono text-stone-500">
              <span>✦ Status: Live Prototype Ready</span>
              <button
                onClick={() => setShowSitemapModal(false)}
                className="bg-[#2D4635] text-[#C19A6B] hover:text-white px-4 py-2 uppercase font-mono font-bold cursor-pointer"
              >
                Close Spec Sheet
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Floating simulated notification log drawer */}
      {showLogsToast && (
        <div className="fixed bottom-6 right-6 w-80 max-w-sm bg-stone-900 border border-stone-800 p-4.5 shadow-2xl z-50 animate-fade-in space-y-2 font-mono text-xs max-h-[300px] overflow-y-auto">
          <div className="flex justify-between items-center border-b border-stone-800 pb-2">
            <span className="text-amber-400 uppercase tracking-wider font-bold text-[10px] flex items-center gap-1">
              <Terminal size={12} /> Inquiry Registered
            </span>
            <button
              onClick={() => setShowLogsToast(false)}
              className="text-stone-500 hover:text-white font-bold text-sm cursor-pointer"
            >
              ×
            </button>
          </div>
          {simulationLogs.map((log, idx) => (
            <div key={idx} className="bg-stone-950 p-2 rounded border border-stone-800 leading-normal text-[10px] text-stone-300">
              <pre className="whitespace-pre-wrap">{log}</pre>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
