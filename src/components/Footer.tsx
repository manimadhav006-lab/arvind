import React from "react";
import { ArrowUp, Award } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = 2026;

  const scrollToLayout = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer className="bg-[#0A2342] dark:bg-[#081a33] text-slate-200 border-t border-gold-main/20 text-left transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Logo identity column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg bg-gold-main flex items-center justify-center text-navy-deep font-bold font-display shadow-md">
                AP
              </div>
              <div>
                <span className="block font-display font-bold text-sm tracking-tight text-white">
                  Arvind Pasupathy
                </span>
                <span className="block font-sans text-4xs font-bold text-gold-light tracking-widest uppercase">
                  Wealth Advisory
                </span>
              </div>
            </div>
            
            <p className="text-xxs text-slate-300 leading-relaxed max-w-sm text-justify">
              Empowering individuals and corporate builders with quantitative asset architecture, direct commission savings auditing, and resilient retirement Nest systems. All investments models follow rigid SEBI compliance.
            </p>
          </div>

          {/* Quick links columns */}
          <div className="md:col-span-4 grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gold-main mb-3">
                Quick Navigation
              </h4>
              <ul className="space-y-2 text-xxs font-medium">
                {["home", "about", "services", "skills"].map((lnk) => (
                  <li key={lnk}>
                    <button
                      onClick={() => scrollToLayout(lnk)}
                      className="text-slate-300 hover:text-gold-light transition capitalize cursor-pointer"
                    >
                      {lnk}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gold-main mb-3">
                Publications & Care
              </h4>
              <ul className="space-y-2 text-xxs font-medium">
                {["timeline", "certificates", "testimonials", "blog", "contact"].map((lnk) => (
                  <li key={lnk}>
                    <button
                      onClick={() => scrollToLayout(lnk == "blog" ? "blog" : lnk)}
                      className="text-slate-300 hover:text-gold-light transition capitalize cursor-pointer"
                    >
                      {lnk === "blog" ? "Blogs" : lnk}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Verification Badge */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gold-main leading-none">
              Compliance Standard
            </h4>
            
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-3xs font-semibold space-y-1.5 text-slate-300 max-w-[220px]">
              <div className="flex items-center space-x-1.5 text-[#D4AF37]">
                <Award className="w-4 h-4 shrink-0" />
                <span>Regulatory Compliant</span>
              </div>
              <p className="leading-snug">
                Subject to standard mutual fund and stock market risk factors. Read the advisor documents before buying.
              </p>
            </div>
          </div>

        </div>

        {/* Lower row */}
        <div className="border-t border-slate-800/80 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-4xs font-bold uppercase tracking-wider text-slate-400 gap-4">
          <p>© {currentYear} Arvind Pasupathy | Finance & Investment Advisor</p>
          
          {/* Scroll back to top */}
          <button
            onClick={handleScrollToTop}
            className="group flex items-center space-x-1.5 p-2 rounded bg-white/5 border border-white/10 hover:border-gold-main hover:bg-gold-main/10 text-slate-300 hover:text-gold-light transition cursor-pointer"
            aria-label="Scroll to top"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 duration-200" />
          </button>
        </div>

      </div>
    </footer>
  );
}
