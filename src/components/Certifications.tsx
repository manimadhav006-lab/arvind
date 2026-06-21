import React from "react";
import { Award, ShieldAlert, Sparkles, Image, Check } from "lucide-react";

export default function Certifications() {
  const certificationsList = [
    {
      id: "cert-1",
      title: "Certified Financial Planner (CFP)",
      authority: "Financial Planning Standards Board (FPSB India)",
      year: "Licensed 2023",
      license: "CFP-IN-9842A",
      tagline: "Global Wealth Standard",
      info: "Validates supreme capabilities in professional retirement sourcing, legal tax defense structure, and active estate legacy administration.",
      badgeColor: "bg-amber-500/10 text-amber-500 dark:text-amber-450 border-amber-500/20",
    },
    {
      id: "cert-2",
      title: "NISM Series V-A: Mutual Fund Distributor",
      authority: "National Institute of Securities Markets",
      year: "Certified 2022",
      license: "NISM-2022-MF0841",
      tagline: "SEBI Compliance",
      info: "Direct regulatory prerequisite establishing absolute competence in diversified equity structure advising and fee commission auditing.",
      badgeColor: "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400 border-emerald-500/20",
    },
    {
      id: "cert-3",
      title: "NISM Series VIII: Equity Derivatives",
      authority: "National Institute of Securities Markets",
      year: "Certified 2022",
      license: "NISM-2022-ED9293",
      tagline: "Hedging Expertise",
      info: "Confirms technical capacity in risk-offset optimization using index overlay hedges and tactical derivatives to defend critical balances.",
      badgeColor: "bg-blue-500/10 text-blue-500 dark:text-blue-400 border-blue-500/20",
    },
    {
      id: "cert-4",
      title: "Financial Modeling & Valuation Analyst (FMVA)",
      authority: "Corporate Finance Institute (CFI)",
      year: "Certified 2021",
      license: "FMVA-CFI-4384",
      tagline: "Valuation Masterclass",
      info: "Rigorous valuation certification auditing corporate discount cash flow modeling (DCF) and micro-cap fundamental financial reports.",
      badgeColor: "bg-purple-500/10 text-purple-500 dark:text-purple-400 border-purple-500/20",
    },
  ];

  return (
    <section
      id="certificates"
      className="py-24 bg-white dark:bg-[#0A2342] border-t border-slate-100 dark:border-[#081a33] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-deep dark:text-gold-main font-bold font-display px-3 py-1 rounded-full bg-gold-main/10 inline-block">
            Verified Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-deep dark:text-white">
            Certifications & Licenses
          </h2>
          <div className="w-16 h-1 bg-gold-main mx-auto rounded-full" />
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificationsList.map((cert) => (
            <div
              key={cert.id}
              className="group p-6 sm:p-8 rounded-2xl bg-slate-50 dark:bg-[#0A2342]/30 border border-slate-100 dark:border-gold-main/10 shadow-lg hover:shadow-xl hover:border-gold-main/30 hover:bg-white dark:hover:bg-[#081a33] transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Upper Badge Line */}
                <div className="flex justify-between items-start">
                  <div className={`text-xxs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border ${cert.badgeColor}`}>
                    {cert.tagline}
                  </div>
                  <div className="p-2 rounded-lg bg-white dark:bg-navy-deep border dark:border-slate-800 text-gold-main group-hover:rotate-12 duration-350 transition-transform">
                    <Award className="w-5 h-5" />
                  </div>
                </div>

                {/* Primary Labels */}
                <div className="space-y-1">
                  <h3 className="font-display font-extrabold text-base sm:text-lg text-navy-deep dark:text-white group-hover:text-gold-main duration-200">
                    {cert.title}
                  </h3>
                  <p className="text-xxs font-semibold text-gold-deep dark:text-gold-main/90">
                    {cert.authority}
                  </p>
                </div>

                {/* Info Text */}
                <p className="text-xs text-navy-mid/70 dark:text-slate-400 leading-relaxed text-justify">
                  {cert.info}
                </p>

              </div>

              {/* Lower Details Metadata */}
              <div className="mt-6 pt-4 border-t border-dashed border-slate-200 dark:border-navy-light/40 flex flex-wrap justify-between items-center text-3xs font-semibold text-navy-mid/50 dark:text-slate-400 gap-2">
                <span className="bg-slate-100 dark:bg-navy-mid/60 px-2 py-1 rounded">
                  {cert.year}
                </span>
                <span className="font-mono text-xxs lowercase tracking-wide bg-navy-deep/5 dark:bg-gold-main/5 px-2.5 py-1 rounded border border-navy-deep/5 dark:border-gold-main/10">
                  Ref: {cert.license}
                </span>
                <span className="flex items-center text-emerald-500 whitespace-nowrap">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block mr-1.5 animate-pulse" />
                  SEBI Compliant
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
