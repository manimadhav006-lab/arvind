import React from "react";
import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";

export default function Timeline() {
  const experiences = [
    {
      id: "exp-1",
      year: "2026–Present",
      role: "Founder & Senior Wealth Partner",
      company: "Wealth Ascent Partners",
      location: "Chennai, TN (Hybrid)",
      desc: "Founded an independent bespoke financial boutique focusing on premium high-yield family legacy accounts and corporate risk hedge optimization strategies.",
      points: [
        "Advising composite wealth assets of ₹10+ Crores across diversified equity channels, corporate bonds, and direct mutual portfolios.",
        "Created an institutional-grade automated rebalancing dashboard, minimizing transaction fees and human execution errors.",
        "Integrated dynamic capital gains tax loss/gain harvesting routines, saving clients average tax sums of 2.2% annually.",
      ],
    },
    {
      id: "exp-2",
      year: "2024–2026",
      role: "Associate Portfolio Specialist",
      company: "Pinnacle Advisory Group",
      location: "Mumbai, MH (Onsite)",
      desc: "Orchestrated portfolio analysis and strategic asset allocations for high-earning tech employees, NRIs, and business directors.",
      points: [
        "Successfully navigated volatile local market periods by adjusting client models into liquid defensive instruments, conserving key principle capital.",
        "Conducted detailed mutual fund overlap audits for 100+ accounts, cutting unnecessary expense-ratio margins by 1.1% on average.",
        "Hosted educational wealth planning masterclasses, accumulating an organic advisor community.",
      ],
    },
    {
      id: "exp-3",
      year: "2022–2024",
      role: "Investment Analyst",
      company: "Prime Equity Research Specialists",
      location: "Bengaluru, KA (Onsite)",
      desc: "Performed intensive fundamental research on Indian equities, writing independent small-to-midcap equity investment memos.",
      points: [
        "Analyzed operational metrics, debt-to-equity levels, and cash flows of 50+ prospective listings.",
        "Maintained research files, assisting board decisions with comprehensive sector concentration analyses.",
        "Earned internal awards for excellent sector foresight in defensive pharma and utility fields.",
      ],
    },
    {
      id: "exp-4",
      role: "Junior Associate Advisor",
      year: "2021–2022",
      company: "FinEdge Wealth Consultancies",
      location: "Chennai, TN (Onsite)",
      desc: "Supported legacy advisors in client onboarding, automated document collection, and custom risk questionnaire profiling.",
      points: [
        "Managed compliance documentation under SEBI regulations, ensuring pristine audit standards.",
        "Resolved client transaction issues, supporting a supportive reputation and swift workflow.",
      ],
    },
  ];

  return (
    <section
      id="timeline"
      className="py-24 bg-slate-50 dark:bg-[#09152C] border-t border-slate-100 dark:border-slate-900/50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-deep dark:text-gold-main font-bold font-display px-3 py-1 rounded-full bg-gold-main/10 inline-block">
            Career Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-deep dark:text-white">
            Experience Timeline
          </h2>
          <div className="w-16 h-1 bg-gold-main mx-auto rounded-full" />
        </div>

        {/* Timeline Layout */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[3px] bg-slate-200 dark:bg-navy-mid -translate-x-1/2 z-0" />

          {/* Timeline Nodes */}
          <div className="space-y-12 relative z-10">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`flex flex-col md:flex-row items-stretch md:justify-between w-full relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Circle Indicator */}
                  <div className="absolute left-4 md:left-1/2 top-6 w-5 h-5 rounded-full border-4 border-white dark:border-[#09152C] bg-gold-main -translate-x-1/2 shadow z-20 group-hover:scale-110 duration-200" />

                  {/* Empty space for desktop alignment */}
                  <div className="hidden md:block w-[45%]" />

                  {/* Active Card Block */}
                  <div className="w-[90%] md:w-[45%] ml-12 md:ml-0 relative group">
                    <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#0A2342]/40 border border-slate-100 dark:border-gold-main/10 shadow-lg group-hover:shadow-xl group-hover:border-gold-main/25 transition-all duration-300 relative">
                      
                      {/* Triangle Arrow */}
                      <div
                        className={`hidden md:block absolute top-[22px] w-0 h-0 border-y-8 border-y-transparent ${
                          isEven
                            ? "right-full border-r-[10px] border-r-white dark:border-r-slate-800"
                            : "left-full border-l-[10px] border-l-white dark:border-l-slate-800"
                        }`}
                      />

                      {/* Timeline Header Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-navy-deep dark:bg-gold-main text-white dark:text-navy-deep font-mono text-xs font-bold shadow-md">
                          <Calendar className="w-3.5 h-3.5 shrink-0" />
                          <span>{exp.year}</span>
                        </span>
                        <div className="flex items-center text-3xs text-navy-mid/50 dark:text-slate-400 font-medium">
                          <MapPin className="w-3 h-3 text-gold-main mr-1" />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Header details */}
                      <div className="mb-4">
                        <h3 className="font-display font-extrabold text-base sm:text-lg text-navy-deep dark:text-white leading-tight">
                          {exp.role}
                        </h3>
                        <p className="text-xs font-semibold text-gold-deep dark:text-gold-main">
                          {exp.company}
                        </p>
                      </div>

                      {/* Short Description */}
                      <p className="font-sans text-xs text-navy-mid/80 dark:text-slate-300 leading-relaxed mb-4 text-justify">
                        {exp.desc}
                      </p>

                      {/* Bullets */}
                      <ul className="space-y-2 border-t border-dashed border-slate-100 dark:border-navy-light/40 pt-4">
                        {exp.points.map((pt, pIdx) => (
                          <li
                            key={pIdx}
                            className="flex items-start space-x-2 text-xxs font-medium text-navy-mid/90 dark:text-slate-300 leading-relaxed text-justify"
                          >
                            <ChevronRight className="w-3.5 h-3.5 text-gold-main shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
