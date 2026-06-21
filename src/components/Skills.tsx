import React, { useState, useEffect } from "react";
import { TrendingUp, PieChart, Sparkles, Building, BookCheck, Eye } from "lucide-react";

export default function Skills() {
  const [animate, setAnimate] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<number | null>(null);

  useEffect(() => {
    // Small timeout to trigger fill-in entry animations cleanly
    const timer = setTimeout(() => {
      setAnimate(true);
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  const skillsData = [
    {
      id: 1,
      name: "Financial Planning",
      percentage: 96,
      category: "Advisory Core",
      info: "Holistic asset engineering mapping short, mid, and legacy milestones utilizing conservative CAGR stress models.",
    },
    {
      id: 2,
      name: "Equity Analysis",
      percentage: 95,
      category: "Asset Research",
      info: "Deep micro-cap valuation, fundamental balance sheet diagnostics, and corporate governance audits.",
    },
    {
      id: 3,
      name: "Mutual Funds",
      percentage: 92,
      category: "Asset Research",
      info: "Multi-fund overlap elimination, direct-plan commission savings audits, and optimal debt hybrid structures.",
    },
    {
      id: 4,
      name: "Portfolio Management",
      percentage: 90,
      category: "Advisory Core",
      info: "Structured asset corridors, tactical index-trigger hedging, and automated dividend capture re-buys.",
    },
    {
      id: 5,
      name: "Risk Assessment",
      percentage: 88,
      category: "Aegis Protection",
      info: "Stress testing portfolios against inflation spikes, black swan rate hikes, and sudden medical liquidity requirements.",
    },
    {
      id: 6,
      name: "Tax Planning",
      percentage: 85,
      category: "Aegis Protection",
      info: "Exemption optimization via Sections 80C, 80D, capital loss harvest offsets, and direct dividend tax mitigation.",
    },
  ];

  return (
    <section
      id="skills"
      className="py-24 bg-white dark:bg-[#0A2342] border-t border-slate-100 dark:border-[#081a33] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-deep dark:text-gold-main font-bold font-display px-3 py-1 rounded-full bg-gold-main/10 inline-block">
            Professional Competencies
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-deep dark:text-white">
            Advisory Capabilities
          </h2>
          <div className="w-16 h-1 bg-gold-main mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Block: Interactive Competency Cards */}
          <div className="lg:col-span-7 space-y-6">
            <p className="text-sm text-navy-mid/70 dark:text-slate-400 mb-4">
              My technical expertise is centered around institutional-grade financial modeling, rigorous asset optimization, and SEBI-aligned risk diagnostics. Click any capability to view deeper strategic details.
            </p>

            <div className="space-y-6">
              {skillsData.map((skill, index) => (
                <div
                  key={skill.id}
                  onClick={() => setSelectedSkill(selectedSkill === index ? null : index)}
                  className="space-y-2 group cursor-pointer"
                >
                  <div className="flex justify-between items-end text-sm">
                    <div className="flex items-center space-x-2">
                      <span className="text-xxs px-2 py-0.5 rounded-md font-bold bg-slate-100 dark:bg-navy-mid text-navy-deep dark:text-gold-light border dark:border-slate-800">
                        {skill.category}
                      </span>
                      <h4 className="font-display font-bold text-navy-deep dark:text-white group-hover:text-gold-main transition-colors">
                        {skill.name}
                      </h4>
                    </div>
                    <span className="font-mono font-bold text-navy-deep dark:text-gold-main">
                      {animate ? skill.percentage : 0}%
                    </span>
                  </div>

                  {/* Progress rail bar */}
                  <div className="h-2.5 w-full bg-slate-100 dark:bg-navy-deep rounded-full overflow-hidden border dark:border-slate-800 p-[1px]">
                    <div
                      style={{ width: animate ? `${skill.percentage}%` : "0%" }}
                      className="h-full bg-gradient-to-r from-navy-deep to-navy-mid dark:from-gold-deep dark:to-gold-main rounded-full transition-all duration-1000 ease-out"
                    />
                  </div>

                  {/* Expand info panel */}
                  {selectedSkill === index && (
                    <div className="p-3 bg-slate-50 dark:bg-navy-mid/25 rounded-lg border border-dashed border-slate-200 dark:border-gold-main/20 text-xxs text-navy-mid/80 dark:text-slate-400 mt-2 transition-all duration-300">
                      <strong>Methodology:</strong> {skill.info}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: Dynamic Graphic Widget */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="p-8 rounded-[24px] bg-slate-50 dark:bg-[#0A2342]/40 border border-slate-100 dark:border-gold-main/10 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-main/5 rounded-full blur-2xl" />
              
              <div className="space-y-4 relative z-10">
                <div className="p-3 bg-white dark:bg-navy-deep rounded-xl w-fit shadow-md border dark:border-slate-800 text-gold-main">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-navy-deep dark:text-white">
                  Quantitative Optimization
                </h3>
                <p className="text-xs text-navy-mid/70 dark:text-slate-400 leading-relaxed text-justify">
                  Every portfolio recomendation utilizes our customized Modern Portfolio Theory (MPT) engine, looking to maximize expected annual compounding metrics under strict downside variance controls.
                </p>
              </div>

              <div className="border-t border-slate-200 dark:border-navy-light/40 pt-6 relative z-10">
                <blockquote className="italic text-xxs text-navy-mid/60 dark:text-slate-400 leading-relaxed">
                  "Arvind’s ability to mathematically isolate underperforming asset overlaps in our funds saved us active taxes and increased net portfolio yield safely."
                </blockquote>
                <p className="text-3xs font-bold text-navy-deep dark:text-gold-main tracking-wider uppercase mt-2">
                  — Director, Chennai Logistics Firm
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
