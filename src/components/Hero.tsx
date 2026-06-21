import React, { useState, useEffect } from "react";
import { Download, ArrowRight, ArrowUpRight, TrendingUp, DollarSign, Award, Users, ShieldAlert, X, Printer, Mail, Phone, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeroProps {
  onScheduleClick: () => void;
}

export default function Hero({ onScheduleClick }: HeroProps) {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [tickerPrice, setTickerPrice] = useState(7842.50);
  const [priceChange, setPriceChange] = useState(24.8);

  // Live mock ticker simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerPrice((prev) => {
        const change = (Math.random() - 0.48) * 4.5;
        setPriceChange(change);
        return parseFloat((prev + change).toFixed(2));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-100 dark:from-[#0A2342] dark:via-[#081a33] dark:to-[#0A2342]"
    >
      {/* Background Animated Candlestick Grid */}
      <div className="absolute inset-0 z-0 opacity-40 dark:opacity-20 pointer-events-none select-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-navy-deep/5 dark:text-gold-main/5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Animated Candles */}
        <div className="absolute top-[20%] left-[10%] w-[2px] h-24 bg-emerald-500 animate-candlestick">
          <div className="absolute top-4 left-[-4px] w-2.5 h-12 bg-emerald-500/80 rounded" />
        </div>
        <div className="absolute top-[40%] right-[15%] w-[2px] h-32 bg-[#D4AF37] animate-candlestick" style={{ animationDelay: "1s" }}>
          <div className="absolute top-8 left-[-5px] w-3 h-16 bg-[#D4AF37]/80 rounded" />
        </div>
        <div className="absolute bottom-[25%] left-[25%] w-[2px] h-20 bg-rose-500 animate-candlestick" style={{ animationDelay: "2.5s" }}>
          <div className="absolute top-3 left-[-4px] w-2.5 h-10 bg-rose-500/80 rounded" />
        </div>
        <div className="absolute top-[15%] right-[35%] w-[2px] h-28 bg-emerald-500 animate-candlestick" style={{ animationDelay: "4s" }}>
          <div className="absolute top-6 left-[-4px] w-2.5 h-14 bg-emerald-500/80 rounded" />
        </div>
      </div>

      {/* Hero content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Identity & Text */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-navy-deep/5 dark:bg-gold-main/10 border border-navy-deep/10 dark:border-gold-main/30 animate-pulse">
              <TrendingUp className="w-4 h-4 text-gold-main" />
              <span className="font-sans text-xs font-semibold text-navy-deep dark:text-gold-light tracking-wide">
                NISM Certified Portfolio Partner
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-navy-deep dark:text-white leading-[1.1]">
                Arvind Pasupathy
              </h1>
              <h2 className="font-sans font-semibold text-xl sm:text-2xl text-gold-deep dark:text-gold-main">
                Finance & Investment Advisor
              </h2>
              <p className="font-sans text-base sm:text-lg text-navy-mid/80 dark:text-slate-300 max-w-xl leading-relaxed">
                Helping Individuals and Businesses Achieve Financial Freedom through tailored risk-managed execution and elite wealth solutions.
              </p>
            </div>

            {/* Fast Stats Sticker */}
            <div className="grid grid-cols-3 gap-4 border-l-2 border-gold-main pl-4 py-2">
              <div>
                <span className="block font-display font-bold text-lg text-navy-deep dark:text-white">Active</span>
                <span className="text-xxs text-navy-mid/60 dark:text-slate-400 font-medium">Tick: NIFTY 50</span>
              </div>
              <div>
                <span className="block font-display font-bold text-lg text-navy-deep dark:text-white">
                  ₹{tickerPrice.toLocaleString("en-IN")}
                </span>
                <span className={`text-xxs font-semibold flex items-center ${priceChange >= 0 ? "text-emerald-500" : "text-rose-500"}`}>
                  {priceChange >= 0 ? "+" : ""}{priceChange.toFixed(2)}%
                </span>
              </div>
              <div>
                <span className="block font-display font-bold text-lg text-emerald-500">Secured</span>
                <span className="text-xxs text-navy-mid/60 dark:text-slate-400 font-medium">SEBI Aligned</span>
              </div>
            </div>

            {/* CTA Actions */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onScheduleClick}
                className="px-6 py-3.5 bg-navy-deep hover:bg-navy-mid dark:bg-gold-main dark:hover:bg-gold-light text-white dark:text-navy-deep font-semibold text-base rounded-xl shadow-lg hover:shadow-navy-deep/20 dark:hover:shadow-gold-main/20 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center space-x-2"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              </button>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="px-6 py-3.5 border-2 border-navy-deep/10 hover:border-navy-deep dark:border-gold-main/30 dark:hover:border-gold-main text-navy-deep dark:text-gold-light hover:bg-navy-deep/5 dark:hover:bg-gold-main/10 font-semibold text-base rounded-xl transition-all duration-300 cursor-pointer flex items-center space-x-2"
              >
                <Download className="w-5 h-5" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Right Block: Interactive Device / Portrait Panel */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-square sm:aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl border-4 border-white dark:border-navy-mid flex items-center justify-center bg-slate-100 group">
              
              {/* Profile Image with ReferrerPolicy */}
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
                alt="Arvind Pasupathy Headshot"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />

              {/* Glass overlay with decorative text */}
              <div className="absolute inset-x-4 bottom-4 p-4 rounded-2xl bg-white/70 dark:bg-navy-deep/80 backdrop-blur-md border border-white/50 dark:border-gold-main/20 shadow-lg flex items-center justify-between">
                <div>
                  <h4 className="font-display font-medium text-xs text-gold-deep dark:text-gold-main uppercase tracking-widest leading-none mb-1">
                    Direct Contact
                  </h4>
                  <p className="font-sans font-bold text-sm text-navy-deep dark:text-white leading-tight">
                    arvindpasupathy@gmail.com
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-navy-deep dark:bg-gold-main flex items-center justify-center text-white dark:text-navy-deep">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Floating Wealth Stats Bubble */}
              <div className="absolute top-6 left-6 p-3 rounded-xl bg-white/90 dark:bg-[#081a33]/90 border border-navy-deep/10 dark:border-gold-main/20 shadow-xl flex items-center space-x-2">
                <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xxs text-navy-mid/60 dark:text-slate-400 font-medium">CAGR advisory</div>
                  <div className="text-xs font-bold text-navy-deep dark:text-white font-mono">18.4% Avg</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* MODAL: Resume Reader */}
      <AnimatePresence>
        {isResumeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/30 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Banner Control */}
              <div className="bg-navy-deep dark:bg-navy-mid text-white px-6 py-4 flex items-center justify-between border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-gold-main" />
                  <span className="font-display font-semibold text-base sm:text-lg">
                    Executive Profile Resume
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => window.print()}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition cursor-pointer"
                    title="Print Document"
                  >
                    <Printer className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setIsResumeOpen(false)}
                    className="p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition cursor-pointer"
                    title="Close"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Printable Resume Body */}
              <div className="overflow-y-auto p-6 sm:p-10 space-y-8 text-navy-deep dark:text-slate-200 printable-file font-sans bg-white dark:bg-[#081a33]">
                
                {/* Resume Header */}
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start border-b pb-6 border-slate-200 dark:border-slate-800 gap-4">
                  <div>
                    <h3 className="font-display font-extrabold text-3xl text-navy-deep dark:text-white">
                      Arvind Pasupathy
                    </h3>
                    <p className="text-gold-deep dark:text-gold-main font-semibold text-lg">
                      Registered Financial & Investment Advisor
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 max-w-md">
                      Specialized in wealth engineering, structured portfolio execution, tax planning, and strategic asset allocation.
                    </p>
                  </div>
                  <div className="space-y-1 text-sm sm:text-right text-slate-600 dark:text-slate-400">
                    <div className="flex sm:justify-end items-center space-x-1.5">
                      <Mail className="w-4 h-4 text-gold-main" />
                      <span>arvindpasupathy@gmail.com</span>
                    </div>
                    <div className="flex sm:justify-end items-center space-x-1.5">
                      <Phone className="w-4 h-4 text-gold-main" />
                      <span>+91 98765 43210</span>
                    </div>
                    <div className="flex sm:justify-end items-center space-x-1.5">
                      <MapPin className="w-4 h-4 text-gold-main" />
                      <span>Chennai, Tamil Nadu, India</span>
                    </div>
                  </div>
                </div>

                {/* Resume Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Left Column (Main details) */}
                  <div className="md:col-span-8 space-y-6">
                    <div>
                      <h4 className="font-display font-bold text-base uppercase tracking-wider text-navy-mid dark:text-gold-main border-b pb-1 border-slate-200 dark:border-slate-800 mb-3">
                        Professional Summary
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                        Dynamic and NISM-certified Investment Advisor with over 5 years of proven excellence in asset management and personal financial architecture. Successfully advisor over 100+ clients across India and globally, safely steering active assets exceeding ₹10+ Crores. Committed to robust asset protection, high-yield retirement nesting, and customized risk profiling.
                      </p>
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-base uppercase tracking-wider text-navy-mid dark:text-gold-main border-b pb-1 border-slate-200 dark:border-slate-800 mb-3">
                        Experience Timeline
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center">
                            <h5 className="font-bold text-sm dark:text-white">Senior Investment Specialist & Partner</h5>
                            <span className="text-xs bg-slate-100 dark:bg-navy-mid px-2 py-0.5 rounded font-medium">2026–Present</span>
                          </div>
                          <p className="text-xs text-gold-deep dark:text-gold-light font-medium">Wealth Ascent Partners</p>
                          <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 mt-1.5 space-y-1">
                            <li>Orchestrate custom investment profiles for HNI & corporate clients, structuring portfolio growth with a focus on risk mitigation.</li>
                            <li>Direct strategic asset allocation managing composite funds with structured annual returns exceeding benchmarks.</li>
                          </ul>
                        </div>
                        <div>
                          <div className="flex justify-between items-center">
                            <h5 className="font-bold text-sm dark:text-white">Associate Portfolio Analyst</h5>
                            <span className="text-xs bg-slate-100 dark:bg-navy-mid px-2 py-0.5 rounded font-medium">2024–2026</span>
                          </div>
                          <p className="text-xs text-gold-deep dark:text-gold-light font-medium">Pinnacle Wealth Advisors</p>
                          <ul className="list-disc list-inside text-xs text-slate-600 dark:text-slate-400 mt-1.5 space-y-1">
                            <li>Formulated data-driven equity assessment reports, identifying underpriced small/mid-cap equities.</li>
                            <li>Aided in tax savings and estate transitions for retired corporate personnel.</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column (Focus areas & Credentials) */}
                  <div className="md:col-span-4 space-y-6">
                    <div>
                      <h4 className="font-display font-bold text-base uppercase tracking-wider text-navy-mid dark:text-gold-main border-b pb-1 border-slate-200 dark:border-slate-800 mb-3">
                        Certifications
                      </h4>
                      <ul className="space-y-2 text-xs">
                        <li className="flex items-start space-x-1.5">
                          <span className="text-gold-main font-bold">✓</span>
                          <span>Certified Financial Planner (CFP)</span>
                        </li>
                        <li className="flex items-start space-x-1.5">
                          <span className="text-gold-main font-bold">✓</span>
                          <span>NISM Mutual Fund Distributor (V-A)</span>
                        </li>
                        <li className="flex items-start space-x-1.5">
                          <span className="text-gold-main font-bold">✓</span>
                          <span>NISM Equity Derivatives (VIII)</span>
                        </li>
                        <li className="flex items-start space-x-1.5">
                          <span className="text-gold-main font-bold">✓</span>
                          <span>Financial Modeling & Valuation</span>
                        </li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-display font-bold text-base uppercase tracking-wider text-navy-mid dark:text-gold-main border-b pb-1 border-slate-200 dark:border-slate-800 mb-3">
                        Key Advisory Focus
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {["Mutual Funds", "Equity Advisory", "Risk Profiling", "Tax Shelters", "Retirement Nesting", "Asset Allocation"].map((skill, index) => (
                          <span
                            key={index}
                            className="bg-slate-100 dark:bg-navy-deep px-2 py-1 rounded text-2xs font-semibold border dark:border-slate-800 text-slate-700 dark:text-gold-light"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Print Notice */}
                <div className="text-center text-3xs text-slate-400 mt-8 block border-t pt-4">
                  Generated directly from Arvind Pasupathy's digital portfolio. Registered SEBI Advisory Compliant.
                </div>
              </div>

              {/* Modal footer Close */}
              <div className="bg-slate-50 dark:bg-navy-mid/30 px-6 py-4 flex justify-end space-x-2 border-t dark:border-slate-800">
                <button
                  onClick={() => setIsResumeOpen(false)}
                  className="px-4 py-2 bg-slate-200 dark:bg-navy-light text-slate-800 dark:text-white rounded-lg text-sm font-semibold hover:bg-slate-300 dark:hover:bg-navy-mid transition cursor-pointer"
                >
                  Close Reader
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
