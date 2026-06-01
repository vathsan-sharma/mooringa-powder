import React, { useState, useEffect } from "react";
import { 
  ShoppingCart, 
  Check, 
  Ship, 
  ShieldCheck, 
  Tag, 
  Sparkles, 
  Plus, 
  Minus, 
  ExternalLink, 
  Settings, 
  AlertCircle,
  ArrowRight,
  RotateCcw,
  ShoppingBag
} from "lucide-react";

interface RetailCartSimulatorProps {
  onFormSubmit: (message: string) => void;
  preselectedSize?: { size: 100 | 500 | 1000; timestamp: number } | undefined;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  usage: string;
  description: string;
  sizeLabel: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 100,
    name: "Morvica 100g Amber Glass Jar",
    price: 12.99,
    image: "/src/assets/images/morvica_100g_bottle_1780207867932.png",
    usage: "25–30 Days Routine",
    description: "Designed for beginners starting their simple green ritual. Sealed in chemical-free UV-protecting amber glassware.",
    sizeLabel: "100g Jar"
  },
  {
    id: 500,
    name: "Morvica 500g Frosted Apothecary Vessel",
    price: 39.99,
    image: "/src/assets/images/morvica_500g_bottle_1780207883734.png",
    usage: "3–4 Months Routine",
    description: "Our signature container: beautifully fumed frosted dark-green glass with an airtight natural walnut cork cork-stop.",
    sizeLabel: "500g Vessel"
  },
  {
    id: 1000,
    name: "Morvica 1kg Walnut Culinary Carafe",
    price: 69.99,
    image: "/src/assets/images/morvica_1kg_bottle_1780207903175.png",
    usage: "6–8 Months Routine",
    description: "The ultimate kitchen companion. Matte white luxury container with structural airtight solid-walnut cover.",
    sizeLabel: "1kg Carafe"
  }
];

export default function RetailCartSimulator({ onFormSubmit, preselectedSize }: RetailCartSimulatorProps) {
  // Multi-item quantities state with local storage persistence
  const [quantities, setQuantities] = useState<{ [key: number]: number }>(() => {
    try {
      const saved = localStorage.getItem("jaffna_moringa_cart_quantities");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          return {
            100: Math.max(0, Number(parsed[100]) || 0),
            500: Math.max(0, Number(parsed[500]) || 0),
            1000: Math.max(0, Number(parsed[1000]) || 0),
          };
        }
      }
    } catch (e) {
      console.error("Failed to parse cart quantities from local storage", e);
    }
    return {
      100: 0,
      500: 1,
      1000: 0,
    };
  });

  // Write quantities change to local storage
  useEffect(() => {
    try {
      localStorage.setItem("jaffna_moringa_cart_quantities", JSON.stringify(quantities));
    } catch (e) {
      console.error("Failed to write cart quantities to local storage", e);
    }
  }, [quantities]);

  // Handle external size pre-selection triggers safely
  useEffect(() => {
    if (preselectedSize && preselectedSize.size) {
      setQuantities(prev => ({
        ...prev,
        [preselectedSize.size]: (prev[preselectedSize.size] || 0) + 1
      }));
      // Calm, smooth scroll to the sandbox boutique
      setTimeout(() => {
        const el = document.getElementById("retail-simulator");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 150);
    }
  }, [preselectedSize]);

  const [validationError, setValidationError] = useState("");
  
  // Set the dynamic direct checkout pathway strictly requested
  const checkoutUrl = "https://take.app/morvica";
  const [redirectCountdown, setRedirectCountdown] = useState(3);
  const [simulatorStep, setSimulatorStep] = useState<"cart" | "redirecting" | "complete">("cart");

  const updateQuantity = (id: number, delta: number) => {
    setQuantities(prev => ({
      ...prev,
      [id]: Math.max(0, prev[id] + delta)
    }));
  };

  // Calculations
  const subtotal = PRODUCTS.reduce((acc, p) => acc + (p.price * quantities[p.id]), 0);
  const totalWeight = PRODUCTS.reduce((acc, p) => acc + (p.id * quantities[p.id]), 0);
  const totalItemsCount = PRODUCTS.reduce((acc, p) => acc + quantities[p.id], 0);
  const finalTotal = subtotal;

  const startCheckoutRedirect = (e: React.FormEvent) => {
    e.preventDefault();
    if (totalItemsCount === 0) {
      setValidationError("Your shopping basket is empty. Please select quantities before proceeding.");
      return;
    }
    
    setSimulatorStep("redirecting");
    setRedirectCountdown(3);

    const itemsString = PRODUCTS
      .filter(p => quantities[p.id] > 0)
      .map(p => `${quantities[p.id]} x ${p.name}`)
      .join(", ");

    const purchaseReport = `
      [CHECKOUT REDIRECT TRIGGERED]
      Platform URL: ${checkoutUrl}
      Cart Contents: [${itemsString}]
      Total weight: ${totalWeight} grams
      Items Subtotal: $${subtotal.toFixed(2)} USD
      Secure Total Due: $${finalTotal.toFixed(2)} USD
    `;
    onFormSubmit(purchaseReport);
  };

  // Direct redirection in new tab countdown effect
  useEffect(() => {
    let timerID: any;
    if (simulatorStep === "redirecting" && redirectCountdown > 0) {
      timerID = setTimeout(() => {
        setRedirectCountdown(prev => prev - 1);
      }, 1000);
    } else if (simulatorStep === "redirecting" && redirectCountdown === 0) {
      try {
        const targetURL = new URL(checkoutUrl);
        targetURL.searchParams.set("total", finalTotal.toFixed(2));
        targetURL.searchParams.set("items_count", totalItemsCount.toString());
        targetURL.searchParams.set("weight", totalWeight.toString());
        targetURL.searchParams.set("utm_source", "jaffna-moringa-boutique");
        window.open(targetURL.toString(), "_blank");
      } catch (err) {
        // Fallback static redirection in case checkoutUrl doesn't support query parameters
        window.open(checkoutUrl, "_blank");
      }
      setSimulatorStep("complete");
    }
    return () => clearTimeout(timerID);
  }, [simulatorStep, redirectCountdown, checkoutUrl, finalTotal, totalItemsCount, totalWeight]);

  return (
    <div id="retail-simulator" className="bg-[#FDFCFB] border border-[#E5E2DA] rounded-none p-6 sm:p-8 relative overflow-hidden transition-all duration-300">
      
      {/* 1. PROGRESSIVE OVERLAYS FOR THE CHECKOUT BRIDGING */}
      {simulatorStep === "redirecting" && (
        <div className="absolute inset-0 bg-[#FDFCFB]/98 z-10 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="max-w-md space-y-6">
            <div className="relative flex justify-center">
              <div className="w-16 h-16 rounded-full border-2 border-stone-200 border-t-[#2D4635] animate-spin flex items-center justify-center">
                <ShoppingCart size={20} className="text-[#C19A6B]" />
              </div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs font-mono font-bold text-[#2D4635]">
                {redirectCountdown}s
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest block">Secure Check Out Connection</span>
              <h3 className="font-serif text-2xl text-[#2D4635] tracking-tight">Connecting to checkout...</h3>
              <p className="text-xs text-stone-600 leading-relaxed max-w-sm mx-auto">
                We are packing your order information to seamlessly checkout on our secure order page.
              </p>
            </div>

            <div className="bg-[#F5F2ED] p-4.5 border border-[#E5E2DA] rounded-none text-left space-y-2 text-xs">
              <div className="font-mono text-[9px] uppercase text-[#C19A6B] font-bold border-b border-stone-200 pb-1">Invoice Package Details</div>
              <div className="flex justify-between font-medium text-stone-800">
                <span>Total Items:</span>
                <span>{totalItemsCount} Bottle(s) / Jar(s) ({totalWeight}g)</span>
              </div>
              <div className="flex justify-between font-serif font-bold text-[#2D4635] border-t border-stone-200 pt-1.5 text-sm">
                <span>Total Due:</span>
                <span>${finalTotal.toFixed(2)} USD</span>
              </div>
            </div>

            <div className="space-y-3.5 pt-2">
              <a 
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2D4635] hover:bg-[#1a2c1f] text-white font-mono uppercase tracking-widest px-6 py-3 rounded-none text-[11px] font-bold transition-all cursor-pointer shadow-sm"
              >
                <span>Proceed to Checkout Now</span>
                <ExternalLink size={12} className="text-[#C19A6B]" />
              </a>
              <p className="text-[10px] text-stone-500 italic">
                *The redirect opens in a new tab. If block occurs, click above.
              </p>
            </div>
          </div>
        </div>
      )}

      {simulatorStep === "complete" && (
        <div className="absolute inset-0 bg-[#FDFCFB]/98 z-10 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
          <div className="max-w-md space-y-5">
            <div className="w-12 h-12 bg-[#2D4635]/10 border border-[#2D4635]/25 flex items-center justify-center mx-auto text-[#2D4635]">
              <Check size={20} className="text-[#C19A6B]" />
            </div>

            <div className="space-y-1">
              <h3 className="font-serif text-2xl text-[#2D4635] tracking-tight">Checkout Launched</h3>
              <p className="text-xs text-stone-600 max-w-xs mx-auto">
                A secure checkout session has been successfully opened in a new tab.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 justify-center pt-2">
              <a 
                href={checkoutUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#2D4635] hover:bg-[#1a2c1f] text-white font-mono uppercase tracking-wider py-2.5 px-4.5 text-[10px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Launch Checkout Again</span>
                <ExternalLink size={11} className="text-[#C19A6B]" />
              </a>
              <button 
                onClick={() => {
                  setQuantities({100: 0, 500: 1, 1000: 0});
                  setSimulatorStep("cart");
                }}
                className="bg-transparent hover:bg-stone-100 text-stone-700 border border-stone-300 font-mono uppercase tracking-wider py-2.5 px-4.5 text-[10px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <RotateCcw size={11} />
                <span>Return to Shopping / Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. MAIN CART STRUCTURE */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left side: Premium Product Catalog with Multi-Item capabilities */}
        <div className="flex-1 space-y-6">
          <div>
            <div className="inline-block bg-[#2D4635] text-[#C19A6B] font-mono text-[9px] px-3 py-1.5 rounded-none uppercase tracking-[0.16em] mb-2.5 font-bold">
              MULTI-ITEM BOUTIQUE SHOPPING
            </div>
            <h3 className="text-2xl sm:text-3xl font-serif text-[#2D4635] tracking-tight font-normal">
              Acquire Morvica Premium Moringa
            </h3>
            <p className="text-xs text-[#52504A] mt-1 pr-6 leading-relaxed">
              We slow shade-dry our green harvest below 38°C to guard active botanicals. Adjust quantities of our premium amber glass apothecary bottles below. We air-freight worldwide.
            </p>
          </div>

          {/* Product Cards Grid: Enhanced with custom-generated imagery & exact pricing */}
          <div className="grid grid-cols-1 gap-4">
            {PRODUCTS.map((prod) => {
              const qty = quantities[prod.id] || 0;
              return (
                <div 
                  key={prod.id} 
                  className={`p-4 border transition-all duration-300 flex flex-col sm:flex-row gap-4 items-center justify-between sm:items-stretch ${
                    qty > 0 
                      ? "bg-[#2D4635]/5 border-[#2D4635] ring-1 ring-[#2D4635]/15" 
                      : "bg-white border-[#E5E2DA] hover:border-stone-400"
                  }`}
                >
                  {/* Left part: Image & info */}
                  <div className="flex flex-col sm:flex-row gap-4 items-center text-center sm:text-left">
                    <div className="w-20 h-20 bg-stone-100 border border-stone-200 overflow-hidden relative shrink-0">
                      <img 
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-stone-900/5 hover:bg-transparent transition-all pointer-events-none" />
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 justify-center sm:justify-start">
                        <span className="text-[9px] font-mono text-[#C19A6B] uppercase font-bold tracking-widest bg-[#2D4635]/5 px-1.5 py-0.5 border border-[#2D4635]/10">
                          {prod.sizeLabel}
                        </span>
                        <span className="text-[9px] font-mono text-stone-500 font-semibold">{prod.usage}</span>
                      </div>
                      <h4 className="font-serif text-[#2D4635] font-bold text-sm">{prod.name}</h4>
                      <p className="text-[11px] text-[#52504A] max-w-sm sm:max-w-md leading-relaxed pr-2">
                        {prod.description}
                      </p>
                    </div>
                  </div>

                  {/* Right part: Price and Quantity Controller */}
                  <div className="flex flex-col items-center sm:items-end justify-between gap-3 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#E5E2DA] w-full sm:w-auto">
                    <div className="text-right">
                      <span className="text-xs text-stone-500 font-mono">Unit Price:</span>
                      <div className="text-lg font-serif font-bold text-[#2D4635]">${prod.price.toFixed(2)}</div>
                    </div>

                    <div className="flex items-center gap-1 border border-[#E5E2DA] bg-white overflow-hidden p-0.5 max-h-[38px]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(prod.id, -1)}
                        disabled={qty <= 0}
                        className="w-8 h-8 flex items-center justify-center hover:bg-stone-100 disabled:opacity-40 text-stone-600 transition-colors cursor-pointer"
                        title="Reduce volume count"
                      >
                        <Minus size={11} className="stroke-[2.5]" />
                      </button>
                      
                      <span className="w-10 text-center text-xs font-mono font-bold text-stone-800">
                        {qty}
                      </span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(prod.id, 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-stone-100 text-stone-600 transition-colors cursor-pointer"
                        title="Add volume count"
                      >
                        <Plus size={11} className="stroke-[2.5]" />
                      </button>
                    </div>

                    {qty > 0 && (
                      <div className="text-[10px] font-mono text-stone-500 bg-stone-100 px-2 py-0.5 border border-stone-200">
                        Total: ${(prod.price * qty).toFixed(2)} USD
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {validationError && (
            <p className="text-[10px] text-red-500 font-mono bg-rose-50 px-3 py-2 border border-rose-100 max-w-md mt-4 animate-fade-in">
              {validationError}
            </p>
          )}
        </div>

        {/* Right Order Invoice checkout column */}
        <div className="w-full lg:w-80 bg-[#F5F2ED] border border-[#E5E2DA] p-6 flex flex-col justify-between rounded-none">
          <div className="space-y-4">
            <h4 className="text-[11px] font-mono text-stone-800 font-bold uppercase tracking-widest border-b border-[#E5E2DA] pb-2.5 flex items-center justify-between">
              <span>Your Basket Invoice</span>
              <div className="flex items-center gap-2">
                {totalItemsCount > 0 && (
                  <button 
                    type="button"
                    onClick={() => setQuantities({ 100: 0, 500: 0, 1000: 0 })}
                    className="text-[9px] text-[#C19A6B] hover:text-[#2D4635] font-mono lowercase border border-[#C19A6B]/30 hover:border-[#2D4635] px-1.5 py-0.5 transition-all transition-colors cursor-pointer"
                  >
                    clear basket
                  </button>
                )}
                <ShoppingCart size={13} className="text-[#C19A6B]" />
              </div>
            </h4>

            {/* Selected items checkout preview list */}
            {totalItemsCount === 0 ? (
              <div className="py-8 text-center text-stone-500 space-y-2 border border-dashed border-[#E5E2DA] bg-[#FDFCFB]/50">
                <ShoppingBag size={20} className="stroke-[1.3] text-stone-400 mx-auto" />
                <span className="block font-serif text-xs italic">Your tea container is empty</span>
                <span className="block text-[10px] font-mono text-stone-400">Add any size bottle above</span>
              </div>
            ) : (
              <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                {PRODUCTS.filter(p => quantities[p.id] > 0).map((prod) => (
                  <div key={prod.id} className="bg-[#FDFCFB] p-2.5 rounded-none border border-[#E5E2DA] flex items-center gap-2.5">
                    <img 
                      src={prod.image}
                      alt={prod.name}
                      className="w-10 h-10 object-cover shrink-0 border border-stone-200"
                    />
                    <div className="flex-1 text-left min-w-0">
                      <p className="text-xs font-bold text-[#2D4635] truncate">{prod.name}</p>
                      <p className="text-[10px] text-stone-500 font-mono">
                        {quantities[prod.id]} x ${prod.price.toFixed(2)}
                      </p>
                    </div>
                    <button 
                      onClick={() => updateQuantity(prod.id, -1)}
                      className="text-stone-400 hover:text-red-600 text-xs py-1 px-1.5 cursor-pointer"
                      title="Remove one"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Detailed totals layout with precise matching pricing */}
            <div className="space-y-3.5 text-xs text-stone-600 border-t border-[#E5E2DA] pt-4.5">
              <div className="flex justify-between">
                <span>Total Items:</span>
                <span className="font-mono text-stone-800">{totalItemsCount} Bottle(s)</span>
              </div>

              <div className="flex justify-between">
                <span>Total Weight:</span>
                <span className="font-mono text-stone-800">{totalWeight}g</span>
              </div>

              <div className="flex justify-between">
                <span>Basket Subtotal:</span>
                <span className="font-mono text-stone-950 font-semibold">${subtotal.toFixed(2)}</span>
              </div>

              <div className="bg-[#E5E2DA] h-[1px] my-2" />

              <div className="flex justify-between text-[#2D4635] items-baseline">
                <span className="uppercase font-mono text-[9px] tracking-widest font-black text-stone-500">Gross Total Amount (USD):</span>
                <span className="font-mono text-xl font-bold text-[#2D4635]">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex gap-2 text-[9px] text-[#2D4635] bg-[#F5F2ED] p-2 border border-[#E5E2DA] leading-snug select-none">
              <span>●</span>
              <p>Delivery will be organized securely upon checkout. We do not use unverified certified tags or synthetic additives.</p>
            </div>
          </div>

          <div className="space-y-3 pt-4">
            {/* Primary Action Button */}
            <button
              onClick={startCheckoutRedirect}
              disabled={totalItemsCount === 0}
              className="w-full bg-[#2D4635] hover:bg-[#1a2c1f] disabled:bg-[#203226]/40 text-[#FDFCFB] font-mono uppercase tracking-widest py-3.5 rounded-none text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck size={14} className="text-[#C19A6B]" />
              <span>Check Out</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
