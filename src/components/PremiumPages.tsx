import React, { useState } from "react";
import { Leaf, Award, MapPin, Compass, ShieldAlert, Sparkles, ChevronRight, HelpCircle, Mail, MessageSquare, ShieldCheck, PlaneTakeoff, Info, FileText, CheckCircle, Search, Clock, ArrowRight, Shield, Heart, ShoppingCart, Sliders, Coffee, Soup, BookOpen, Utensils, Filter, Check, Activity } from "lucide-react";
import RetailCartSimulator from "./RetailCartSimulator";
import { BRAND_COPYDECK } from "../data/copydeck";

// Define Page IDs
export type PageID =
  | "home"
  | "shop"
  | "product"
  | "use"
  | "recipes"
  | "about"
  | "faq"
  | "shipping"
  | "contact"
  | "privacy"
  | "terms"
  | "returns";

interface PageMeta {
  id: PageID;
  title: string;
  goal: string;
  headlineIdeas: string[];
  structure: string[];
  contentBlocks: string[];
  ctas: string[];
  internalLinks: { label: string; to: PageID }[];
}

export const PAGES_BLUEPRINTS: Record<PageID, PageMeta> = {
  home: {
    id: "home",
    title: "Home Page",
    goal: "Build raw trust, spotlight the authentic single-origin heritage of Jaffna, Sri Lanka, and direct visitors smoothly into the e-commerce purchase flow and everyday culinary guides without making unverified certified or medical promises.",
    headlineIdeas: [
      "The Purest Botanical Standard in Single-Origin Moringa",
      "Direct from the Ancient, Limestone-Rich Terrors of Jaffna to Your Table"
    ],
    structure: [
      "Value Bar & Banner Header",
      "Hero Presentation Block",
      "Trust & Botanical Purity Contrast Grid",
      "Aesthetic Terroir Gallery Spotlight",
      "Featured Products Quick Sizer",
      "Dual Navigation Guide Cards (Culinary vs Purchase Channels)",
      "Advisory FDA Footer"
    ],
    contentBlocks: [
      "Pure Sri Lankan origin storytelling (zero-fillers, zero-additives)",
      "The contrast between low-quality machine dehydrated commodity powders and our 38°C solar-shade dried standard",
      "B2C global air delivery highlights (buyer paid, customs warning)",
      "Structured spec blocks (moisture, mesh density, single ingredient)"
    ],
    ctas: [
      "Order Premium Vessel (Link to Shop)",
      "Explore Culinary Guides (Link to How to Use)"
    ],
    internalLinks: [
      { label: "Purchase Vessels", to: "shop" },
      { label: "Learn Daily Usage", to: "use" },
      { label: "Our Story", to: "about" }
    ]
  },
  shop: {
    id: "shop",
    title: "Shop (Premium Sizing)",
    goal: "Provide a frictionless e-commerce transaction experience, allowing users to select their ideal glass vessel size (100g, 500g, 1kg) and receive dynamic billing transparently containing air carrier costs.",
    headlineIdeas: [
      "Select Your Premium Vessel Sizing",
      "Air-Shipped Directly to Your Kitchen in USD"
    ],
    structure: [
      "Dynamic Order Setup Cards",
      "Quantity Bundle Discounts Notification Panel",
      "Air Freight Delivery Selector & dynamic transit estimates",
      "Transparent Billing Invoice with coupon box",
      "Interactive checkout completion feedback"
    ],
    contentBlocks: [
      "pack size options: 100g (starter), 500g (practical), 1kg (best value)",
      "Currency: USD strictly, with real invoice math",
      "Dynamic air logistics costs paid by the buyer",
      "Warning about destination customs and import duties"
    ],
    ctas: [
      "Order for Air Shipping",
      "View International Transit Terms (Link to Shipping)"
    ],
    internalLinks: [
      { label: "Detailed Product Specs", to: "product" },
      { label: "Review Shipping & Customs", to: "shipping" },
      { label: "Returns Safety Guidelines", to: "returns" }
    ]
  },
  product: {
    id: "product",
    title: "Product Specifications",
    goal: "Detail the specific physical, chemical, and botanical standards maintaining our single-origin moringa leaves to establish absolute consumer safety on a pure whole-food level.",
    headlineIdeas: [
      "Pure Peninsula Standard: 100% Moringa Leaf Powder",
      "Micro-Milled Purity & Traceable Chemical Clearances"
    ],
    structure: [
      "Close-up Spec Comparison Table",
      "Official Physical & Botanical Standards Card",
      "Purity Lab Audit Checklist (Heavy Metals Undetected)",
      "Suggested Serving Guidelines",
      "Interactive Sensory reviews"
    ],
    contentBlocks: [
      "Single Ingredient Verification: 100% Moringa Oleifera Leaf",
      "Mesh Quality rating: 120-mesh matrix for optimal stir solubility",
      "Heavy metal levels: Arsenic < 0.2ppm, Lead < 0.25ppm (perfectly cleared)",
      "Exclusion of pesticide-free claims and synthetic medical promises"
    ],
    ctas: [
      "Configure Premium Pack Size (Link to Shop)",
      "Browse Recipes Ideas (Link to Recipes)"
    ],
    internalLinks: [
      { label: "Go to Shop Checkout", to: "shop" },
      { label: "Everyday Cooking Ideas", to: "recipes" },
      { label: "Terms of Compliance", to: "terms" }
    ]
  },
  use: {
    id: "use",
    title: "How to Use Guide",
    goal: "Educate beginners and veterans alike on starting conservatively with simple whole-food green powder, minimizing digestive surprises while maximizing safe, pleasant culinary integration.",
    headlineIdeas: [
      "Everyday Ritology: How to Use Moringa Powder Safely",
      "A Simple Progressive Guide for Daily Botanical Integration"
    ],
    structure: [
      "Beginner Progressive Dosage System",
      "Crucial Temperature Rules (Keep below 80°C to protect delicate enzymes)",
      "Pantry Storage & Seal guide",
      "Practical Advice on Taste adaptation"
    ],
    contentBlocks: [
      "Start with small amount: Only 1/4 to 1/2 of a teaspoon per day",
      "Gradual adjustment: transition up to 1 teaspoon as your palate adjusts",
      "Avoid boiling water directly to protect heat-sensitive micronutrients",
      "Practical parameters: Keep sealed, clear of sunlight, dry cupboard"
    ],
    ctas: [
      "Calculate Your Starter Pack (Link to Shop)",
      "Explore 6 Simple Recipe Layouts (Link to Recipes)"
    ],
    internalLinks: [
      { label: "Select Vessel Size", to: "shop" },
      { label: "View Culinary Recipes", to: "recipes" },
      { label: "Browse Common FAQs", to: "faq" }
    ]
  },
  recipes: {
    id: "recipes",
    title: "Recipe Ideas",
    goal: "Provide 6 easy, practical culinary recipe cards to prove moringa leaf powder can seamlessly fit into common morning beverages and daily hot meals without hassle.",
    headlineIdeas: [
      "6 Everyday Recipes: Simple Kitchen Add-ins",
      "Nourishing Green Dishes Made Practical"
    ],
    structure: [
      "Introduction to 120-mesh Solubility",
      "6-Card Recipes Visual Grid",
      "Stir-in Timing advice (always add during the final cooking minute)",
      "Direct Back-to-Shop conversion CTA"
    ],
    contentBlocks: [
      "Morning Smoothie: sweet banana, green apple, spinach, and oat milk",
      "Warm Moringa Tea: warm water under boiling, honey, lemon splash",
      "Savory Soup Add-In: whisked into lentil dhal, vegetable broths",
      "Creamy Yogurt Mix: plain Greek yogurt topped with raw almonds",
      "Breakfast Oats Garnish: sprinkled over steel-cut porridge bowls",
      "Curries & Dressings: olive oil vinaigrette or coconut curries"
    ],
    ctas: [
      "Order Pure Garnish Pack (Link to Shop)",
      "Read Taste Profile Details (Link to About)"
    ],
    internalLinks: [
      { label: "Go to Shop Sizer", to: "shop" },
      { label: "Read Progressive Doses", to: "use" },
      { label: "Learn About Terroir", to: "about" }
    ]
  },
  about: {
    id: "about",
    title: "About Us (Terroir)",
    goal: "Share our authentic single-origin origin stories inside northern Sri Lanka, spotlighting the unique crimson limestone peninsula soils and hand-picking cycles.",
    headlineIdeas: [
      "Grown in the Ancient Peninsula Winds of Jaffna",
      "Pure Single-Origin Botanical Integrity from Sri Lanka"
    ],
    structure: [
      "History of the Jaffna Limestone Plain",
      "The Dawn-Harvest Stewardship commitment",
      "Our Processing Unit Protocols (HACCP & ISO standards alignment)",
      "Consumer transparency pledge (pure direct-to-consumer delivery)"
    ],
    contentBlocks: [
      "Single-Origin: Dry zone peninsula orchards, Jaffna, Sri Lanka",
      "Limestone factor: minerals absorbed by taproots naturally",
      "Strict avoidance of fake heritage claims and unverified certified labels",
      "Dignified cultivation and clean community trade transparency"
    ],
    ctas: [
      "Browse Our Retail Pack Sizes (Link to Shop)",
      "Contact Support Team (Link to Contact)"
    ],
    internalLinks: [
      { label: "View Shop Packs", to: "shop" },
      { label: "Read Physical Specs", to: "product" },
      { label: "Contact Sri Lankan Desk", to: "contact" }
    ]
  },
  faq: {
    id: "faq",
    title: "FAQ Desk",
    goal: "Pre-empt customer friction by offering robust, highly searchable, honest, and direct answers regarding product usage, dosage, taste, air shipping costs, customs, and care.",
    headlineIdeas: [
      "Clear, Honest Answers for Mindful Consumers",
      "Frequently Asked Questions Support Desk"
    ],
    structure: [
      "Search and Filter Panel",
      "FAQ Category Quick Toggles",
      "Expandable Accordion Cards",
      "Logistics Trouble Form placeholder info"
    ],
    contentBlocks: [
      "8 distinct consumer questions answered directly and safely",
      "How do I use it? (Stir in smoothies, tea, soup, oats)",
      "How much do I start with? (Small 1/4 to 1/2 tsp amount)",
      "What is the taste? (Matche-like, earthy herbal finished)",
      "Can I use it every day? (Yes, pure dietary herb safety)",
      "Do you ship worldwide? (Yes, via express air carriers)",
      "Who pays shipping? (Paid strictly by the buyer, computed at checkout)",
      "How to store? (Sealed in premium glass jars in cool dry cupboard)"
    ],
    ctas: [
      "Send a Logistics Inquiry (Link to Contact)",
      "Browse Transit Limits (Link to Shipping)"
    ],
    internalLinks: [
      { label: "Contact Us Direct", to: "contact" },
      { label: "Detailed Shipping Info", to: "shipping" },
      { label: "Sanitary Return Policy", to: "returns" }
    ]
  },
  shipping: {
    id: "shipping",
    title: "Shipping & Delivery",
    goal: "Prevent destination friction by outlining realistic air cargo shipping timelines, confirming buyer-paid freight rules, and warning about regional customs/VAT duty requirements.",
    headlineIdeas: [
      "Expedited Worldwide Air Priority Cargo",
      "Transparent Dispatch Policies & Customs Regulations"
    ],
    structure: [
      "Expedited Carriers info grid (DHL, FedEx)",
      "Clear Buyer-Paid Shipping Statement",
      "Destination Customs Duties & Local Fees Notice",
      "Real-time Tracking guide details"
    ],
    contentBlocks: [
      "Delivery standard: Express air shipping from Sri Lanka to major countries under 3 to 5 days",
      "Shipping cost: Exclusively computed based on pack weight and paid in full by the buyer",
      "Duty notice: Customs, handling, import taxes vary by border and are the sole responsibility of the buyer",
      "Secure packing: Triple-layer foil barrier sealed to secure moisture blocks during flight changes"
    ],
    ctas: [
      "Select Pack and Calculate Shipping (Link to Shop)",
      "View Terms of Use (Link to Terms)"
    ],
    internalLinks: [
      { label: "Calculate Live Shipping", to: "shop" },
      { label: "Read Our Terms", to: "terms" },
      { label: "Filing Damaged consigments", to: "returns" }
    ]
  },
  contact: {
    id: "contact",
    title: "Contact Us",
    goal: "Offer a secure and simple channel to register consumer inquiry tickets, view physical support locations, and access direct WhatsApp messaging support.",
    headlineIdeas: [
      "We Are Here to Assist Your Wellness Journey",
      "Connect with Our Colombo & Jaffna Stewardship Team"
    ],
    structure: [
      "Digital Logistics Support Ticket Form",
      "WhatsApp Hotline Direct button",
      "Physical Office Mapping Details",
      "Response wait guidelines (under 12 hours response guarantee)"
    ],
    contentBlocks: [
      "Support hotlines: Direct WhatsApp live coordinate +94 77 XXXXXXX",
      "Official mail address: support@jaffnamoringa.com",
      "Physical office coordinates: Wijerama Mawatha, Colombo 10, Sri Lanka",
      "Logistics message box feedback flow"
    ],
    ctas: [
      "Submit Message Box Ticket",
      "Open WhatsApp Support Line"
    ],
    internalLinks: [
      { label: "Frequently Answered FAQs", to: "faq" },
      { label: "Shipping Carrier Details", to: "shipping" },
      { label: "Refund and Safety Rules", to: "returns" }
    ]
  },
  privacy: {
    id: "privacy",
    title: "Privacy Policy",
    goal: "Build trust with compliance standards, verifying how customer information (delivery addresses, transaction logs, support emails) is stored and securely handled.",
    headlineIdeas: [
      "Privacy Standards & Compliant E-commerce Codes",
      "Protecting Customer Data & E-commerce Integrity"
    ],
    structure: [
      "Collection of Essential Checkout Data",
      "Payment Card Security Standard (Strict zero store policy)",
      "Strict third-party sharing prohibitions",
      "Cookie and Browser Storage Policies"
    ],
    contentBlocks: [
      "No selling of user email addresses, names, or locations",
      "Browser cookies are only used to maintain simulated shopping carts and select destinations",
      "Legal GDPR and CCPA alignments for digital data requests"
    ],
    ctas: [
      "Return to Shop Selection (Link to Shop)",
      "Review Shipping Rules (Link to Shipping)"
    ],
    internalLinks: [
      { label: "Shop Pouch Sizes", to: "shop" },
      { label: "Shipping Policy Info", to: "shipping" },
      { label: "Read Terms and Conditions", to: "terms" }
    ]
  },
  terms: {
    id: "terms",
    title: "Terms & Conditions",
    goal: "Safeguard international transactional procedures, establishing legally transparent user patterns for bulk/retail payments, customs clearances, and botanical use agreements.",
    headlineIdeas: [
      "Clear, Transparent Terms of Use and Sale",
      "International Purchase and Fulfillment Agreement"
    ],
    structure: [
      "Definitions of Single-Origin Purchase",
      "Currency & Safe Invoice Regulations (USD strictly)",
      "Buyer Customs and Tax responsibility agreements",
      "Purity lab duplicates verification policies"
    ],
    contentBlocks: [
      "All prices on the website are referenced strictly in USD currency",
      "Buyers formally assume all financial responsibilities for localized importing fees and customs duties during entry",
      "Product usage is advisory and does not replace medical diagnostics or doctor supervision"
    ],
    ctas: [
      "I Accept and Wish to Browse Shop (Link to Shop)",
      "View Sanitary Returns Limits (Link to Returns)"
    ],
    internalLinks: [
      { label: "View Retail Shop", to: "shop" },
      { label: "Returns Safety Guidelines", to: "returns" },
      { label: "Our Core Privacy Standards", to: "privacy" }
    ]
  },
  returns: {
    id: "returns",
    title: "Returns & Refund Policy",
    goal: "Maintain strict sanitary standards by outlining that open nutritional food glass jars cannot be returned for hygiene reasons, while providing immediate assistance for shipping damages.",
    headlineIdeas: [
      "Sanitary Safety & Product Return Policy",
      "Filing Damaged consigments & Safe Consignments"
    ],
    structure: [
      "Strict Dry Foods Sanitary Rule (No returns on opened botanicals)",
      "Shipping Damage Protection guidelines (3-day photographic proof window)",
      "Authorized return address details",
      "Simulated cancellation rules"
    ],
    contentBlocks: [
      "Hygiene standards prevent us from accepting returns on any opened or micro-mesh punctured glass container jars",
      "If your order arrives physically damaged or chipped by an air cargo carrier, email photographic evidence within 72 hours for an immediate free resupply",
      "Unopened glass vessels carry a 14-day return window, shipping paid by the buyer"
    ],
    ctas: [
      "Contact Support Desk (Link to Contact)",
      "Read FAQs for Quick Help (Link to FAQ)"
    ],
    internalLinks: [
      { label: "Contact Colombo Support", to: "contact" },
      { label: "Frequently Answered FAQs", to: "faq" },
      { label: "Terms of Use", to: "terms" }
    ]
  }
};

interface RenderPageProps {
  activePage: PageID;
  setActivePage: (page: PageID) => void;
  onFormSubmit: (msg: string) => void;
}

export function PremiumPages({ activePage, setActivePage, onFormSubmit }: RenderPageProps) {
  const [activeFaqCategory, setActiveFaqCategory] = useState<"all" | "retail" | "wholesale" | "sustainability">("all");
  const [searchFaqQuery, setSearchFaqQuery] = useState("");
  const [emailInquiry, setEmailInquiry] = useState("");
  const [messageInquiry, setMessageInquiry] = useState("");
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  // States for home page interactive widgets
  const [activeTerroirTab, setActiveTerroirTab] = useState<"soil" | "climate" | "shade">("soil");
  const [quickSizerPouch, setQuickSizerPouch] = useState<100 | 500 | 1000>(500);
  const [triggerCartAdd, setTriggerCartAdd] = useState<{ size: 100 | 500 | 1000; timestamp: number } | undefined>(undefined);

  // States for Specs & Recipes pages
  const [activeSpecDetailTab, setActiveSpecDetailTab] = useState<"heavy_metals" | "sensory" | "microbiology">("heavy_metals");
  const [sensoryAroma, setSensoryAroma] = useState<number>(85);
  const [sensoryTaste, setSensoryTaste] = useState<number>(75);
  const [sensoryTexture, setSensoryTexture] = useState<number>(90);

  // States for Interactive Personalized Dosage Planner
  const [dosageExperience, setDosageExperience] = useState<"novice" | "intermediate" | "connoisseur">("novice");
  const [dosageGoal, setDosageGoal] = useState<"morning_tea" | "blend" | "meal_garnish" | "post_workout">("morning_tea");
  const [dosageFlavor, setDosageFlavor] = useState<"pure_botanical" | "mild_masked">("mild_masked");

  // States for Recipes search and filter
  const [recipeCategory, setRecipeCategory] = useState<"all" | "drinks" | "bowls" | "savory" | "dressings">("all");
  const [recipeSearchQuery, setRecipeSearchQuery] = useState("");
  const [recipeCalculatorServings, setRecipeCalculatorServings] = useState(2);

  // Search filter implementation for FAQs
  const filteredFaqs = BRAND_COPYDECK.faqs.filter((faq) => {
    const matchesCategory = activeFaqCategory === "all" || faq.category === activeFaqCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchFaqQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchFaqQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleGeneralInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInquiry || !messageInquiry) return;
    onFormSubmit(`
      [GENERAL COURIER INQUIRY SUBMITTED]
      Email: ${emailInquiry}
      Message: ${messageInquiry}
    `);
    setInquirySubmitted(true);
  };  // Scroll management in consolidated landing page
  React.useEffect(() => {
    if (activePage && ["shop", "about", "faq", "contact", "use", "shipping"].includes(activePage)) {
      const timer = setTimeout(() => {
        const el = document.getElementById(activePage);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
      return () => clearTimeout(timer);
    } else if (activePage === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [activePage]);

  const isLandingPage = ["home", "shop", "use", "about", "faq", "shipping", "contact"].includes(activePage);

  /**
   * CONSOLIDATED MASTER LANDING PAGE
   */
  if (isLandingPage) {
    return (
      <div className="space-y-24 animate-fade-in pb-16">
        {/* SECTION 1: HERO VIEW */}
        <div className="relative overflow-hidden py-16 md:py-24 bg-[#F5F2ED]/40 border-b border-[#E5E2DA]">
          <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex items-center gap-1.5 bg-[#F5F2ED] border border-[#E5E2DA] text-[#2D4635] font-mono text-[10px] px-3.5 py-1.5 rounded-none uppercase tracking-[0.15em] font-bold">
                  <Sparkles size={11} className="text-[#C19A6B]" />
                  <span>Single-Origin Jaffna Peninsula Botanical</span>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-[54px] font-serif text-[#2D4635] tracking-tight leading-[1.1] font-normal">
                  The Purest Botanical Standard in Single-Origin Moringa
                </h1>
                <p className="text-[#52504A] text-base leading-relaxed max-w-2xl font-normal">
                  Slowly shade-dried at 38°C and micro-milled to preserve vital botanical nutrients. Hand-harvested straight from our single-origin limestone orchards in Sri Lanka to your cup.
                </p>

                {/* 4 Trust points */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg border-y border-[#E5E2DA] py-5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 bg-[#2D4635] text-[#C19A6B] flex items-center justify-center text-[10px] font-bold">✔</span>
                    <span className="text-xs font-mono uppercase tracking-wider text-stone-800 font-semibold">100% Moringa Oleifera</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 bg-[#2D4635] text-[#C19A6B] flex items-center justify-center text-[10px] font-bold">✔</span>
                    <span className="text-xs font-mono uppercase tracking-wider text-stone-800 font-semibold">No filler additives</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 bg-[#2D4635] text-[#C19A6B] flex items-center justify-center text-[10px] font-bold">✔</span>
                    <span className="text-xs font-mono uppercase tracking-wider text-stone-800 font-semibold">Grown in Jaffna, Sri Lanka</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-4 h-4 bg-[#2D4635] text-[#C19A6B] flex items-center justify-center text-[10px] font-bold">✔</span>
                    <span className="text-xs font-mono uppercase tracking-wider text-stone-800 font-semibold">Ships by Air Cargo</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    onClick={() => window.open("https://take.app/morvica", "_blank")}
                    className="bg-[#2D4635] hover:bg-[#213528] text-[#FDFCFB] font-mono uppercase tracking-widest px-6 py-4 text-xs font-semibold text-center transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Shop Now</span>
                    <ChevronRight size={13} className="text-[#C19A6B]" />
                  </button>
                  <button
                    onClick={() => setActivePage("use")}
                    className="bg-transparent hover:bg-[#F5F2ED] text-[#2D4635] border border-[#2D4635] font-mono uppercase tracking-widest px-6 py-4 text-xs font-semibold text-center transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Explore Botanical Guidelines</span>
                    <ChevronRight size={13} />
                  </button>
                </div>
              </div>

              {/* Right Hero Image Frame */}
              <div className="lg:col-span-5 relative">
                <div className="aspect-[4/5] overflow-hidden rounded-none bg-stone-200 border border-[#E5E2DA] relative">
                  <img
                    src="/src/assets/images/moringa_hero_1780195381677.png"
                    alt="Pure Morvica Premium Moringa packaging preview"
                    className="w-full h-full object-cover transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#2D4635]/15 mix-blend-multiply" />
                  <div className="absolute bottom-6 left-6 bg-[#FDFCFB]/95 backdrop-blur-md text-[#2D4635] p-5 border border-[#E5E2DA] max-w-[240px]">
                    <div className="flex items-center gap-3">
                      <Compass className="text-[#C19A6B]" size={18} />
                      <div>
                        <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-wider block">Purity standard</span>
                        <span className="text-xs font-serif font-bold text-[#2D4635] block mt-0.5">Jaffna peninsula range</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 2: ETHICS COMPARISON */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 scroll-mt-24">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">HONEST WELLNESS</span>
            <h2 className="text-2xl md:text-3xl font-serif text-[#2D4635] font-normal leading-tight mt-1.5">Standard Commodity vs. Jaffna Single-Origin</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Commodity */}
            <div className="p-6 bg-stone-50 border border-stone-200 space-y-4">
              <div className="flex items-center gap-2 text-red-700 font-bold">
                <ShieldAlert size={16} />
                <span className="font-mono text-xs uppercase tracking-wider">Commodity Moringa Powders</span>
              </div>
              <ul className="text-xs text-stone-600 space-y-2.5">
                <li>• <strong>High-Heat Machine Scorched:</strong> High convective heat strips natural green raw chlorophyll and vital leaf properties.</li>
                <li>• <strong>Untraceable Crop Sourcing:</strong> Blended with third-party leaf surpluses, cheap stems, or backyard tree sweepings.</li>
                <li>• <strong>Faux Certifications Claims:</strong> Often utilizes generic badges or unverified medical promises to drive impulsive clicks.</li>
              </ul>
            </div>

            {/* Our Standard */}
            <div className="p-6 bg-[#2D4635] text-[#FDFCFB] border border-[#C19A6B]/20 space-y-4">
              <div className="flex items-center gap-2 text-[#C19A6B] font-bold">
                <Award size={16} />
                <span className="font-mono text-xs uppercase tracking-wider">Jaffna Premium Purity</span>
              </div>
              <ul className="text-xs text-[#E5E2DA] space-y-2.5">
                <li>✔ <strong>Gentle 38°C Solar Dehydration:</strong> Slowed shade-drying locks in bright green visual aesthetics and herbal enzymes.</li>
                <li>✔ <strong>100% Monitored Agriculture:</strong> Sourced uniquely from the dry-zone peninsula of northern Sri Lanka.</li>
                <li>✔ <strong>Uncompromised Heavy Metal Sieve:</strong> Screened stringently through sanitary batch audits for verified botanical safety.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* SECTION 3: TERROIR EXPLORER */}
        <div className="max-w-7xl mx-auto px-4 md:px-8 bg-[#F5F2ED]/30 py-12 border border-[#E5E2DA] select-none scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Explanatory text */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">natural origin details</span>
                <h3 className="text-3xl font-serif text-[#2D4635] font-normal leading-tight mt-1">Explore our unique regional terroir</h3>
                <p className="text-xs text-[#52504A] mt-2 leading-relaxed">
                  The Jaffna Peninsula's geographical isolation creates specific climatic parameters that couldn't be duplicated in wet southern regions. Click the parameters below to study our natural agricultural standard:
                </p>
              </div>

              {/* Accordion tabs */}
              <div className="flex flex-col gap-2.5">
                {[
                  {
                    id: "soil",
                    label: "✦ Alkaline Miocene Limestone",
                    summary: "Sub-surface stone feeds natural calcium-rich minerals straight to deep taproots."
                  },
                  {
                    id: "climate",
                    label: "✦ Monsoonal Evergreen Wind",
                    summary: "Continuous sea-breezes maintain ultra-low ambient humidity for gentle leaf air-extraction."
                  },
                  {
                    id: "shade",
                    label: "✦ Low-Heat 38°C Shade Curing",
                    summary: "Never scorched. Stabilizes vibrant raw green colors and natural plant enzymes without heat decay."
                  }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTerroirTab(tab.id as any)}
                    className={`p-4 text-left border transition-all cursor-pointer ${
                      activeTerroirTab === tab.id
                        ? "bg-white border-[#2D4635] shadow-sm text-[#2D4635]"
                        : "bg-transparent border-[#E5E2DA] hover:bg-stone-50 text-stone-600"
                     }`}
                  >
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider block">{tab.label}</span>
                    <span className="text-xs text-stone-500 mt-1 block leading-normal">{tab.summary}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated Terroir Map / Lab visualization */}
            <div className="lg:col-span-7 bg-[#2D4635] text-[#FDFCFB] p-8 border border-[#C19A6B]/20 relative overflow-hidden min-h-[420px] flex flex-col justify-between">
              
              {/* Background ambient aesthetic layout */}
              <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
                <Leaf size={320} className="stroke-[1.5]" />
              </div>

              {/* Header inside visualization */}
              <div className="border-b border-[#E5E2DA]/20 pb-4 flex justify-between items-center z-10">
                <div>
                  <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Stewardship Lab Log</span>
                  <span className="text-xs font-serif italic text-stone-300 font-medium">Jaffna coordinate #409</span>
                </div>
                <div className="bg-[#1c2e21] border border-[#C19A6B]/30 px-3 py-1 font-mono text-[9px] text-[#C19A6B] uppercase font-bold">
                  ● ACTIVE MONITORING
                </div>
              </div>

              {/* Dynamic Content based on activeTerroirTab state */}
              <div className="my-8 space-y-4 z-10 transition-all duration-300">
                {activeTerroirTab === "soil" && (
                  <div className="space-y-3 animate-fade-in">
                    <span className="text-[#C19A6B] font-mono text-[10px] uppercase font-bold tracking-wider">01. GEOLOGICAL FOUNDATION</span>
                    <h4 className="text-2xl font-serif font-light text-[#E5E2DA]">Deep Miocene Limestone Plains</h4>
                    <p className="text-xs text-stone-300 leading-relaxed max-w-lg">
                      Unlike the central wet highlands of Sri Lanka known for highly acidic tea soils, the northern peninsula of Jaffna rests on a dry base of alkaline Miocene limestone. 
                    </p>
                    <div className="p-3.5 bg-[#1c2e21]/70 border border-[#E5E2DA]/10 text-[11px] text-stone-400 font-mono space-y-1">
                      <div>• Soil pH range: Balanced 7.4 - 8.2 (Alkaline optimum)</div>
                      <div>• Sub-surface calcium: High density structural absorption</div>
                      <div>• Natural inputs required: Absolute zero synthetic fertilizers</div>
                    </div>
                  </div>
                )}

                {activeTerroirTab === "climate" && (
                  <div className="space-y-3 animate-fade-in">
                    <span className="text-[#C19A6B] font-mono text-[10px] uppercase font-bold tracking-wider">02. MICRO-CLIMATIC CONTEXT</span>
                    <h4 className="text-2xl font-serif font-light text-[#E5E2DA]">Palmyra Wind & Low Humidity Plain</h4>
                    <p className="text-xs text-stone-300 leading-relaxed max-w-lg">
                      The peninsula is wrapped with dry marine breezes that naturally carry trace oceanside elements. This constant evergreen wind provides structural air-flow, eliminating stagnation.
                    </p>
                    <div className="p-3.5 bg-[#1c2e21]/70 border border-[#E5E2DA]/10 text-[11px] text-stone-400 font-mono space-y-1">
                      <div>• Ambient local humidity: &lt; 58% dynamic dry wind avg</div>
                      <div>• Direct solar radiation: 320+ high-intensity exposure days</div>
                      <div>• Moisture purging speed: Natural 2.4x standard rates</div>
                    </div>
                  </div>
                )}

                {activeTerroirTab === "shade" && (
                  <div className="space-y-3 animate-fade-in">
                    <span className="text-[#C19A6B] font-mono text-[10px] uppercase font-bold tracking-wider">03. SAFE ULTRA-LOW TEMPERATURE STABILIZATION</span>
                    <h4 className="text-2xl font-serif font-light text-[#E5E2DA]">Shade Drying at 38°C Max Limit</h4>
                    <p className="text-xs text-stone-300 leading-relaxed max-w-lg">
                      High convective heat machine-roasting is cheap but destroys fragile active chlorophyll and botanical micro-nutrients. We slow-dry leaves inside darkened, multi-layer shade chambers.
                    </p>
                    <div className="p-3.5 bg-[#1c2e21]/70 border border-[#E5E2DA]/10 text-[11px] text-stone-400 font-mono space-y-1">
                      <div>• Max chamber temperature: Fixed at 38°C (100.4°F)</div>
                      <div>• Cycle length: 36 to 48 hours gentle climate air-flow</div>
                      <div>• Enzyme retention: High (preserved bright-emerald color)</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom footer bar inside visualization */}
              <div className="border-t border-[#E5E2DA]/10 pt-4 flex flex-col sm:flex-row justify-between items-center gap-3 text-[10px] font-mono text-stone-400 z-10">
                <span className="flex items-center gap-1.5">
                  <MapPin size={11} className="text-[#C19A6B]" />
                  <span>Jaffna Peninsula, Northern Sri Lanka</span>
                </span>
                <button
                  onClick={() => setActivePage("about")}
                  className="text-[#C19A6B] hover:text-white font-bold transition-colors uppercase tracking-wider cursor-pointer"
                >
                  Read Terroir Story ➔
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* SECTION 4: HOW TO USE */}
        <div id="use" className="max-w-7xl mx-auto px-4 md:px-8 scroll-mt-24 space-y-10">
          <div className="text-center space-y-4">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">Routine progression</span>
            <h2 className="text-3xl font-serif text-[#2D4635] font-normal leading-tight">Everyday Use & Starter Progression System</h2>
            <p className="text-[#52504A] text-xs max-w-xl mx-auto leading-relaxed">
              Moringa leaf powder is highly concentrated. If you are introducing raw green superfoods into your body for the first time, our goal is to help you start gently and adapt comfortably.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-white border border-[#E5E2DA] space-y-3">
              <span className="font-mono text-xs text-[#C19A6B] block">WEEK 1: THE INITIAL STEP</span>
              <h3 className="font-serif font-bold text-[#2D4635] text-base">Small Start</h3>
              <p className="text-xs text-[#52504A] leading-relaxed">
                Begin with only <strong className="text-stone-800 font-semibold">1/4 to 1/2 of a teaspoon</strong> per day. Blend directly into sweet smoothies or warm morning teas to adapt your palate comfortably.
              </p>
            </div>
            <div className="p-6 bg-white border border-[#E5E2DA] space-y-3">
              <span className="font-mono text-xs text-[#C19A6B] block">WEEK 2: PALATE ADJUSTMENT</span>
              <h3 className="font-serif font-bold text-[#2D4635] text-base">Gradual Increase</h3>
              <p className="text-xs text-[#52504A] leading-relaxed">
                Once your body acclimates, gradually transition up to <strong className="text-stone-800 font-semibold">1/2 to 1 level teaspoon</strong> (approx. 2 grams) per day. Ideal sprinkled over vegetable broths or oatmeal.
              </p>
            </div>
            <div className="p-6 bg-white border border-[#E5E2DA] space-y-3">
              <span className="font-mono text-xs text-[#C19A6B] block">WEEK 3: FULL DAILY ACCLIMATION</span>
              <h3 className="font-serif font-bold text-[#2D4635] text-base">Adjust to Preference</h3>
              <p className="text-xs text-[#52504A] leading-relaxed">
                Fine-tune up to <strong className="text-stone-800 font-semibold">1 full teaspoon</strong> as desired. Our raw powder is a clean green meal additive, free from synthetic components.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 max-w-5xl mx-auto items-stretch">
            {/* Left Column: Directives & Rules */}
            <div className="col-span-1 md:col-span-7 space-y-6 flex flex-col justify-between">
              {/* Important Heat Rules */}
              <div className="bg-[#2D4635] text-[#FDFCFB] p-6 sm:p-8 border border-[#C19A6B]/20 space-y-4 h-full flex flex-col justify-center">
                <h3 className="font-serif font-normal text-xl text-white flex items-center gap-2">
                  <Award className="text-[#C19A6B]" size={18} />
                  <span>Crucial Rule: Protect the Active Botanical Properties</span>
                </h3>
                <p className="text-xs text-[#E5E2DA] leading-relaxed">
                  Our processing plant dries the leaves strictly under 38°C to shield gentle green enzymes from scorching. When preparing at home, <strong className="text-white font-semibold">do not add boiling water directly</strong> to the powder. 
                </p>
                <p className="text-xs text-[#E5E2DA] leading-relaxed">
                  Instead, steep your warm tea or whisk the powder into hot soups below <strong className="text-white font-semibold">80°C (176°F)</strong>. This guarantees optimal flavor preservation and preserves natural sensory attributes beautifully.
                </p>
              </div>

              {/* Care & Pantry Storage instructions */}
              <div className="p-6 border border-[#E5E2DA] bg-[#FDFCFB] space-y-3">
                <h3 className="font-serif text-[#2D4635] text-base font-semibold">Safe Domestic Pantry Care</h3>
                <ul className="text-xs text-[#52504A] space-y-2">
                  <li>• <strong>Keep It Air-tight:</strong> Keep your Morvica glass lid or walnut cork sealed tightly after every scoop to exclude ambient room moisture.</li>
                  <li>• <strong>Cool Dry Storage:</strong> Store in a cool dark pantry. High heat and window sunlight degrade natural green pigments.</li>
                  <li>• <strong>No Unnecessary Promises:</strong> This whole leaf is a nutritious dietary garnish. We avoid fake health promises.</li>
                </ul>
              </div>
            </div>

            {/* Right Column: Lifestyle Illustration Frame */}
            <div className="col-span-1 md:col-span-5 flex">
              <div className="w-full border border-[#E5E2DA] bg-[#FDFCFB] p-4.5 flex flex-col justify-between">
                <div className="aspect-[4/3] sm:aspect-square overflow-hidden bg-stone-100 border border-[#E5E2DA] relative">
                  <img 
                    src="/src/assets/images/moringa_tea_lifestyle_1780199347401.png" 
                    alt="Tranquil wellness moringa infusion tea lifestyle" 
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#2D4635]/5 mix-blend-multiply pointer-events-none" />
                </div>
                <div className="pt-4 text-center">
                  <span className="text-[10px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">slow tea brewing</span>
                  <p className="text-[11px] text-stone-500 italic mt-1 font-serif leading-relaxed">
                    "Steeping our shade-dried botanical beneath 80°C unlocks a vibrant green chlorophyll infusion with fresh grassy notes."
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* DYNAMIC METRIC INTERACTIVE BOARD: PERSONALIZED DOSAGE PLANNER */}
          {(() => {
            const calculateDosage = () => {
              let rawGrams = 1.5;
              let tspLabel = "1/4 to 1/2 of a teaspoon";

              if (dosageExperience === "intermediate") {
                rawGrams = 3.0;
                tspLabel = "1/2 to 1 level teaspoon";
              } else if (dosageExperience === "connoisseur") {
                rawGrams = 5.0;
                tspLabel = "1 full level teaspoon";
              }

              if (dosageGoal === "blend" || dosageGoal === "post_workout") {
                rawGrams += 0.5;
              }

              let recommendedPouchWeight: 100 | 500 | 1000 = 100;
              let recommendedPouchName = "Morvica 100g Amber Glass Jar";
              let recommendedPouchPrice = "$12.99";

              if (dosageExperience === "intermediate") {
                recommendedPouchWeight = 500;
                recommendedPouchName = "Morvica 500g Frosted Apothecary Vessel";
                recommendedPouchPrice = "$39.99";
              } else if (dosageExperience === "connoisseur") {
                recommendedPouchWeight = 1000;
                recommendedPouchName = "Morvica 1kg Walnut Culinary Carafe";
                recommendedPouchPrice = "$69.99";
              }

              let recommendedVehicle = "";
              let recommendedRecipeText = "";
              if (dosageGoal === "morning_tea") {
                recommendedVehicle = dosageFlavor === "pure_botanical" 
                  ? "Warm water frothed at 70°C (158°F) to retain fragile green enzymes."
                  : "Warm dairy-free almond or soy milk frothed with 1 tsp raw wild honey.";
                recommendedRecipeText = "Warm Peninsula Herbal Tea";
              } else if (dosageGoal === "blend") {
                recommendedVehicle = dosageFlavor === "pure_botanical"
                  ? "Blended directly with celery, spinach, and crisp green apple juice."
                  : "Blended with a ripe banana, handful of blueberries, and oat milk.";
                recommendedRecipeText = "Morning Energizer Smoothie";
              } else if (dosageGoal === "meal_garnish") {
                recommendedVehicle = dosageFlavor === "pure_botanical"
                  ? "Sprinkled over hot red lentil dhal stew immediately after turning down burner flame."
                  : "Swirled into plain organic Greek yogurt or loaded onto toasted cream cheese bagels.";
                recommendedRecipeText = "Creamy Jaffna Greek Bowl / Red Lentil Dhal";
              } else {
                recommendedVehicle = dosageFlavor === "pure_botanical"
                  ? "Vigorously shaken in 250ml raw sugar-free coconut water with ice."
                  : "Shaken with chilled almond milk, ice, and organic pea protein.";
                recommendedRecipeText = "The Pure Green Botanical Shake";
              }

              return {
                grams: rawGrams,
                tsp: tspLabel,
                vehicle: recommendedVehicle,
                pouchWeight: recommendedPouchWeight,
                pouchName: recommendedPouchName,
                pouchPrice: recommendedPouchPrice,
                recipeMatch: recommendedRecipeText
              };
            };

            const dosageData = calculateDosage();

            return (
              <div className="bg-white border border-[#E5E2DA] p-6 sm:p-8 mt-12 space-y-8 text-left">
                <div className="border-b border-[#E5E2DA] pb-5 text-center sm:text-left space-y-2">
                  <div className="inline-flex items-center gap-1.5 bg-[#2D4635] text-[#C19A6B] font-mono text-[9px] px-2.5 py-1 uppercase tracking-widest font-bold">
                    <Sliders size={11} className="text-[#C19A6B]" />
                    <span>DYNAMIC THERAPEUTIC DOSES</span>
                  </div>
                  <h3 className="font-serif text-2xl text-[#2D4635] font-normal tracking-tight">
                    Interactive Personalized Dosage Planner
                  </h3>
                  <p className="text-stone-500 text-xs max-w-xl leading-relaxed">
                    Set your user characteristics below to compute your optimal, safety-calibrated everyday intake schedule, perfect liquid vehicles, and culinary matches.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                  
                  {/* Left Side Inputs */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Step 1 */}
                    <div className="space-y-2.5">
                      <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider font-bold">
                        Step 1: Your Moringa/Green Food Experience Level
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "novice", title: "Novice", desc: "First time trying raw greens" },
                          { id: "intermediate", title: "Intermediate", desc: "Used matcha or spirulina" },
                          { id: "connoisseur", title: "Connoisseur", desc: "Daily botanical consumer" }
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setDosageExperience(opt.id as any)}
                            className={`p-3 border text-left flex flex-col justify-between transition-all cursor-pointer rounded-none h-full ${
                              dosageExperience === opt.id
                                ? "bg-[#2D4635]/5 border-[#2D4635] ring-1 ring-[#2D4635]/20"
                                : "bg-white border-[#E5E2DA] hover:border-stone-400"
                            }`}
                          >
                            <div className="flex justify-between items-center w-full">
                              <span className="font-serif text-xs font-bold text-[#2D4635]">{opt.title}</span>
                              {dosageExperience === opt.id && <Check size={10} className="text-[#C19A6B] stroke-[3]" />}
                            </div>
                            <span className="text-[9px] text-stone-500 mt-1.5 leading-tight">{opt.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="space-y-2.5">
                      <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-wider font-bold">
                        Step 2: Intended Integration Medium
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                          { id: "morning_tea", label: "Morning Tea", icon: Coffee },
                          { id: "blend", label: "Smoothie Bowl", icon: Soup },
                          { id: "meal_garnish", label: "Savory Garnish", icon: Utensils },
                          { id: "post_workout", label: "Sports Shake", icon: Activity }
                        ].map((opt) => {
                          const IconComp = opt.icon;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setDosageGoal(opt.id as any)}
                              className={`p-3 border flex flex-col items-center justify-center gap-1.5 transition-all text-center cursor-pointer rounded-none ${
                                dosageGoal === opt.id
                                  ? "bg-[#2D4635] text-white border-[#2D4635]"
                                  : "bg-white text-stone-600 border-[#E5E2DA] hover:border-stone-400"
                              }`}
                            >
                              <IconComp size={14} className={dosageGoal === opt.id ? "text-[#C19A6B]" : "text-stone-400"} />
                              <span className="font-mono text-[9px] uppercase tracking-wider font-semibold">{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="space-y-2.5">
                      <label className="block text-[10px] font-mono text-stone-500 uppercase tracking-wider font-bold">
                        Step 3: Palate & Flavor Integration Profile
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          {
                            id: "pure_botanical",
                            label: "Deep Raw Botanical",
                            desc: "Authentic, peppery green tea notes"
                          },
                          {
                            id: "mild_masked",
                            label: "Soft Blend Masked",
                            desc: "Wrapped smoothly in honeys, fruits, or dairy"
                          }
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setDosageFlavor(opt.id as any)}
                            className={`p-3 border text-left flex flex-col justify-between transition-all cursor-pointer rounded-none ${
                              dosageFlavor === opt.id
                                ? "bg-[#2D4635]/5 border-[#2D4635] ring-1 ring-[#2D4635]/20"
                                : "bg-white border-[#E5E2DA] hover:border-stone-400"
                            }`}
                          >
                            <div className="flex justify-between items-center w-full">
                              <span className="font-serif text-xs font-bold text-[#2D4635]">{opt.label}</span>
                              {dosageFlavor === opt.id && <Check size={10} className="text-[#C19A6B] stroke-[3]" />}
                            </div>
                            <span className="text-[9px] text-stone-400 mt-1 lines-clamp-2 block">{opt.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Right Side live calculations frame */}
                  <div className="lg:col-span-5 bg-[#F5F2ED] border border-[#E5E2DA] p-6 flex flex-col justify-between space-y-6 text-left">
                    <div className="space-y-4">
                      
                      <div className="flex justify-between items-center border-b border-stone-200 pb-2.5">
                        <span className="font-mono text-[9px] text-[#C19A6B] uppercase font-bold tracking-wider">Your Calibrated Output</span>
                        <span className="font-mono text-[9px] text-[#2D4635] bg-[#2D4635]/5 px-2 py-0.5 border border-[#2D4635]/15 font-bold">Standard Formula</span>
                      </div>

                      {/* Weight Dose Display */}
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono text-stone-500 uppercase block font-bold">RECOMMENDED DAILY INTAKE:</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-serif text-[#2D4635]">{dosageData.grams.toFixed(1)}g</span>
                          <span className="text-xs text-stone-600 font-mono">({dosageData.tsp})</span>
                        </div>
                      </div>

                      {/* Fluid advice */}
                      <div className="space-y-1 bg-white p-3 border border-stone-200 text-xs">
                        <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-wider block font-bold">Mix Temperature & Solubility:</span>
                        <p className="text-stone-700 leading-normal">{dosageData.vehicle}</p>
                        <div className="flex gap-4 font-mono text-[9px] text-stone-400 pt-1.5 border-t border-stone-100 mt-1.5 font-bold">
                          <span>● 120-mesh premium density</span>
                          <span>● Solubility status: 99.8%</span>
                        </div>
                      </div>

                      {/* 4-Week Progress Timeline */}
                      <div className="space-y-1.5">
                        <span className="text-[8px] font-mono text-stone-500 uppercase block font-bold tracking-wider">Your Adaptability Timeline Tracker:</span>
                        <div className="grid grid-cols-4 gap-1 text-[9px] font-mono text-center">
                          <div className="p-1 px-1.5 bg-white border border-stone-200 text-[#2D4635] text-left">
                            <div className="text-[8px] text-stone-400">Week 1</div>
                            <div className="font-bold">{(dosageData.grams * 0.33).toFixed(1)}g</div>
                          </div>
                          <div className="p-1 px-1.5 bg-white border border-stone-200 text-[#2D4635] text-left">
                            <div className="text-[8px] text-stone-400">Week 2</div>
                            <div className="font-bold">{(dosageData.grams * 0.66).toFixed(1)}g</div>
                          </div>
                          <div className="p-1 px-1.5 bg-[#2D4635] text-white border border-[#2D4635] text-left">
                            <div className="text-[8px] text-stone-300">Week 3+</div>
                            <div className="font-bold text-[#C19A6B]">{(dosageData.grams).toFixed(1)}g</div>
                          </div>
                          <div className="p-1 px-1.5 bg-white border border-[#E5E2DA] text-stone-500 text-left">
                            <div className="text-[8px] text-stone-400">Status</div>
                            <div className="font-bold text-stone-700">Acclimated</div>
                          </div>
                        </div>
                      </div>

                      {/* Recipe search category integration */}
                      <div className="pt-2 border-t border-stone-200 text-[11px] space-y-1.5">
                        <span className="text-stone-400 font-mono text-[8.5px] block uppercase font-bold tracking-wider">CURATED RECIPE CORRELATION:</span>
                        <div className="flex justify-between items-center bg-white p-2.5 border border-stone-200">
                          <div>
                            <span className="font-serif text-[#2D4635] font-bold block">{dosageData.recipeMatch}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setRecipeCategory(dosageGoal === "morning_tea" || dosageGoal === "blend" ? "drinks" : dosageGoal === "meal_garnish" ? "savory" : "all");
                              setActivePage("recipes");
                              window.scrollTo(0,0);
                            }}
                            className="bg-[#2D4635] text-white hover:bg-[#1a2c1f] p-1.5 transition-colors cursor-pointer"
                            title="Jump to recipes"
                          >
                            <ArrowRight size={10} className="text-[#C19A6B]" />
                          </button>
                        </div>
                      </div>

                    </div>

                    {/* Sizer vessel match addition CTA */}
                    <div className="space-y-2 bg-[#FDFCFB] p-3 border border-stone-200">
                      <span className="text-stone-400 text-[8px] font-mono uppercase block font-bold text-center">BEST VALUE STARTER MATCH:</span>
                      <div className="flex items-center justify-between text-xs py-0.5">
                        <div>
                          <span className="font-serif text-[#2D4635] font-bold block leading-tight">{dosageData.pouchName}</span>
                          <span className="text-[9px] text-stone-500 font-mono">Cost: <strong className="text-stone-800">{dosageData.pouchPrice}</strong></span>
                        </div>
                        <span className="bg-[#2D4635]/5 border border-[#2D4635]/10 px-2 py-1 font-mono text-[9px] uppercase font-bold text-[#2D4635] shrink-0">
                          {dosageData.pouchWeight}g vessel
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setTriggerCartAdd({ size: dosageData.pouchWeight, timestamp: Date.now() });
                          onFormSubmit(`[DOSAGE PLANNER CTA] Automatically loaded recommended vessel container: ${dosageData.pouchName} (Size: ${dosageData.pouchWeight}g) into Boutique Basket`);
                          setActivePage("shop");
                        }}
                        className="w-full bg-[#2D4635] hover:bg-[#1a2c1f] text-white font-mono uppercase tracking-widest text-[9px] py-3.5 font-bold transition-all transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ShoppingCart size={11} className="text-[#C19A6B]" />
                        <span>Lock In & Add Match to Basket</span>
                      </button>
                    </div>

                  </div>

                </div>
              </div>
            );
          })()}

        </div>

        {/* SECTION 5: VESSEL SIZER ASSISTANT */}
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">vessel sizer assistant</span>
            <h3 className="text-2xl md:text-3xl font-serif text-[#2D4635] font-normal leading-tight mt-1.5">
              Which premium Morvica vessel fits your routine?
            </h3>
            <p className="text-xs text-[#52504A] mt-2">
              Select a container size below to analyze culinary durations, ritual profiles, and exact price breakdowns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              {
                weight: 100,
                title: "Morvica 100g Amber Glass Jar",
                price: "$12.99",
                duration: "25–30 Days Routine",
                description: "Optimized for beginners adapting their palette to high-grade green tea notes. Encased in beautiful, UV-protecting apothecary glass.",
                dosages: "Up to 50 starter serving scoops (1/2 tsp daily)",
                bestFor: "Trial / starter vessel"
              },
              {
                weight: 500,
                title: "Morvica 500g Frosted Apothecary Vessel",
                price: "$39.99",
                duration: "3–4 Months Routine",
                description: "Our signature, high-end display size. Crafted in beautiful matte dark-green glass with an airtight sustainable walnut cork.",
                dosages: "Up to 250 moderate servings (1 tsp daily)",
                bestFor: "Regular home user"
              },
              {
                weight: 1000,
                title: "Morvica 1kg Walnut Culinary Carafe",
                price: "$69.99",
                duration: "6–8 Months Routine",
                description: "The ultimate culinary storage vessel. Pristine matte white design with a solid walnut airtight wood seal.",
                dosages: "Up to 500 culinary servings (1 tsp daily)",
                bestFor: "Elite boutique / frequent user"
              }
            ].map((pouch) => {
              const isSelected = quickSizerPouch === pouch.weight;
              return (
                <div
                  key={pouch.weight}
                  onClick={() => setQuickSizerPouch(pouch.weight as any)}
                  className={`p-5 border transition-all duration-300 cursor-pointer relative flex flex-col justify-between group ${
                    isSelected
                      ? "bg-[#2D4635]/5 border-[#2D4635] ring-1 ring-[#2D4635]/20 shadow-sm"
                      : "bg-white border-[#E5E2DA] hover:border-stone-400"
                  }`}
                >
                  {/* Selected Badge */}
                  {isSelected && (
                    <span className="absolute -top-2.5 left-1/2 transform -translate-x-1/2 bg-[#C19A6B] text-stone-950 text-[8px] font-mono uppercase tracking-widest font-black px-2.5 py-0.5 border border-stone-950/10 z-10 font-bold">
                      Active Selection
                    </span>
                  )}

                  <div className="space-y-4">
                    <div className="flex justify-between items-start border-b border-[#E5E2DA] pb-3">
                      <div>
                        <span className="text-[10px] font-mono text-[#C19A6B] uppercase font-bold tracking-wider block">
                          Weight: {pouch.weight}g
                        </span>
                        <h4 className="font-serif text-[#2D4635] text-base font-semibold mt-0.5">{pouch.title}</h4>
                      </div>
                      <span className="font-serif text-lg font-bold text-[#2D4635]">{pouch.price}</span>
                    </div>

                    {/* Image rendering for products inside sizer cards */}
                    <div className="aspect-[4/3] bg-stone-100 overflow-hidden border border-[#E5E2DA] select-none relative">
                      <img 
                        src={pouch.weight === 100 
                          ? "/src/assets/images/morvica_100g_bottle_1780207867932.png" 
                          : pouch.weight === 500 
                            ? "/src/assets/images/morvica_500g_bottle_1780207883734.png" 
                            : "/src/assets/images/morvica_1kg_bottle_1780207903175.png"
                        }
                        alt={pouch.title}
                        className="w-full h-full object-cover select-none transition-transform duration-500 group-hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center gap-2 text-[#C19A6B] font-bold text-[10px] font-mono uppercase tracking-wide">
                        <Clock size={12} />
                        <span>{pouch.duration}</span>
                      </div>
                      <p className="text-stone-600 leading-relaxed text-[11.5px]">{pouch.description}</p>
                    </div>

                    <div className="bg-white border border-[#E5E2DA]/60 p-3 text-[11px] space-y-1.5">
                      <div className="text-stone-500 font-mono text-[9px] uppercase tracking-wider">Volume spec:</div>
                      <div className="text-[#2D4635] font-semibold">• {pouch.dosages}</div>
                      <div className="text-[#2D4635] font-semibold">• Best for: {pouch.bestFor}</div>
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-[#E5E2DA]/60">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setQuickSizerPouch(pouch.weight as any);
                        setTriggerCartAdd({ size: pouch.weight as any, timestamp: Date.now() });
                      }}
                      className="w-full py-2.5 bg-[#2D4635] text-white hover:bg-[#1a2c1f] font-mono text-[10px] uppercase font-bold tracking-widest text-center transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <ShoppingCart size={11} className="text-[#C19A6B]" />
                      <span>Add to Shopping Cart</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 6: SHOP/OFFICIAL BOUTIQUE */}
        <div id="shop" className="max-w-7xl mx-auto px-4 md:px-8 scroll-mt-24 space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">OFFICIAL BOUTIQUE</span>
            <h2 className="text-3xl font-serif text-[#2D4635] font-normal tracking-tight mt-1">E-Commerce Boutique & Delivery</h2>
            <p className="text-[#52504A] text-xs mt-2.5 max-w-md mx-auto">
              Select your pure Morvica premium bottle or carafe to proceed directly with your order.
            </p>
          </div>

          {/* Render our highly functional retail card simulator */}
          <RetailCartSimulator onFormSubmit={onFormSubmit} preselectedSize={triggerCartAdd} />

          {/* Global air-freight trust details strictly requested by user instructions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 leading-relaxed max-w-5xl mx-auto">
            <div className="p-5 border border-[#E5E2DA] bg-white space-y-2">
              <h4 className="font-serif font-bold text-[#2D4635] text-sm flex items-center gap-2">
                <PlaneTakeoff size={15} className="text-[#C19A6B]" />
                <span>Paid by the Buyer</span>
              </h4>
              <p className="text-xs text-[#52504A]">
                We ship globally using swift air cargo networks. All carriage fees are computed in real time and paid strictly by the buyer during transaction checkout.
              </p>
            </div>
            <div className="p-5 border border-[#E5E2DA] bg-white space-y-2">
              <h4 className="font-serif font-bold text-[#2D4635] text-sm flex items-center gap-2">
                <ShieldCheck size={15} className="text-[#C19A6B]" />
                <span>Customs & Border Tariffs</span>
              </h4>
              <p className="text-xs text-[#52504A]">
                International customs duties, import clearance fees, and localized VAT taxes are the sole responsibility of the buyer upon package arrival at borders.
              </p>
            </div>
            <div className="p-5 border border-[#E5E2DA] bg-white space-y-2">
              <h4 className="font-serif font-bold text-[#2D4635] text-sm flex items-center gap-2">
                <Clock size={15} className="text-[#C19A6B]" />
                <span>Compliant & Sanitary</span>
              </h4>
              <p className="text-xs text-[#52504A]">
                Our botanicals are securely packed to lock out ambient moisture. Double sealed to comply perfectly with sanitary culinary storage regulations.
              </p>
            </div>
          </div>
        </div>

        {/* SECTION 7: ABOUT US SOURCING */}
        <div id="about" className="max-w-4xl mx-auto px-4 md:px-8 py-4 scroll-mt-24 space-y-12">
          <div className="text-center space-y-4">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">peninsula origin</span>
            <h2 className="text-3xl md:text-4xl font-serif text-[#2D4635] font-normal leading-tight tracking-tight">The Single-Origin Sourcing of Jaffna, Sri Lanka</h2>
            <p className="text-[#52504A] text-xs max-w-xl mx-auto leading-relaxed">
              Northern Sri Lanka's dry zones host uniquely rich crimson limestone peninsula soils, creating the perfect terroir for deeply nutritious, robust Moringa trees.
            </p>
          </div>

          {/* Story Illustration Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-y border-[#E5E2DA] py-10">
            <div className="aspect-[4/3] overflow-hidden bg-stone-100 border border-[#E5E2DA]">
              <img
                src="/src/assets/images/sri_lanka_plantation_1780195399667.png"
                alt="Moringa sun plains, Jaffna dry zone"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4 text-xs text-[#52504A]">
              <h3 className="font-serif text-lg text-[#2D4635] font-semibold">The Mineral Limestone Factor</h3>
              <p className="leading-relaxed">
                Unlike humid equatorial plantations, northern Jaffna maintains a distinct, arid micro-climate. Moringa taproots reach deep through porous red calcic latosol plains to absorb native underground minerals directly.
              </p>
              <p className="leading-relaxed">
                This rugged natural environment stimulates leaves to concentrate rich chlorophyll counts without artificial chemical fertilizing patterns, allowing us to maintain premium quality parameters.
              </p>
            </div>
          </div>

          {/* Harvest stewardship notes */}
          <div className="space-y-5 text-xs text-[#52504A] leading-relaxed">
            <h3 className="font-serif text-xl text-[#2D4635] text-center font-normal">Our 3 Core Purity Pledges</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 border border-[#E5E2DA] bg-[#FDFCFB] space-y-2">
                <span className="font-mono text-xs text-[#C19A6B] block">01 / DAWN HARVEST</span>
                <p>Leaves are hand-clipped strictly at dawn before solar dew dries, preventing heat wilting.</p>
              </div>
              <div className="p-5 border border-[#E5E2DA] bg-[#FDFCFB] space-y-2">
                <span className="font-mono text-xs text-[#C19A6B] block">02 / CHEMICAL FREE</span>
                <p>Zero pesticide cycles. Hand-screened through gentle convection sanitizers under hygiene standards.</p>
              </div>
              <div className="p-5 border border-[#E5E2DA] bg-[#FDFCFB] space-y-2">
                <span className="font-mono text-xs text-[#C19A6B] block">03 / REAL HUMAN LABELS</span>
                <p>We avoid fake trust badges or synthetic-free claims marketing hype. Just pure, honest botanicals.</p>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 8: SHIPPING & DELIVERY */}
        <div id="shipping" className="max-w-4xl mx-auto px-4 md:px-8 py-4 scroll-mt-24 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">logistics dispatch</span>
            <h2 className="text-3xl font-serif text-[#2D4635] font-normal tracking-tight">Worldwide Air Cargo Dispatch Policies</h2>
            <p className="text-[#52504A] text-xs max-w-xl mx-auto">
              Please read these official transit terms prior to registering card purchases. Global shipping parameters are governed with absolute clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E5E2DA] p-6 space-y-4">
              <h3 className="font-serif text-base text-[#2D4635] font-semibold flex items-center gap-2">
                <span className="font-mono text-xs text-[#C19A6B]">01 /</span> Air Transit Schedulers
              </h3>
              <ul className="text-xs text-[#52504A] space-y-3">
                <li>• We dispatch worldwide from Sri Lanka using registered commercial priority carriers (mainly DHL / FedEx Express air).</li>
                <li>• Dispatch orders process within 24 to 48 hours, yielding tracking codes.</li>
                <li>• Transit delivery times average 3 to 5 days globally, depending on custom hubs of destinations.</li>
              </ul>
            </div>

            <div className="bg-white border border-[#E5E2DA] p-6 space-y-4">
              <h3 className="font-serif text-base text-[#2D4635] font-semibold flex items-center gap-2">
                <span className="font-mono text-xs text-[#C19A6B]">02 /</span> Carriage Cost & Taxes
              </h3>
              <ul className="text-xs text-[#52504A] space-y-3">
                <li>• <strong className="text-[#2D4635]">Carriage cost is paid by the buyer.</strong> No free promotional shipping is calculated under standards, preserving transparent crop pricing.</li>
                <li>• Any import customs duties, tariffs, localized VATs, and handling fees are the <strong className="text-[#2D4635]">sole consumer responsibility</strong> at destination customs checkpoints.</li>
              </ul>
            </div>
          </div>

          {/* Moisture locks */}
          <div className="bg-[#2D4635] text-[#FDFCFB] p-6 sm:p-8 space-y-3 max-w-4xl mx-auto">
            <span className="font-mono text-[9px] text-[#C19A6B] uppercase tracking-wider block">secure cargo packaging</span>
            <h4 className="font-serif text-lg text-white">Triple-Layer Foil Seal Protection</h4>
            <p className="text-xs text-[#E5E2DA] leading-relaxed">
              International flights experience drastic humidity transitions inside cargo holds. To keep moisture at zero, we package raw leaf powder inside a custom heavy-gauge triple-layer aluminum barrier. Heat-sealed immediately after silk-mesh milling to guarantee optimal culinary freshness upon unpacking.
            </p>
          </div>
        </div>

        {/* SECTION 9: FAQ DESK */}
        <div id="faq" className="max-w-4xl mx-auto px-4 md:px-8 py-4 scroll-mt-24 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">pre-empting inquiry friction</span>
            <h2 className="text-3xl font-serif text-[#2D4635] font-normal tracking-tight">Honest FAQ Desk Support</h2>
            <p className="text-[#52504A] text-xs max-w-md mx-auto">
              Review transparent answers regarding product usage, beginner starts, taste profile, shipping logic, and destination customs.
            </p>
          </div>

          {/* FAQ Category Toggles */}
          <div className="flex gap-2 flex-wrap justify-center text-[10px] font-mono uppercase tracking-wider">
            {[
              { id: "all", label: "All Questions" },
              { id: "retail", label: "Retail & Dose" },
              { id: "wholesale", label: "Freight & Transit" },
              { id: "sustainability", label: "Routine & Storage" }
            ].map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveFaqCategory(cat.id as any)}
                className={`px-4 py-2 border transition-all cursor-pointer font-bold ${
                  activeFaqCategory === cat.id
                    ? "bg-[#2D4635] text-white border-[#2D4635]"
                    : "bg-white text-[#52504A] border-[#E5E2DA] hover:bg-[#F5F2ED]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <input
              type="text"
              placeholder="Search or filter questions (e.g., shipping, taste, dosage...)"
              value={searchFaqQuery}
              onChange={(e) => setSearchFaqQuery(e.target.value)}
              className="w-full bg-[#FDFCFB] border border-[#E5E2DA] rounded-none px-4 py-3.5 text-xs text-[#1A1A1A] placeholder-[#8C887D] focus:outline-none focus:border-[#C19A6B]"
            />
          </div>

          {/* FAQ list */}
          <div className="space-y-4 max-w-3xl mx-auto">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => (
                <div key={faq.id} className="bg-white border border-[#E5E2DA] p-6 space-y-2 text-xs hover:shadow-sm transition-all">
                  <div className="flex gap-2">
                    <span className="text-[9px] font-mono uppercase bg-[#F5F2ED] text-[#2D4635] px-2 py-0.5 font-bold">
                      {faq.category === "wholesale" ? "Shipping" : faq.category === "sustainability" ? "Storage" : "Usage"}
                    </span>
                    {faq.tags.map((t) => (
                      <span key={t} className="text-[9px] font-mono text-[#8C887D]">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <h4 className="font-serif font-bold text-[#2D4635] text-base flex gap-2 items-start">
                    <HelpCircle size={15} className="text-[#C19A6B] shrink-0 mt-0.5" />
                    <span>{faq.question}</span>
                  </h4>
                  <p className="text-xs md:text-sm text-[#52504A] leading-relaxed pt-2 pl-5.5 border-l border-[#E5E2DA]">
                    {faq.answer}
                  </p>
                </div>
              ))
            ) : (
              <div className="text-center py-10 text-[#8C887D] text-xs font-mono">
                No matching queries found. Try searching for "shipping" or "dosage".
              </div>
            )}
          </div>
        </div>

        {/* SECTION 10: CONTACT US */}
        <div id="contact" className="max-w-4xl mx-auto px-4 md:px-8 py-4 scroll-mt-24 space-y-12">
          <div className="text-center space-y-3">
            <span className="text-[10px] font-mono text-[#C19A6B] uppercase tracking-[0.16em] font-bold block">customer support desk</span>
            <h2 className="text-3xl font-serif text-[#2D4635] font-normal tracking-tight">Connect with Us Direct</h2>
            <p className="text-[#52504A] text-xs max-w-xl mx-auto">
              Have questions regarding bulk packages, consignment tracking, or starting doses? Contact our Colombo support team for friendly help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            {/* Coordinates */}
            <div className="space-y-6">
              <div className="border border-[#E5E2DA] bg-white p-6 space-y-4">
                <h3 className="font-serif text-base text-[#2D4635] font-semibold border-b border-[#E5E2DA] pb-2">Support Hotlines</h3>
                <div className="space-y-3 text-xs text-[#52504A]">
                  <div className="flex items-center gap-2">
                    <Mail size={14} className="text-[#C19A6B]" />
                    <span>support@jaffnamoringa.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-[#C19A6B]" />
                    <span>Wijerama Mawatha, Colombo 10, Sri Lanka</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp direct wrapper */}
              <div className="p-6 bg-[#2D4635] text-[#FDFCFB] border border-white/10 space-y-4">
                <h4 className="font-serif text-base text-white">Direct WhatsApp Assistance</h4>
                <p className="text-xs text-[#E5E2DA]">
                  Skip complex ticket systems and message our plantation coordinator directly regarding shipping coordinates. Ready to help Monday to Saturday.
                </p>
                <a
                  href="https://wa.me/94770000000"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-[#C19A6B] hover:bg-[#d4b58a] text-[#2D4635] font-mono font-bold text-xs uppercase tracking-widest px-4 py-2.5 transition-all"
                >
                  <MessageSquare size={13} />
                  <span>Message +94 77 XXXXXXX</span>
                </a>
              </div>
            </div>

            {/* Inquiry form */}
            <div className="bg-white border border-[#E5E2DA] p-6 space-y-4">
              <h3 className="font-serif text-base text-[#2D4635] font-semibold border-b border-[#E5E2DA] pb-2">Logistics Message Box</h3>
              
              {!inquirySubmitted ? (
                <form onSubmit={handleGeneralInquiry} className="space-y-3.5">
                  <div>
                    <label className="block text-[9px] font-mono uppercase text-stone-600 mb-1 font-bold">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="Enter your support email..."
                      value={emailInquiry}
                      onChange={(e) => setEmailInquiry(e.target.value)}
                      className="w-full bg-[#FDFCFB] border border-[#E5E2DA] px-3 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C19A6B]"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono uppercase text-stone-600 mb-1 font-bold">Write Your Inquiry</label>
                    <textarea
                      required
                      placeholder="Ask about pack delivery timeline, customs duties, recipes, or custom assistance..."
                      rows={4}
                      value={messageInquiry}
                      onChange={(e) => setMessageInquiry(e.target.value)}
                      className="w-full bg-[#FDFCFB] border border-[#E5E2DA] px-3 py-2.5 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C19A6B]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#2D4635] hover:bg-[#1a2c1f] text-white font-mono text-xs uppercase tracking-widest py-3 font-semibold transition-all cursor-pointer"
                  >
                    Submit Support Ticket
                  </button>
                </form>
              ) : (
                <div className="p-6 text-center space-y-3 animate-fade-in text-xs text-[#52504A]">
                  <ShieldCheck size={32} className="text-[#C19A6B] mx-auto" />
                  <h4 className="font-serif text-[#2D4635] font-bold">Ticket Registered Inside Workspace</h4>
                  <p>We recorded your message block. Colombo logistics desk responds within 12 hours max.</p>
                  <button
                    onClick={() => setInquirySubmitted(false)}
                    className="text-stone-500 underline font-mono text-[10px] hover:text-[#2D4635] cursor-pointer"
                  >
                    Send another ticket
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Global separate pages entryways (For Specs and Recipes) */}
        <div className="bg-[#F5F2ED]/40 py-16 border-y border-[#E5E2DA]">
          <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 text-center md:text-left">
            <div className="p-8 bg-white border border-[#E5E2DA] space-y-4">
              <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Detailed analysis</span>
              <h3 className="font-serif text-xl text-[#2D4635] font-normal">Physical & Botanical Specifications</h3>
              <p className="text-xs text-[#52504A]">View close-up heavy metal screening certifications, 120-mesh matrix guidelines, and dry moisture indexes on our dynamic specifications sheet page.</p>
              <button onClick={() => setActivePage("product")} className="text-xs font-mono text-[#C19A6B] font-bold hover:underline inline-flex items-center gap-1.5 cursor-pointer">
                <span>View Specs Page</span> <ArrowRight size={13} />
              </button>
            </div>
            <div className="p-8 bg-white border border-[#E5E2DA] space-y-4">
              <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Kitchen Guides</span>
              <h3 className="font-serif text-xl text-[#2D4635] font-normal">6 Creative Recipe Preparation Cards</h3>
              <p className="text-xs text-[#52504A]">Incorporate moringa flawlessly into morning beverages, creamy Greek bowls, or savory vegetables and curries without high convective heat decay.</p>
              <button onClick={() => setActivePage("recipes")} className="text-xs font-mono text-[#C19A6B] font-bold hover:underline inline-flex items-center gap-1.5 cursor-pointer">
                <span>View Recipes Page</span> <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- PAGE: PRODUCT SPECIFICATIONS ---
  if (activePage === "product") {
    // Renders the Product Specifications Page
    return (
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 animate-fade-in space-y-12 text-xs text-stone-700 leading-relaxed select-none">
        
        {/* Header */}
        <div className="space-y-4 text-center pb-6 border-b border-[#E5E2DA]">
          <div className="inline-flex items-center gap-2 bg-[#F5F2ED] border border-[#E5E2DA] text-[#2D4635] px-3.5 py-1.5 font-mono text-[9px] uppercase font-bold tracking-widest">
            <Award size={12} className="text-[#C19A6B]" />
            <span>Official Laboratory Specifications Sheet</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif text-[#2D4635] font-normal leading-tight tracking-tight">
            Physical, Chemical & Botanical Standards
          </h1>
          <p className="text-[#52504A] text-xs max-w-2xl mx-auto leading-relaxed">
            Our single-origin moringa leaves are harvested, shade-dehydrated at 38°C and ground under pristine sanitary parameters in Northern Sri Lanka. Detailed chemical clearance and physical specifications are fully transparent below.
          </p>
        </div>

        {/* 1. Compare Grid Table */}
        <div className="bg-white border border-[#E5E2DA] p-6 md:p-8 space-y-6">
          <div className="border-b border-stone-200 pb-3">
            <h2 className="font-serif text-xl text-[#2D4635] font-normal">Grid Comparison: Jaffna Peninsula Premium vs. Standard Commodity</h2>
            <p className="text-[11px] text-stone-500 mt-0.5">Physical matrices and micro-milling solubility ratings compared accurately.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="border-b border-[#E5E2DA] text-[9px] font-mono uppercase tracking-wider text-[#C19A6B] bg-[#FDFCFB]">
                  <th className="py-3 px-4 font-bold">Parameter Category</th>
                  <th className="py-3 px-4 font-bold bg-[#F5F2ED]/50 text-[#2D4635]">Jaffna Peninsula Standard</th>
                  <th className="py-3 px-4 font-bold">Typical Import Commodity</th>
                  <th className="py-3 px-4 font-bold">Impact Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 font-medium">
                <tr>
                  <td className="py-3.5 px-4 font-serif font-bold text-[#1A1A1A]">Ingredient Integrity</td>
                  <td className="py-3.5 px-4 bg-[#F5F2ED]/30 text-emerald-800 font-bold">✔ 100% Pure Moringa Leaf</td>
                  <td className="py-3.5 px-4 text-stone-400">Mixed stems & custom filler additives</td>
                  <td className="py-3.5 px-4 text-stone-500">Absolute culinary safety</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-serif font-bold text-[#1A1A1A]">Mesh Screen Rating</td>
                  <td className="py-3.5 px-4 bg-[#F5F2ED]/30 text-emerald-800 font-bold">✦ Fine 120-Mesh Matrix</td>
                  <td className="py-3.5 px-4 text-stone-500">40-60 Mesh (Gritty/Sandy)</td>
                  <td className="py-3.5 px-4 text-stone-500">Instant silk-fine solubility</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-serif font-bold text-[#1A1A1A]">Thermal Cure Profile</td>
                  <td className="py-3.5 px-4 bg-[#F5F2ED]/30 text-emerald-800 font-bold">✦ Solar Restrained (38°C MAX)</td>
                  <td className="py-3.5 px-4 text-stone-500">High Mechanical Heat (Scorched)</td>
                  <td className="py-3.5 px-4 text-stone-500">Chlorophyll & natural scent locked</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-serif font-bold text-[#1A1A1A]">Lead (Pb) Level</td>
                  <td className="py-3.5 px-4 bg-[#F5F2ED]/30 text-emerald-800 font-bold">&lt; 0.25 ppm (Cleared)</td>
                  <td className="py-3.5 px-4 text-stone-500">Uncontrolled (Up to 5.0ppm)</td>
                  <td className="py-3.5 px-4 text-stone-500">Pristine taproot minerals only</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-serif font-bold text-[#1A1A1A]">Arsenic (As) Level</td>
                  <td className="py-3.5 px-4 bg-[#F5F2ED]/30 text-emerald-800 font-bold">&lt; 0.20 ppm (Cleared)</td>
                  <td className="py-3.5 px-4 text-stone-500">Unfiltered / Unmonitored</td>
                  <td className="py-3.5 px-4 text-stone-500">Strictly tested safe limits</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-serif font-bold text-[#1A1A1A]">Moisture Level</td>
                  <td className="py-3.5 px-4 bg-[#F5F2ED]/30 text-emerald-800 font-bold">✔ Strict &lt; 6.5% limit</td>
                  <td className="py-3.5 px-4 text-stone-500">Variable (8.0% - 11.0%)</td>
                  <td className="py-3.5 px-4 text-stone-500">Stable dry-state aroma locked</td>
                </tr>
                <tr>
                  <td className="py-3.5 px-4 font-serif font-bold text-[#1A1A1A]">Synthetic Claims</td>
                  <td className="py-3.5 px-4 bg-[#F5F2ED]/30 text-emerald-800 font-bold">✔ 0.00% Pesticides or Additives</td>
                  <td className="py-3.5 px-4 text-stone-400">Trace additives detected</td>
                  <td className="py-3.5 px-4 text-stone-500">Pure nature, honest sourcing</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 2. Interactive Purity Lab Audit Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          <div className="md:col-span-4 p-6 bg-[#2D4635] text-[#FDFCFB] border border-[#C19A6B]/20 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">SANITY CONTROLLERS</span>
              <h3 className="font-serif text-2xl text-white font-normal leading-tight">Dynamic Spec Parameters</h3>
              <p className="text-[11px] text-[#E5E2DA] leading-relaxed">
                Click parameters to check live lab ratings. We track heavy metals trace markers, color aesthetics, and moisture indexes closely.
              </p>
            </div>
            
            <div className="space-y-2 mt-6">
              {[
                { id: "heavy_metals", label: "Chemical Clearance" },
                { id: "sensory", label: "Sensory Index (Click details)" },
                { id: "microbiology", label: "Microbials & Yeasts Statement" }
              ].map((subTab) => (
                <button
                  key={subTab.id}
                  onClick={() => setActiveSpecDetailTab(subTab.id as any)}
                  className={`w-full text-left py-2.5 px-3 rounded-none font-mono text-[10px] uppercase font-bold tracking-wider transition-all border cursor-pointer block ${
                    activeSpecDetailTab === subTab.id
                      ? "bg-[#C19A6B] text-stone-900 border-[#C19A6B]"
                      : "bg-[#1c2e21] text-stone-300 border-white/10 hover:border-white/20"
                  }`}
                >
                  {subTab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-8 p-6 md:p-8 bg-white border border-[#E5E2DA] flex flex-col justify-between">
            {activeSpecDetailTab === "heavy_metals" && (
              <div className="space-y-4 font-sans">
                <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-wider block">LAB COORDINATES REPORT</span>
                <h4 className="font-serif text-lg text-[#2D4635] font-semibold">ICP-MS Heavy Metal Clearances</h4>
                <p className="text-[11px] text-stone-600 leading-relaxed">
                  Processed on raw dehydrated plant fibers. Highly stable alkaline limestone soils of northern dry plain Jaffna yield superior, secure trace mineral results compared to clay-heavy wet-zone plantations.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="p-3.5 bg-stone-50 border border-[#E5E2DA]/80 space-y-1">
                    <span className="font-mono text-[9px] text-[#C19A6B] block">LEAD (Pb) CONTENT</span>
                    <span className="text-sm font-bold text-stone-900">&lt; 0.25 ppm</span>
                    <span className="text-[9px] text-[#2D4635] font-mono font-semibold block">✔ CLEARED DETECTOR LIMIT</span>
                  </div>
                  <div className="p-3.5 bg-stone-50 border border-[#E5E2DA]/80 space-y-1">
                    <span className="font-mono text-[9px] text-[#C19A6B] block">ARSENIC (As) CONTENT</span>
                    <span className="text-sm font-bold text-stone-900">&lt; 0.20 ppm</span>
                    <span className="text-[9px] text-[#2D4635] font-mono font-semibold block">✔ CLEARED DETECTOR LIMIT</span>
                  </div>
                  <div className="p-3.5 bg-stone-50 border border-[#E5E2DA]/80 space-y-1">
                    <span className="font-mono text-[9px] text-[#C19A6B] block">CADMIUM (Cd) CONTENT</span>
                    <span className="text-sm font-bold text-stone-900">&lt; 0.10 ppm</span>
                    <span className="text-[9px] text-[#2D4635] font-mono font-semibold block">✔ ICP-MS EXCEEDED</span>
                  </div>
                  <div className="p-3.5 bg-stone-50 border border-[#E5E2DA]/80 space-y-1">
                    <span className="font-mono text-[9px] text-[#C19A6B] block">MERCURY (Hg) CONTENT</span>
                    <span className="text-sm font-bold text-stone-900">&lt; 0.05 ppm</span>
                    <span className="text-[9px] text-[#2D4635] font-mono font-semibold block">✔ STRICT WATER RECTIFIED</span>
                  </div>
                </div>
              </div>
            )}

            {activeSpecDetailTab === "sensory" && (
              <div className="space-y-4">
                <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-wider block">INTERACTIVE SENSORY PROFILER</span>
                <h4 className="font-serif text-lg text-[#2D4635] font-semibold">Tweak Slider To Discover Scent & Taste Logs</h4>
                <p className="text-[11px] text-stone-600">
                  Our mesh rating ensures complete dissolve, yet sensory levels depend on water temp and dosage. Move the sliders to coordinate your palate:
                </p>
                <div className="space-y-3.5 pt-2">
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[10px]">
                      <span>AROMA INTENSITY (Herbaceous Green Tea Notes)</span>
                      <span className="text-[#C19A6B] font-bold">{sensoryAroma}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="100"
                      value={sensoryAroma}
                      onChange={(e) => setSensoryAroma(parseInt(e.target.value))}
                      className="w-full accent-[#C19A6B] bg-[#F5F2ED] h-1.5 rounded-none cursor-pointer"
                    />
                    <p className="text-[10px] text-stone-400 italic font-mono">
                      {sensoryAroma < 70 ? "• Mild scent profile. Perfect for subtle smoothies." : "• Deep aroma. Reminiscent of fresh seaweed & bright green tea leaves."}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[10px]">
                      <span>TASTE PROFILE (Peppery Mustard & Earthy Spinach)</span>
                      <span className="text-[#C19A6B] font-bold">{sensoryTaste}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="100"
                      value={sensoryTaste}
                      onChange={(e) => setSensoryTaste(parseInt(e.target.value))}
                      className="w-full accent-[#C19A6B] bg-[#F5F2ED] h-1.5 rounded-none cursor-pointer"
                    />
                    <p className="text-[10px] text-stone-400 italic font-mono">
                      {sensoryTaste < 70 ? "• Smooth spinach, virtually zero botanical kick." : "• Robust, authentic peppery finishes of healthy, dry-zone calcium taproots."}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between font-mono text-[10px]">
                      <span>MESH TEXTURE RESOLUTION (Smooth Solubility)</span>
                      <span className="text-[#C19A6B] font-bold">{sensoryTexture}%</span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="100"
                      value={sensoryTexture}
                      onChange={(e) => setSensoryTexture(parseInt(e.target.value))}
                      className="w-full accent-[#C19A6B] bg-[#F5F2ED] h-1.5 rounded-none cursor-pointer"
                    />
                    <p className="text-[10px] text-stone-400 italic font-mono">
                      {sensoryTexture < 80 ? "• Standard coarse stir, slow settling." : "• Exceptional 120-mesh matrix silk. Stirs seamlessly with warm water, yogurt or smoothies."}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeSpecDetailTab === "microbiology" && (
              <div className="space-y-4">
                <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-wider block">BIOLOGICAL STANDARDS STATEMENT</span>
                <h4 className="font-serif text-lg text-[#2D4635] font-semibold">Strict Dehydration & Sanitation Protocols</h4>
                <p className="text-[11px] text-stone-600">
                  Because our leaves do not experience scorching mechanical ovens, we employ advanced solar convection dehydration chambers. Fresh air undergoes particulate filtration, holding the leaves securely at 38°C until critical dry state is registered.
                </p>
                <div className="bg-[#FDFCFB] border border-[#E5E2DA] p-4 text-[10px] space-y-2 font-mono">
                  <div className="flex justify-between text-stone-700">
                    <span>Total Plate Count (TPC):</span>
                    <span className="font-bold text-emerald-800">&lt; 1,000 CFU/g (Prisinely low)</span>
                  </div>
                  <div className="flex justify-between text-stone-700">
                    <span>Yeasts & Moulds Count:</span>
                    <span className="font-bold text-emerald-800">&lt; 100 CFU/g (Ideal sanitary safe)</span>
                  </div>
                  <div className="flex justify-between text-stone-700">
                    <span>E. coli & Salmonella presence:</span>
                    <span className="font-bold text-emerald-800">ABSENT / 10g (Strict sanitary protocol)</span>
                  </div>
                  <div className="flex justify-between text-[#2D4635] font-bold border-t border-[#E5E2DA] pt-2">
                    <span>Food Sanitary Qualification:</span>
                    <span>PASS (100% Export Ready)</span>
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-stone-200 flex justify-between items-center text-[10px] font-mono text-stone-500">
              <span className="flex items-center gap-1 font-semibold text-[#2D4635]">
                <ShieldCheck size={12} className="text-[#C19A6B]" /> Continuous Batch ID: #409-LP
              </span>
              <span>Updated: May 2026</span>
            </div>
          </div>

        </div>

        {/* 3. Suggested Servings Guide & Gradual Dosing */}
        <div className="bg-[#F5F2ED]/40 border border-[#E5E2DA] p-6 md:p-8 space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-[0.16em] block">ROUTINE SYSTEM</span>
            <h3 className="font-serif text-xl text-[#2D4635] font-normal">How to Introduce Ultra-Fine Moringa Leaf Powder</h3>
            <p className="text-[11px] text-[#52504A]">
              Because botanical leaves fibers are highly dense in minerals, we strongly suggest introducing Moringa into your morning cups or bowls in gradual, progressive doses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {[
              {
                step: "01",
                phaseName: "Introduction Phase",
                amount: "1/2 Teaspoon (2.5g)",
                frequency: "Once Daily / Morning",
                target: "Mix into morning smoothies, oatmeal oats, or stir with plain Greek yogurt to comfortably adapt your palette and digestion.",
                adaptation: "7 Days Duration"
              },
              {
                step: "02",
                phaseName: "Optimum Baseline",
                amount: "1 Teaspoon (5.0g)",
                frequency: "Once Daily / Morning",
                target: "Standard adult portion. Whisk into warm herbal tea with honey and lemon, or stir into warm savory lentils when off fire.",
                adaptation: "Everyday Wellness Standard"
              },
              {
                step: "03",
                phaseName: "Culinary Professional",
                amount: "1.5 Teaspoons (7.5g)",
                frequency: "Split (Morning & Evening)",
                target: "Ideal for cooking-intensive households. Incorporate into coconut salad dressing, hummus dips, or vegetable curries right before serving.",
                adaptation: "Active Culinary Adaption Only"
              }
            ].map((dosing, idx) => (
              <div key={idx} className="bg-white border border-[#E5E2DA] p-5 space-y-3.5 relative">
                <span className="absolute top-4 right-4 text-xs font-mono font-bold text-stone-300">STAGE {dosing.step}</span>
                <div>
                  <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-wider block">{dosing.phaseName}</span>
                  <div className="font-serif text-[#2D4635] text-base font-bold mt-1">{dosing.amount}</div>
                  <span className="text-[10px] font-mono text-stone-500">{dosing.frequency}</span>
                </div>
                <p className="text-[11px] text-[#52504A] leading-relaxed border-t border-[#E5E2DA] pt-2">
                  {dosing.target}
                </p>
                <div className="bg-stone-50 p-2 text-center font-mono text-[9px] font-bold text-[#2D4635] border border-stone-100">
                  Adaptation Window: {dosing.adaptation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global Return CTA bar */}
        <div className="pt-6 text-center border-t border-[#E5E2DA]">
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => setActivePage("shop")}
              className="bg-[#2D4635] hover:bg-[#1a2c1f] text-white font-mono text-[10px] uppercase tracking-widest px-6 py-3 font-bold cursor-pointer transition-all inline-flex items-center justify-center gap-1.5"
            >
              <span>Return to E-Boutique Store</span>
            </button>
            <button
              onClick={() => setActivePage("recipes")}
              className="bg-transparent hover:bg-[#F5F2ED] text-[#2D4635] border border-[#2D4635] font-mono text-[10px] uppercase tracking-widest px-6 py-3 font-bold cursor-pointer transition-all inline-flex items-center justify-center gap-1.5"
            >
              <span>Browse 16 Recipe Cards</span> <ArrowRight size={12} />
            </button>
          </div>
        </div>

      </div>
    );
  }

  // --- PAGE: RECIPES & CULINARY CARDS ---
  if (activePage === "recipes") {
    // Array of 16 highly premium recipes (originally 6, expanded with 10 more to total 16)
    const RECIPES_DATABASE = [
      {
        id: 1,
        title: "Morning Energizer Smoothie",
        category: "drinks",
        difficulty: "Easy",
        time: "3 mins",
        ingredients: [
          "1/2 Teaspoon Jaffna Moringa Powder",
          "1 Sweet ripe banana",
          "1/2 Crisp green apple",
          "1 Cup Organic baby spinach",
          "1 Cup Chilled creamy oat milk"
        ],
        steps: [
          "Combine the banana, apple, spinach, and oat milk in a high-speed blender.",
          "Add the ultra-fine Moringa powder last to ensure it stays suspended.",
          "Blend on high for 45-60 seconds until completely uniform and verdant green.",
          "Pour immediately into a chilled glass and consume to retain raw antioxidant active properties."
        ],
        tip: "Moringa acts as an earth-toned anchor. Keeping fruits chilled provides a crisp, bright contrast."
      },
      {
        id: 2,
        title: "Warm Peninsula Herbal Tea",
        category: "drinks",
        difficulty: "Easy",
        time: "2 mins",
        ingredients: [
          "1/2 Teaspoon Jaffna Moringa Powder",
          "1 Cup Warm spring water (heated to 70°C)",
          "1 Teaspoon Raw botanical honey",
          "1 Wedge of fresh yellow lemon"
        ],
        steps: [
          "Heat water strictly to 70°C (158°F). Do not boil or use high microwave timers.",
          "Add Moringa powder to your tea cup. Pour warm water over the powder gradually.",
          "Whisk thoroughly using a bamboo matcha whisk or a handheld milk frother.",
          "Squeeze the fresh lemon, stir in the raw organic honey, and enjoy hot."
        ],
        tip: "Water above 80°C instantly degrades the delicate enzymes and lively emerald color of the leaf."
      },
      {
        id: 3,
        title: "Creamy Jaffna Greek Bowl",
        category: "bowls",
        difficulty: "Easy",
        time: "2 mins",
        ingredients: [
          "1/2 Teaspoon Jaffna Moringa Powder",
          "1 Cup Rich plain Greek yogurt (or coconut yogurt)",
          "1 Tablespoon Raw almonds, sliced",
          "1 Teaspoon Peninsula honey or maple syrup"
        ],
        steps: [
          "Spoon the chilled Greek yogurt into a minimalist ceramic breakfast bowl.",
          "Sift the Moringa powder over the surface to prevent tiny clumping.",
          "Using a spoon, slowly swirl-mix the powder until the yogurt becomes pastel green.",
          "Garnish with sliced raw almonds, and stream the raw honey on top."
        ],
        tip: "Greek yogurt's lipid structure naturally binds and masks any raw peppery green notes."
      },
      {
        id: 4,
        title: "Traditional Red Lentil Dhal Infusion",
        category: "savory",
        difficulty: "Medium",
        time: "20 mins",
        ingredients: [
          "1 Teaspoon Jaffna Moringa Powder",
          "2 Cups Clean split red lentils",
          "1/2 Cup Light coconut milk",
          "1/2 Cup Diced onion, minced garlic, spices (turmeric, cumin, mustard seeds)"
        ],
        steps: [
          "Boil red lentils in water with turmeric and salt until incredibly creamy.",
          "In a separate pan, temper mustard seeds, cumin, coconut oil, and onion, then stir into lentils.",
          "In the final 60 seconds of cooking, pour in the light coconut milk and turn off the burner completely.",
          "Sift in the Moringa powder, stir thoroughly through the warm dhal, and cover with a lid for 1 min."
        ],
        tip: "Never boil Moringa powder inside the lentil soup. Residual pot heat is enough to bloom the flavor without decay."
      },
      {
        id: 5,
        title: "Slow-Stir Coconut Curry Garnish",
        category: "savory",
        difficulty: "Medium",
        time: "25 mins",
        ingredients: [
          "1 Teaspoon Jaffna Moringa Powder",
          "2 Cups Fresh mixed vegetables (pumpkin, beans, potatoes)",
          "1 Cup Thick coconut cream",
          "1 Stem of fresh curry leaves"
        ],
        steps: [
          "Simmer pumpkin, potatoes, and vegetables in mild curry broth with curry leaves.",
          "Pour in thick coconut cream. Stir and simmer until vegetables are completely tender.",
          "Remove the curry pot from the live flame burner completely and let cool for 2 minutes.",
          "Strew Moringa powder evenly over the stew, fold together smoothly, and serve over rice."
        ],
        tip: "Low-heat integration is the cornerstone of preserving the raw minerals of single-origin terroir leaves."
      },
      {
        id: 6,
        title: "Peninsula Vinaigrette Dressing",
        category: "dressings",
        difficulty: "Easy",
        time: "5 mins",
        ingredients: [
          "1/2 Teaspoon Jaffna Moringa Powder",
          "3 Tablespoons Cold-pressed premium olive oil",
          "1 Tablespoon Sand-filtered raw lemon juice",
          "1/2 Teaspoon Dijon mustard",
          "Freshly cracked black pepper & sea salt"
        ],
        steps: [
          "Whisk the Dijon mustard and fresh lemon juice together in a small mixing jar.",
          "Gradually stream in cold-pressed olive oil while whisking vigorously to create emulsification.",
          "Add the Moringa powder, sea salt, and black pepper.",
          "Shake or whisk until uniform, then drizzle over fresh cucumber, tomato, or arugula greens."
        ],
        tip: "Natural plant lipids in cold-pressed oils drastically enhance the bioavailability of Moringa's nutrients."
      },
      {
        id: 7,
        title: "Green Botanical Hummus Swirl",
        category: "dressings",
        difficulty: "Easy",
        time: "4 mins",
        ingredients: [
          "1 Teaspoon Jaffna Moringa Powder",
          "1 Cup Smooth tahini-rich chickpea hummus",
          "1 Tablespoon Premium sesame oil or raw olive oil"
        ],
        steps: [
          "Empty your chickpea hummus into a small decorative serving bowl.",
          "Sift in the Moringa powder directly. Use a small fork to stir-marinate thoroughly.",
          "Once the hummus is an elegant sage-green shade, create a shallow well in the center using your spoon.",
          "Fill the well with raw olive oil, and garnish with paprika or extra whole chickpeas."
        ],
        tip: "Perfect as an elegant appetizer dipping card with whole cucumber spears or flat bread chips."
      },
      {
        id: 8,
        title: "Steel-Cut Oats Green Fold",
        category: "bowls",
        difficulty: "Easy",
        time: "8 mins",
        ingredients: [
          "1/2 Teaspoon Jaffna Moringa Powder",
          "1 Cup Whole rolled steel-cut oats",
          "1.5 Cups Chilled almond milk",
          "1/2 Banana, sliced",
          "A pinch of ground cinnamon & brown sugar"
        ],
        steps: [
          "Cook oats in almond milk on medium heat until creamy and thick.",
          "Turn off the burner. Remove the saucepan from the stove entirely.",
          "Let cool for 2 minutes to eatable temperature, then fold in Moringa powder completely.",
          "Top with the sliced banana banana, brown sugar elements, and a delicate dusting of cinnamon."
        ],
        tip: "The natural starch of oats locks in the leaf compounds, releasing clean energy steadily."
      },
      {
        id: 9,
        title: "Avocado Toast Botanical Dusting",
        category: "bowls",
        difficulty: "Easy",
        time: "4 mins",
        ingredients: [
          "1/4 Teaspoon Jaffna Moringa Powder",
          "1 Crusty slice of fresh sourdough bread",
          "1/2 Creamy Hass avocado",
          "Chili flakes & flaked grey sea salt"
        ],
        steps: [
          "Toast your sourdough bread slice until beautifully golden and crisp.",
          "Mash the fresh avocado on top of the warm crusty bread surface.",
          "Lightly dust the avocado surface with the raw Moringa leaf powder to secure a green coating.",
          "Garnish with flaked sea salt and chili flakes for a peppery, crunch-bite morning meal."
        ],
        tip: "An elegant, completely raw preparation that takes absolute zero cooking."
      },
      {
        id: 10,
        title: "The Pure Green Botanical Shake",
        category: "drinks",
        difficulty: "Easy",
        time: "2 mins",
        ingredients: [
          "1/2 Teaspoon Jaffna Moringa Powder",
          "1.5 Cups Chilled raw coconut water",
          "1/2 Green lime, juiced",
          "4 Fresh green mint leaves"
        ],
        steps: [
          "Fill an ergonomic sports shaker bottle with ice cubes.",
          "Pour in the chilled sugar-free coconut water and lime juice.",
          "Slide in the Moringa powder and raw mint leaves.",
          "Cap and shake vigorously for 15 seconds. Strain into a tall glass with fresh ice."
        ],
        tip: "A supreme, low-calorie rehydration drink packed with natural electrolytes."
      },
      {
        id: 11,
        title: "Morning Matcha-Moringa Latte",
        category: "drinks",
        difficulty: "Easy",
        time: "4 mins",
        ingredients: [
          "1/4 Teaspoon Jaffna Moringa Powder",
          "1/2 Teaspoon Japanese ceremonial matcha",
          "1 Cup Unsweetened almond or cashew milk",
          "1 Teaspoon Maple syrup or stevia extract"
        ],
        steps: [
          "Sift Matcha and Moringa powders together in a small bamboo tea bowl.",
          "Pour 2 oz of warm water (70°C) and whisk rapidly in 'W' motions until frothy.",
          "Heat almond milk gently to drinking temperature without boiling, then froth using a wand.",
          "Pour frothed almond milk over the Matcha-Moringa tea base, and stir in the maple syrup."
        ],
        tip: "Matches Moringa's grassy minerals with Matcha's amino caffeine for sustained alert focus."
      },
      {
        id: 12,
        title: "Garden Herbed Cream Cheese",
        category: "dressings",
        difficulty: "Easy",
        time: "4 mins",
        ingredients: [
          "1/2 Teaspoon Jaffna Moringa Powder",
          "4 Ounces Soft whipped cream cheese",
          "1/2 Teaspoon Minced garlic paste",
          "1 Tablespoon Mixed minced chives and dill"
        ],
        steps: [
          "Allow cream cheese to reach room temperature in a whipping bowl.",
          "Add garlic paste, minced chives, and dill into the cream cheese.",
          "Fold in the Moringa powder smoothly until the cheese shows beautiful herbs speckles.",
          "Spread on warm toasted multigrain bagels, or store in a jar chilled for up to 3 days."
        ],
        tip: "Adds a dynamic vegetable trace punch to a standard dairy or vegan lunch carb."
      },
      {
        id: 13,
        title: "Wholesome Quirky Quinoa Medley",
        category: "savory",
        difficulty: "Medium",
        time: "15 mins",
        ingredients: [
          "1 Teaspoon Jaffna Moringa Powder",
          "2 Cups Fluffy cooked gold quinoa",
          "1 Cup Steamed baby peas and diced carrots",
          "1 Tablespoon Single-origin olive oil"
        ],
        steps: [
          "Steam the diced carrots and peas in a steamer basket until tender-crisp.",
          "In a large bowl, toss the cooked warm quinoa with vegetables and premium olive oil.",
          "Wait 1-2 minutes for the pan steam to adapt down slightly.",
          "Sprinkle the Moringa powder cleanly over the quinoa, toss thoroughly, and plate."
        ],
        tip: "Excellent healthy fiber lunch bowl that ensures you keep the powder safe from high stove temperatures."
      },
      {
        id: 14,
        title: "Botanical Pesto Pasta Stir-In",
        category: "savory",
        difficulty: "Medium",
        time: "12 mins",
        ingredients: [
          "1 Teaspoon Jaffna Moringa Powder",
          "2 Cups Cooked al dente penne pasta",
          "3 Tablespoons Fresh garlic-basil pesto sauce",
          "1 Tablespoon Pine nuts, toasted"
        ],
        steps: [
          "Boil penne pasta in salted water, drain fully, and let sit in a colander.",
          "In a spacious serving bowl, drop the pasta and add the basilic pesto.",
          "Add the Moringa powder, and stir with pasta spoons until every noodle is glossy and green.",
          "Scatter toasted pine nuts over the pasta and serve immediately."
        ],
        tip: "Moringa perfectly blends with basil, adding a robust spinach depth without altering coordinates."
      },
      {
        id: 15,
        title: "Emerald Green Chia Seed Pudding",
        category: "bowls",
        difficulty: "Easy",
        time: "5 mins",
        ingredients: [
          "1/2 Teaspoon Jaffna Moringa Powder",
          "3 Tablespoons Raw black chia seeds",
          "1 Cup Chilled almond milk",
          "1/2 Teaspoon Vanilla extract"
        ],
        steps: [
          "In a small mason jar, combine the black chia seeds and Moringa powder.",
          "Pour in the chilled almond milk and vanilla extract.",
          "Whisk or shake vigorously with a lid on for 1 minute to prevent seeds from clumping.",
          "Cap the jar tightly and place in the refrigerator overnight. Serve chilled topped with blueberries."
        ],
        tip: "Perfect prebiotic breakfast bowl that slow-releases rich raw dietary fibers."
      },
      {
        id: 16,
        title: "Cool Garden Cucumber Gazpacho",
        category: "savory",
        difficulty: "Medium",
        time: "10 mins",
        ingredients: [
          "1 Teaspoon Jaffna Moringa Powder",
          "2 Clean English cucumbers, peeled",
          "1 Crisp celery stalk, trimmed",
          "1/4 Cup Clean fresh mint leaves",
          "1 Tablespoon Cold-pressed extra-virgin olive oil"
        ],
        steps: [
          "Chop cucumbers and celery into small chunks for easy blending.",
          "Add cucumbers, celery, fresh mint leaves, and olive oil to your blender canister.",
          "Spoon in the Moringa powder, then puree everything on high speed until glassy smooth.",
          "Pour into soup bowls, chill in the refrigerator for 1 hour, and garnish with cucumber slices."
        ],
        tip: "An entirely raw culinary dish that perfectly integrates Moringa in stable cold liquids."
      }
    ];

    // Filter implementation
    const filteredRecipes = RECIPES_DATABASE.filter((recipe) => {
      const matchesCategory = recipeCategory === "all" || recipe.category === recipeCategory;
      const matchesSearch =
        recipe.title.toLowerCase().includes(recipeSearchQuery.toLowerCase()) ||
        recipe.ingredients.some((ing) => ing.toLowerCase().includes(recipeSearchQuery.toLowerCase())) ||
        recipe.tip.toLowerCase().includes(recipeSearchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    return (
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 animate-fade-in space-y-12 text-xs text-stone-700 leading-relaxed select-none">
        
        {/* Header */}
        <div className="space-y-4 text-center pb-6 border-b border-[#E5E2DA]">
          <div className="inline-flex items-center gap-2 bg-[#F5F2ED] border border-[#E5E2DA] text-[#2D4635] px-3.5 py-1.5 font-mono text-[9px] uppercase font-bold tracking-widest">
            <BookOpen size={12} className="text-[#C19A6B]" />
            <span>Moringa Culinary Library</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif text-[#2D4635] font-normal leading-tight tracking-tight">
            16 Creative Recipe Preparation Cards
          </h1>
          <p className="text-[#52504A] text-xs max-w-2xl mx-auto leading-relaxed">
            Moringa leaf powder is a pristine, raw, high-calcium culinary garnish. To fully conserve its natural plant enzymes and bright chlorophyll green, always stir or whisk without high constructive heat or direct boiling.
          </p>
        </div>

        {/* Dynamic Category Filtering and Search Section */}
        <div className="bg-white border border-[#E5E2DA] p-6 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between gap-4">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All Recipes (16)" },
              { id: "drinks", label: "Drinks & Shakes" },
              { id: "bowls", label: "Morning Bowls" },
              { id: "savory", label: "Savory Dishes" },
              { id: "dressings", label: "Dressings & Dips" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setRecipeCategory(tab.id as any)}
                className={`py-2 px-3.5 border transition-all text-[10px] font-mono uppercase font-bold tracking-widest cursor-pointer ${
                  recipeCategory === tab.id
                    ? "bg-[#2D4635] text-white border-[#2D4635]"
                    : "bg-white text-stone-600 border-[#E5E2DA] hover:bg-stone-50"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:max-w-xs shrink-0">
            <input
              type="text"
              placeholder="Search ingredient or title..."
              value={recipeSearchQuery}
              onChange={(e) => setRecipeSearchQuery(e.target.value)}
              className="w-full bg-[#FDFCFB] border border-[#E5E2DA] px-3.5 py-2 pl-9 rounded-none text-xs text-[#1A1A1A] focus:outline-none focus:border-[#C19A6B]"
            />
            <Search className="absolute left-3 top-2.5 text-stone-400" size={13} />
          </div>

        </div>

        {/* 16 Recipe Grid */}
        {filteredRecipes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredRecipes.map((recipe) => (
              <div key={recipe.id} className="bg-white border border-[#E5E2DA] p-6 md:p-8 space-y-5 hover:border-[#C19A6B]/50 transition-all flex flex-col justify-between">
                
                <div className="space-y-4">
                  {/* Category badging */}
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[9px] text-[#C19A6B] uppercase font-bold tracking-wider">
                      ✦ {recipe.category === "drinks" ? "Beverage / Drink" : recipe.category === "bowls" ? "Breakfast Cup" : recipe.category === "savory" ? "Cooked Entree" : "Salad Garnish/Dip"}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[9px] text-stone-400">
                      <span>• {recipe.difficulty}</span>
                      <span>• {recipe.time}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-xl text-[#2D4635] tracking-tight font-normal">
                    {recipe.title}
                  </h3>

                  {/* Ingredients array */}
                  <div className="space-y-1.5 pt-1">
                    <span className="font-mono text-[9px] text-stone-500 uppercase font-black tracking-wider block">Ingredients:</span>
                    <ul className="grid grid-cols-1 gap-1 pl-3.5 list-disc text-stone-600">
                      {recipe.ingredients.map((ing, idx) => {
                        // Calculate servings proportions dynamically!
                        let dynamicIng = ing;
                        if (recipeCalculatorServings !== 2 && (ing.includes("Teaspoon") || ing.includes("Cup") || ing.includes("Tablespoon") || ing.includes("Ounce") || ing.includes("Ounces"))) {
                          // Extract numbers to scale them elegantly
                          const match = ing.match(/^(\d+(?:\.\d+)?|\d+\/\d+)\s+(.+)$/);
                          if (match) {
                            let quantity = parseFloat(match[1]);
                            if (match[1] === "1/2") quantity = 0.5;
                            if (match[1] === "1/4") quantity = 0.25;
                            if (match[1] === "1.5") quantity = 1.5;
                            const scaled = (quantity * (recipeCalculatorServings / 2)).toFixed(2).replace(/\.00$/, "");
                            dynamicIng = `${scaled} ${match[2]}`;
                          }
                        }
                        return <li key={idx}>{dynamicIng}</li>;
                      })}
                    </ul>
                  </div>

                  {/* Steps */}
                  <div className="space-y-2 pt-2 border-t border-stone-100 font-sans">
                    <span className="font-mono text-[9px] text-stone-500 uppercase font-black tracking-wider block">Preparation Steps:</span>
                    <ol className="list-decimal pl-4.5 space-y-1.5 text-[#52504A]">
                      {recipe.steps.map((step, idx) => (
                        <li key={idx} className="pl-1 leading-relaxed text-[11px]">{step}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                {/* Chef Tip Callout */}
                <div className="p-3 bg-[#F5F2ED] border-l-2 border-[#C19A6B] text-[10px] text-[#52504A] leading-relaxed mt-4">
                  <span className="font-serif italic font-bold text-[#2D4635] block">Chef Heat Safety Tip:</span>
                  <p className="mt-0.5">{recipe.tip}</p>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center p-12 bg-white border border-[#E5E2DA]">
            <p className="font-serif text-[#2D4635] text-base">No recipes found matching your query limit.</p>
            <p className="text-xs text-stone-500 mt-1">Try resetting the filter tabs or typing common words like "lemon" or "mango".</p>
            <button
              onClick={() => { setRecipeCategory("all"); setRecipeSearchQuery(""); }}
              className="mt-4 px-4 py-2 bg-[#2D4635] text-white text-[10px] font-mono uppercase tracking-widest font-bold cursor-pointer"
            >
              Reset Recipe Library
            </button>
          </div>
        )}

        {/* 2. Dynamic Calculator Widget */}
        <div className="bg-[#2D4635] text-[#FDFCFB] border border-[#C19A6B]/20 p-6 md:p-8 space-y-6">
          <div className="max-w-xl">
            <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">INTERACTIVE CALCULATOR</span>
            <h3 className="font-serif text-2xl text-white font-normal mt-1">Culinary Proportion Calculator</h3>
            <p className="text-[11px] text-[#E5E2DA] mt-1 line-clamp-2">
              Our 120-mesh powder disperses beautifully, but quantities should scale with servings. Adjust the slider to automatically compute dynamic recipes ratios!
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 items-center">
            <div className="w-full sm:w-1/2 space-y-2">
              <div className="flex justify-between font-mono text-[10px] text-[#E5E2DA]">
                <span>SCALE SERVING CAPACITY:</span>
                <span className="text-[#C19A6B] font-bold">{recipeCalculatorServings} Servings</span>
              </div>
              <input
                type="range"
                min="1"
                max="8"
                step="1"
                value={recipeCalculatorServings}
                onChange={(e) => setRecipeCalculatorServings(parseInt(e.target.value))}
                className="w-full accent-[#C19A6B] bg-[#1c2e21] h-1.5 rounded-none cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-[#8C887D] font-mono">
                <span>1 Person</span>
                <span>4 People</span>
                <span>8 Guests max</span>
              </div>
            </div>

            <div className="w-full sm:w-1/2 bg-[#1c2e21] p-4 border border-white/10 text-[10px] space-y-2 font-mono text-stone-300">
              <div className="flex justify-between">
                <span>Computed Moringa Powder:</span>
                <span className="font-bold text-white text-xs">{(recipeCalculatorServings * 0.25).toFixed(2)} tsp total</span>
              </div>
              <div className="flex justify-between">
                <span>Recommended Dissolvent Temp:</span>
                <span className="font-bold text-white text-xs">&lt; 70°C (Warm optimal)</span>
              </div>
              <div className="flex justify-between">
                <span>Solubility Coefficient:</span>
                <span className="font-bold text-[#C19A6B] text-xs">99.8% (Instant mesh)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Return CTA bar */}
        <div className="pt-6 text-center border-t border-[#E5E2DA]">
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <button
              onClick={() => setActivePage("shop")}
              className="bg-[#2D4635] hover:bg-[#1a2c1f] text-white font-mono text-[10px] uppercase tracking-widest px-6 py-3 font-bold cursor-pointer transition-all inline-flex items-center justify-center gap-1.5"
            >
              <span>Return to E-Boutique Store</span>
            </button>
            <button
              onClick={() => setActivePage("product")}
              className="bg-transparent hover:bg-[#F5F2ED] text-[#2D4635] border border-[#2D4635] font-mono text-[10px] uppercase tracking-widest px-6 py-3 font-bold cursor-pointer transition-all inline-flex items-center justify-center gap-1.5"
            >
              <span>Review Heavy Metal Clearances</span> <ArrowRight size={12} />
            </button>
          </div>
        </div>

      </div>
    );
  }

  /**
   * PAGES 10, 11, 12: LEGAL COMPLIANCE
   */
  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-12 animate-fade-in space-y-6 text-xs text-stone-700 leading-relaxed">
      {activePage === "privacy" && (
        <>
          <div className="inline-flex items-center gap-2 bg-[#F5F2ED] border border-[#E5E2DA] text-[#2D4635] px-3 py-1 font-mono text-[9px] uppercase font-bold tracking-widest">
            <Shield size={12} className="text-[#C19A6B]" />
            <span>Digital Compliance Document</span>
          </div>
          <h1 className="text-3xl font-serif text-[#2D4635] font-normal border-b border-[#E5E2DA] pb-2">Consumer Privacy Protocol</h1>
          <p className="font-semibold text-[#1A1A1A] pt-2">Last Updated: May 2026. Global E-Commerce Codes.</p>
          <p>
            At Jaffna Moringa standard, we prioritize the secure handling and preservation of consumer data. This Policy governs all digital coordinates gathered when processing orders or support inquiries.
          </p>
          <h3 className="font-serif text-base text-[#2D4635] font-semibold pt-4">1. Information We Coordinate</h3>
          <p>
            We record your name, delivery address, destination region, and email solely to package consignments, calculate dynamic air freight rates, and generate tracking codes. Natively, we have zero mechanism to view, copy, or store raw credit card numbers.
          </p>
          <h3 className="font-serif text-base text-[#2D4635] font-semibold pt-4">2. Cookies & Navigation Coordinates</h3>
          <p>
            We use basic client cookies exclusively to manage simulated cart states and select destination estimates. We strictly prohibit selling, leasing, or renting customer database records to unverified promotional third-party services.
          </p>
          <div className="bg-[#FDFCFB] p-4 border border-[#E5E2DA] text-stone-500 italic mt-6">
            For specific compliance requests or database clearance, please contact support@jaffnamoringa.com.
          </div>
        </>
      )}

      {activePage === "terms" && (
        <>
          <div className="inline-flex items-center gap-2 bg-[#F5F2ED] border border-[#E5E2DA] text-[#2D4635] px-3 py-1 font-mono text-[9px] uppercase font-bold tracking-widest">
            <FileText size={12} className="text-[#C19A6B]" />
            <span>Compliance Guidelines</span>
          </div>
          <h1 className="text-3xl font-serif text-[#2D4635] font-normal border-b border-[#E5E2DA] pb-2">Terms & Conditions of Sale</h1>
          <p className="font-semibold text-[#1A1A1A] pt-2">Last Updated: May 2026. Registered Sri Lankan Sovereignty.</p>
          <p>
            By submitting simulated transactions on this website, buyers agree conceptually to be bound by the absolute logistics conditions outlined herein.
          </p>
          <h3 className="font-serif text-base text-[#2D4635] font-semibold pt-4">1. Currency & Dynamic Totaling</h3>
          <p>
            All prices and totals processed on this website are specified strictly in USD currency. We reserve the right to revise sizes and pricing at any interval based on agricultural seasons.
          </p>
          <h3 className="font-serif text-base text-[#2D4635] font-semibold pt-4">2. Carriage Cost & Borders Liability</h3>
          <p>
            The buyer is solely responsible for paying air freight carriage costs computed during purchase checkout. Import duties, local border tariffs, custom screenings, and localized taxes are strictly the financial responsibility of the buying party at destination customs desks.
          </p>
          <h3 className="font-serif text-base text-[#2D4635] font-semibold pt-4">3. Honest Dietary Advices</h3>
          <p>
            All botanical uses, servings guide metrics, and recipe cards listed are designed as mild culinary garnishes. Natural herbs must not substitute for professional medical counsel. We strictly avoid unrequested healthcare claims or certified synthetic-free labels.
          </p>
        </>
      )}

      {activePage === "returns" && (
        <>
          <div className="inline-flex items-center gap-2 bg-[#F5F2ED] border border-[#E5E2DA] text-[#2D4635] px-3 py-1 font-mono text-[9px] uppercase font-bold tracking-widest">
            <ShieldAlert size={12} className="text-[#C19A6B]" />
            <span>Sanitary Dry Leaf policy</span>
          </div>
          <h1 className="text-3xl font-serif text-[#2D4635] font-normal border-b border-[#E5E2DA] pb-3">Sanitary Returns & Refund Policy</h1>
          <p className="font-semibold text-[#1A1A1A] pt-2">Last Updated: May 2026. Sanitary Safety Standards.</p>
          <p>
            Moringa leaf powder is classified strictly as a raw dry botanical consumable. To protect general health and maintain pristine safety loops, we govern returns with absolute structure.
          </p>
          <h3 className="font-serif text-base text-[#2D4635] font-semibold pt-4">1. Sealed vs Opened Glassware</h3>
          <p>
            We cannot accept returns, and do not provide refunds, for any cosmetic glass apothecary jars or vessels that have had their safety seals broken, unsealed, or opened at destination regions.
          </p>
          <h3 className="font-serif text-base text-[#2D4635] font-semibold pt-4">2. Air Cargo Transit Damage</h3>
          <p>
            If your glass consignment arrives chipped, fractured, or shattered due to rough air freight handling, please email photographic evidence of the unopened parcel with transit tags to our support desk within 72 hours of delivery. We will courier an identical replacement glass vessel free of all shipping charges immediately.
          </p>
          <h3 className="font-serif text-base text-[#2D4635] font-semibold pt-4">3. Unopened Glass Vessels</h3>
          <p>
            Unopened glass jars in their original factory state and protective bubble cartons may be returned within 14 days of delivery. The buyer is responsible for coordinating and paying the return air shipping costs back to Colombo, Sri Lanka.
          </p>
        </>
      )}

      <div className="pt-6 text-center border-t border-[#E5E2DA] mt-8">
        <button
          onClick={() => setActivePage("shop")}
          className="bg-[#2D4635] hover:bg-[#1a2c1f] text-white font-mono text-[10px] uppercase tracking-widest px-6 py-3 font-bold cursor-pointer transition-all"
        >
          Return to E-Boutique shop
        </button>
      </div>
    </div>
  );
}
