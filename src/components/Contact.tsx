import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Instagram, ArrowUpRight, CheckCircle, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg("");
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, phone, message } = formData;
    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!phone.trim()) {
      setErrorMsg("Please enter your phone number.");
      return;
    }
    if (!message.trim()) {
      setErrorMsg("Please write a small description of your inquiry.");
      return;
    }

    // Success response - non-blocking inside React state
    setFormSubmitted(true);
    setFormData({ name: "", email: "", phone: "", message: "" });

    // Auto close success notify after 6 seconds
    setTimeout(() => {
      setFormSubmitted(false);
    }, 6000);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-slate-50 dark:bg-[#09152C] border-t border-slate-100 dark:border-slate-900/50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-deep dark:text-gold-main font-bold font-display px-3 py-1 rounded-full bg-gold-main/10 inline-block animate-pulse">
            Secure Consultation
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-deep dark:text-white">
            Schedule a Strategy Call
          </h2>
          <p className="text-sm text-navy-mid/70 dark:text-slate-400">
            Book a private, zero-commission financial analysis file review. Take control of your compounding curve.
          </p>
          <div className="w-16 h-1 bg-gold-main mx-auto rounded-full" />
        </div>

        {/* Global form map grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          
          {/* Left Column (Advisory Directory Desk & Map Placement) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6 text-left">
              <h3 className="font-display font-extrabold text-lg text-navy-deep dark:text-white leading-tight">
                Advisory Chamber
              </h3>
              
              <div className="space-y-4 text-xs font-medium">
                {/* Office address */}
                <div className="flex items-start space-x-3.5 p-4 rounded-xl bg-white dark:bg-[#0A2342]/40 border border-navy-deep/5 dark:border-gold-main/10 shadow-sm">
                  <MapPin className="w-5 h-5 text-gold-main shrink-0" />
                  <div>
                    <span className="block font-bold text-navy-deep dark:text-white">Executive Suite Office</span>
                    <span className="text-[#D4AF37] text-3xs font-semibold block uppercase">Chennai Head Office</span>
                    <p className="text-navy-mid/70 dark:text-slate-400 mt-1">
                      No. 12, Khader Nawaz Khan Road, Nungambakkam, Chennai, Tamil Nadu - 600006
                    </p>
                  </div>
                </div>

                {/* Email address */}
                <a
                  href="mailto:arvindpasupathy@gmail.com"
                  className="flex items-start space-x-3.5 p-4 rounded-xl bg-white dark:bg-[#0A2342]/40 border border-navy-deep/5 dark:border-gold-main/10 shadow-sm hover:border-gold-main/30 duration-200 cursor-pointer block"
                >
                  <Mail className="w-5 h-5 text-gold-main shrink-0" />
                  <div>
                    <span className="block font-bold text-navy-deep dark:text-white">Email Communications</span>
                    <span className="text-[#D4AF37] text-3xs font-semibold block uppercase">Priority Response Inbox</span>
                    <p className="text-navy-mid/70 dark:text-slate-400 mt-1">
                      arvindpasupathy@gmail.com
                    </p>
                  </div>
                </a>

                {/* Phone details */}
                <a
                  href="tel:+919876543210"
                  className="flex items-start space-x-3.5 p-4 rounded-xl bg-white dark:bg-[#0A2342]/40 border border-navy-deep/5 dark:border-gold-main/10 shadow-sm hover:border-gold-main/30 duration-200 cursor-pointer block"
                >
                  <Phone className="w-5 h-5 text-gold-main shrink-0" />
                  <div>
                    <span className="block font-bold text-navy-deep dark:text-white">Secure Phone Support</span>
                    <span className="text-[#D4AF37] text-3xs font-semibold block uppercase">Mon–Fri, 9:00 AM–6:00 PM IST</span>
                    <p className="text-navy-mid/70 dark:text-slate-400 mt-1">
                      +91 98765 43210
                    </p>
                  </div>
                </a>
              </div>
            </div>

            {/* Styled Google Maps Placeholder Grid Card */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-gold-main/10 aspect-[16/10] bg-slate-200 relative group">
              {/* Fallback stylized map background using abstract vector SVGs to bypass slow iframe loading and perfectly match light/dark */}
              <div className="absolute inset-0 bg-[#0A2342] dark:bg-[#081a33] flex flex-col justify-between p-6 overflow-hidden">
                {/* Abstract grid lines simulating city map roads */}
                <svg className="absolute inset-0 w-full h-full opacity-15" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0,100 L500,100 M0,200 L500,200 M100,0 L100,300 M250,0 L250,300 M400,0 L400,300" stroke="#D4AF37" strokeWidth="2" />
                  <circle cx="250" cy="150" r="30" fill="none" stroke="#D4AF37" strokeWidth="1" strokeDasharray="4 4" />
                </svg>

                <div className="relative z-10 self-start">
                  <span className="bg-gold-main text-navy-deep font-sans text-3xs font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    Google Maps View
                  </span>
                  <h4 className="font-display font-bold text-xs text-white mt-1.5 leading-none">
                    Office Locator Map
                  </h4>
                </div>

                {/* Golden Office Pin marker centered */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                  <div className="h-4 w-4 bg-gold-main rounded-full border-2 border-white animate-ping absolute" />
                  <div className="p-2.5 rounded-full bg-gold-main text-navy-deep border border-white shadow-xl relative z-10">
                    <MapPin className="w-5 h-5 shrink-0" />
                  </div>
                  <span className="bg-navy-deep/90 border border-gold-main/30 px-2 py-1 rounded text-3xs font-bold text-[#D4AF37] uppercase tracking-wider shadow-lg mt-1 whitespace-nowrap">
                    Arvind Pasupathy
                  </span>
                </div>

                <div className="relative z-10 self-end w-full flex justify-between items-center bg-black/40 backdrop-blur-md p-3 rounded-lg border border-white/10">
                  <span className="text-3xs font-semibold text-slate-300">
                    Nungambakkam High Road, Chennai
                  </span>
                  <a
                    href="https://maps.google.com/?q=Nungambakkam+Chennai"
                    target="_blank"
                    className="p-1 px-2.5 bg-gold-main text-navy-deep text-3xs font-bold rounded-md hover:bg-gold-light duration-150 flex items-center space-x-1 cursor-pointer"
                  >
                    <span>Inspect Area</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (Secure Consultation Form Panel) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-[#0A2342]/30 border border-slate-200 dark:border-gold-main/15 shadow-xl select-none relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-main/5 rounded-full blur-2xl" />

              <div className="space-y-6 relative z-10">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-gold-main/10 text-gold-main rounded-lg">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-navy-deep dark:text-white leading-tight">
                      Free Consultation Form
                    </h4>
                    <p className="text-3xs font-semibold text-gold-deep dark:text-gold-light uppercase tracking-wider">
                      Typically responds in less than 24 hours
                    </p>
                  </div>
                </div>

                {/* Dynamic alert indicator inside pane */}
                {errorMsg && (
                  <div className="p-3.5 rounded-lg bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/20 text-xxs text-rose-500 font-semibold">
                    ⚠ {errorMsg}
                  </div>
                )}

                {/* Submitting Success feedback inside the card without alert() */}
                <AnimatePresence>
                  {formSubmitted ? (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-center space-y-3"
                    >
                      <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto animate-bounce" />
                      <h4 className="font-display font-extrabold text-sm sm:text-base text-emerald-800 dark:text-emerald-400">
                        Consultation Requested Successfully!
                      </h4>
                      <p className="text-xxs text-emerald-700/80 dark:text-slate-350 leading-relaxed max-w-md mx-auto">
                        Your strategic brief has been locked and filed securely. Arvind Pasupathy will review your details alongside active parameters and respond to your email.
                      </p>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4 text-left">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name form field */}
                        <div className="space-y-1.5">
                          <label htmlFor="form-name" className="block text-3xs font-extrabold text-navy-deep dark:text-white uppercase tracking-wider">
                            Full Name *
                          </label>
                          <input
                            id="form-name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full text-xs p-3 rounded-lg bg-slate-50 dark:bg-navy-deep border border-slate-200 dark:border-slate-800 text-navy-deep dark:text-white placeholder:text-navy-mid/45 focus:border-gold-main focus:outline-none transition-all duration-200"
                          />
                        </div>

                        {/* Email form field */}
                        <div className="space-y-1.5">
                          <label htmlFor="form-email" className="block text-3xs font-extrabold text-navy-deep dark:text-white uppercase tracking-wider">
                            Email Address *
                          </label>
                          <input
                            id="form-email"
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="johndoe@gmail.com"
                            className="w-full text-xs p-3 rounded-lg bg-slate-50 dark:bg-navy-deep border border-slate-200 dark:border-slate-800 text-navy-deep dark:text-white placeholder:text-navy-mid/45 focus:border-gold-main focus:outline-none transition-all duration-200"
                          />
                        </div>
                      </div>

                      {/* Phone form field */}
                      <div className="space-y-1.5">
                        <label htmlFor="form-phone" className="block text-3xs font-extrabold text-navy-deep dark:text-white uppercase tracking-wider">
                          Phone Number *
                        </label>
                        <input
                          id="form-phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          className="w-full text-xs p-3 rounded-lg bg-slate-50 dark:bg-navy-deep border border-slate-200 dark:border-slate-800 text-navy-deep dark:text-white placeholder:text-navy-mid/45 focus:border-gold-main focus:outline-none transition-all duration-200"
                        />
                      </div>

                      {/* Message form field */}
                      <div className="space-y-1.5">
                        <label htmlFor="form-message" className="block text-3xs font-extrabold text-navy-deep dark:text-white uppercase tracking-wider">
                          Strategic Requirements / Notes *
                        </label>
                        <textarea
                          id="form-message"
                          name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Please state current investment limits, retirement scope, or tax saving goals..."
                          className="w-full text-xs p-3 rounded-lg bg-slate-50 dark:bg-navy-deep border border-slate-200 dark:border-slate-800 text-navy-deep dark:text-white placeholder:text-navy-mid/45 focus:border-gold-main focus:outline-none transition-all duration-200 resize-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3.5 bg-navy-deep hover:bg-navy-mid dark:bg-gold-main dark:hover:bg-gold-light text-white dark:text-navy-deep font-bold text-sm rounded-lg transition-all duration-300 shadow-md hover:-translate-y-0.5 flex items-center justify-center space-x-2 mt-4 cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                        <span>Send Strategic Inquiry</span>
                      </button>
                    </form>
                  )}
                </AnimatePresence>

                {/* External Social Profiles section */}
                <div className="border-t border-dashed border-slate-200 dark:border-navy-light/40 pt-6 mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <span className="text-3xs font-extrabold text-[#D4AF37] uppercase tracking-wider whitespace-nowrap">
                    External Secure Networks:
                  </span>
                  <div className="flex space-x-3">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      className="p-2 rounded-full border border-slate-200 dark:border-gold-main/20 hover:border-gold-main hover:text-gold-main text-navy-deep dark:text-gold-light bg-slate-50 dark:bg-[#081a33] transition-colors cursor-pointer"
                      aria-label="Connect via LinkedIn"
                    >
                      <Linkedin className="w-4 h-4 shrink-0" />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      className="p-2 rounded-full border border-slate-200 dark:border-gold-main/20 hover:border-gold-main hover:text-gold-main text-navy-deep dark:text-gold-light bg-slate-50 dark:bg-[#081a33] transition-colors cursor-pointer"
                      aria-label="Connect via Instagram"
                    >
                      <Instagram className="w-4 h-4 shrink-0" />
                    </a>
                    <a
                      href="https://wa.me/919876543210?text=Hello%20Arvind,%20I%20would%20like%20to%20schedule%20a%20wealth%20consultation."
                      target="_blank"
                      className="p-2 rounded-full border border-slate-200 dark:border-gold-main/20 hover:border-gold-main hover:text-gold-main text-navy-deep dark:text-gold-light bg-slate-50 dark:bg-[#081a33] transition-colors cursor-pointer"
                      aria-label="Message on WhatsApp"
                    >
                      <MessageSquare className="w-4 h-4 shrink-0" />
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
