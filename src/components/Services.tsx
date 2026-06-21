import React, { useState } from "react";
import { TrendingUp, BadgeIndianRupee, HeartHandshake, PieChart, ShieldCheck, PiggyBank, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Services() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const servicesData = [
    {
      id: 1,
      icon: <TrendingUp className="w-10 h-10 text-gold-main" />,
      title: "Investment Planning",
      tagline: "Core Asset Allocation",
      desc: "Creating structured investment programs that align directly with your timeline. We secure growth through tailored multi-asset models.",
      features: [
        "Risk Profiling Analysis",
        "Sovereign Gold Bonds advice",
        "Sip & Lumpsum Allocations",
      ],
    },
    {
      id: 2,
      icon: <BadgeIndianRupee className="w-10 h-10 text-gold-main" />,
      title: "Mutual Fund Advisory",
      tagline: "Zero-Commission Direct Plans",
      desc: "Shifting clients from high-fee regular funds to direct mutual funds, instantly adding up to 1-1.5% extra compounding returns annually.",
      features: [
        "Direct Plan Conversions",
        "Fund Overlap Audits",
        "Performance vs. Index Tracking",
      ],
    },
    {
      id: 3,
      icon: <HeartHandshake className="w-10 h-10 text-gold-main" />,
      title: "Retirement Planning",
      tagline: "Achieve Financial Independence",
      desc: "Building a resilient nest egg to preserve lifestyle, combat inflation, and generate consistent stress-free cash flow.",
      features: [
        "Annuity & Pension Sourcing",
        "NPS & PPF Allocation Plan",
        "SWP (Systematic Withdrawal) Setup",
      ],
    },
    {
      id: 4,
      icon: <PieChart className="w-10 h-10 text-gold-main" />,
      title: "Portfolio Management",
      tagline: "Active Rebalancing Engines",
      desc: "Providing disciplined, objective monitoring of compound holdings. Rebalancing assets when market indices hit critical bounds.",
      features: [
        "Equity-to-Debt Restructuring",
        "Underperforming Fund Trimming",
        "Sector Concentration Control",
      ],
    },
    {
      id: 5,
      icon: <ShieldCheck className="w-10 h-10 text-gold-main" />,
      title: "Insurance & Risk Management",
      tagline: "Family Security Shields",
      desc: "Impartially auditing life, health, and commercial liabilities. We verify policy clauses so you never pay bloated premiums.",
      features: [
        "Term Life Coverage Calc",
        "Critical Illness Buffer Setup",
        "Accident & Claim Support",
      ],
    },
    {
      id: 6,
      icon: <PiggyBank className="w-10 h-10 text-gold-main" />,
      title: "Tax Saving Strategies",
      tagline: "Exemption Architecture",
      desc: "Legally shielding returns using Section 80C, 80D, ELSS, and implementing critical capital gains tax-harvesting models.",
      features: [
        "Dynamic Loss Harvesting",
        "ELSS Allocation Audits",
        "NPS Extra 50k Deductions",
      ],
    },
  ];

  return (
    <section
      id="services"
      className="py-24 bg-slate-50 dark:bg-[#09152C] border-t border-slate-100 dark:border-slate-900/50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-deep dark:text-gold-main font-bold font-display px-3 py-1 rounded-full bg-gold-main/10 inline-block">
            Tailored Expert Core Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-deep dark:text-white">
            My Advisory Services
          </h2>
          <p className="text-sm text-navy-mid/70 dark:text-slate-400">
            Professional solutions mapped to your active timeline, maintaining transparency and direct plan wealth performance.
          </p>
          <div className="w-16 h-1 bg-gold-main mx-auto rounded-full" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesData.map((service, index) => {
            const isHovered = hoveredCard === index;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative rounded-2xl p-6 sm:p-8 transition-all duration-300 bg-white dark:bg-[#0A2342]/40 border border-slate-100 dark:border-gold-main/10 shadow-lg hover:shadow-2xl hover:-translate-y-1 group flex flex-col justify-between overflow-hidden"
              >
                {/* Visual Glow behind card */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br from-gold-main/5 to-transparent transition-opacity duration-500 pointer-events-none ${
                    isHovered ? "opacity-100" : "opacity-0"
                  }`}
                />

                <div className="space-y-6 relative z-10">
                  {/* Icon & Cover Header */}
                  <div className="flex justify-between items-start">
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-navy-deep border border-navy-deep/5 dark:border-gold-main/15 shadow-sm group-hover:scale-105 duration-300 transform-gpu">
                      {service.icon}
                    </div>
                    <span className="font-sans text-3xs font-bold text-navy-deep/40 dark:text-gold-light/40 tracking-widest uppercase">
                      Advisory #{service.id}
                    </span>
                  </div>

                  {/* Title */}
                  <div className="space-y-1">
                    <span className="text-xxs font-semibold text-gold-deep dark:text-gold-main tracking-wider uppercase">
                      {service.tagline}
                    </span>
                    <h3 className="font-display font-bold text-lg text-navy-deep dark:text-white">
                      {service.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs text-navy-mid/80 dark:text-slate-350 leading-relaxed text-justify">
                    {service.desc}
                  </p>

                  {/* Bullets */}
                  <ul className="space-y-2 border-t border-dashed border-slate-100 dark:border-navy-light/40 pt-4">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center space-x-2 text-xxs font-medium text-navy-mid/90 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold-main shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Call Action or Indicator */}
                <div className="mt-8 flex justify-end relative z-10">
                  <span className="text-2xs font-bold text-gold-deep dark:text-gold-main flex items-center space-x-1 hover:translate-x-1 transition-transform cursor-pointer">
                    <span>Inquire Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic bottom message */}
        <div className="mt-16 text-center text-xs text-navy-mid/60 dark:text-slate-400">
          * Direct Mutual Fund advice is based on robust optimization models using zero distributor cost products.
        </div>

      </div>
    </section>
  );
}
