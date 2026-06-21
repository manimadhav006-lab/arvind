import React, { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, Briefcase, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  onOpenClientPortal: () => void;
}

export default function Navbar({ isDark, toggleTheme, onOpenClientPortal }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Skills", id: "skills" },
    { label: "Calculators", id: "calculators" },
    { label: "Timeline", id: "timeline" },
    { label: "Certificates", id: "certificates" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Blog", id: "blog" },
    { label: "Contact", id: "contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Determine active section based on scroll position
      const scrollPosition = window.scrollY + 100;
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/80 dark:bg-[#0A2342]/90 backdrop-blur-md shadow-lg border-b border-navy-deep/5 dark:border-gold-main/10"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-lg bg-navy-deep dark:bg-gold-main flex items-center justify-center shadow-md dark:shadow-gold-main/20 border border-gold-main/20 transition-all duration-300 group-hover:scale-105">
              <span className="font-display font-bold text-lg text-gold-main dark:text-navy-deep">
                AP
              </span>
            </div>
            <div className="text-left">
              <span className="block font-display font-bold text-base tracking-tight text-navy-deep dark:text-white leading-tight">
                Arvind Pasupathy
              </span>
              <span className="block font-sans text-xxs font-medium text-gold-deep dark:text-gold-light tracking-widest uppercase leading-none">
                Wealth Advisory
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 cursor-pointer ${
                  activeSection === item.id
                    ? "text-[#D4AF37] dark:text-[#D4AF37]"
                    : "text-navy-mid/80 dark:text-white/80 hover:text-navy-deep dark:hover:text-gold-main"
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-gold-main rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Side Options (Theme Toggle & CTA) */}
          <div className="hidden lg:flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-navy-mid dark:hover:bg-navy-light text-navy-deep dark:text-gold-main border border-navy-deep/5 dark:border-gold-main/20 transition-all duration-200 cursor-pointer"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5 text-gold-main" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Client Login CTA */}
            <button
              onClick={onOpenClientPortal}
              className="px-4 py-2 bg-[#D4AF37] hover:bg-[#ebd074] text-[#0A2342] font-bold text-xs uppercase tracking-widest rounded-lg transition-all duration-300 cursor-pointer"
            >
              Client Login
            </button>

            {/* Sticky Get Started Button */}
            <button
              onClick={() => scrollToSection("contact")}
              className="px-4 py-2 border border-[#D4AF37] hover:bg-[#D4AF37] text-navy-deep hover:text-navy-deep dark:text-[#F5F7FA] dark:hover:text-[#0A2342] font-medium text-xs uppercase tracking-widest rounded-lg transition-all duration-300 cursor-pointer bg-transparent"
            >
              Consultation
            </button>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center space-x-2 lg:hidden">
            {/* Mobile Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-navy-mid text-navy-deep dark:text-gold-main border border-navy-deep/10 dark:border-gold-main/20 transition-all duration-200 cursor-pointer"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-5 h-5 text-gold-main" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-navy-mid text-navy-deep dark:text-white border border-navy-deep/10 dark:border-gold-main/20 transition-all duration-200 cursor-pointer"
              aria-label="Toggle website menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white dark:bg-[#0A2342] border-t border-navy-deep/5 dark:border-gold-main/10 shadow-xl overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-3 text-base font-semibold rounded-lg transition-all duration-150 cursor-pointer flex items-center space-x-2 ${
                    activeSection === item.id
                      ? "bg-navy-deep/5 dark:bg-gold-main/10 text-gold-main"
                      : "text-navy-deep/80 dark:text-white/80 hover:bg-slate-50 dark:hover:bg-navy-mid hover:text-navy-deep dark:hover:text-gold-light"
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              ))}
              <div className="pt-4 px-4 flex flex-col gap-2 pb-2">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenClientPortal();
                  }}
                  className="w-full text-center px-4 py-2.5 bg-[#D4AF37] text-[#0A2342] font-bold text-sm tracking-wider uppercase rounded-lg transition-all duration-200 cursor-pointer"
                >
                  Client Portal Login
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="w-full text-center px-4 py-2.5 border border-[#D4AF37] text-navy-deep dark:text-[#D4AF37] font-semibold text-sm tracking-wider uppercase rounded-lg transition-all duration-200 cursor-pointer"
                >
                  Book Free Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
