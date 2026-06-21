import React, { useState, useEffect } from "react";
import { Award, Users, ShieldCheck, TrendingUp, Handshake, MapPin } from "lucide-react";

export default function About() {
  const [activeMetric, setActiveMetric] = useState<number | null>(null);

  // Simple increment animations on mount
  const [years, setYears] = useState(0);
  const [clients, setClients] = useState(0);
  const [assets, setAssets] = useState(0);

  useEffect(() => {
    const yearsTimer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        if (current >= 5) {
          clearInterval(interval);
        } else {
          current++;
          setYears(current);
        }
      }, 100);
    }, 200);

    const clientsTimer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        if (current >= 100) {
          clearInterval(interval);
        } else {
          current += 4;
          if (current > 100) current = 100;
          setClients(current);
        }
      }, 40);
    }, 400);

    const assetsTimer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        if (current >= 10) {
          clearInterval(interval);
        } else {
          current++;
          setAssets(current);
        }
      }, 120);
    }, 600);

    return () => {
      clearTimeout(yearsTimer);
      clearTimeout(clientsTimer);
      clearTimeout(assetsTimer);
    };
  }, []);

  const metrics = [
    {
      id: 1,
      icon: <Award className="w-6 h-6 text-gold-main" />,
      value: `${years}+`,
      title: "Years Experience",
      description: "Wealth advisory & capital engineering across volatile cycle swings.",
      details: "Began consulting in mid-2021, advising through different market periods, prioritizing long-term portfolio balance and asset protection.",
    },
    {
      id: 2,
      icon: <Users className="w-6 h-6 text-gold-main" />,
      value: `${clients}+`,
      title: "Clients Guided",
      description: "High-earning families, IT experts, and global cross-border builders.",
      details: "Constructed comprehensive multi-asset blueprints keeping a high retention rate and personalized accessibility.",
    },
    {
      id: 3,
      icon: <TrendingUp className="w-6 h-6 text-gold-main" />,
      value: `₹${assets}+ Cr`,
      title: "Managed Assets",
      description: "Deployed across diversified index structures & mutual portfolios.",
      details: "Direct custody assistance in SEBI compliant systems, guiding disciplined compound structures representing solid trust.",
    },
    {
      id: 4,
      icon: <ShieldCheck className="w-6 h-6 text-gold-main" />,
      value: "100%",
      title: "Personalized Strategies",
      description: "No templated solutions or forced high-fee insurance models.",
      details: "Tailor custom risk boundaries, cash flows, and legal tax shelters matching individual situations exactly.",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-white dark:bg-[#0A2342] border-t border-slate-100 dark:border-[#081a33] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-deep dark:text-gold-main font-bold font-display px-3 py-1 rounded-full bg-gold-main/10 inline-block">
            Who is Arvind?
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-deep dark:text-white">
            About Me
          </h2>
          <div className="w-16 h-1 bg-gold-main mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Narrative Portrait & Badge */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative p-2 rounded-[32px] bg-gradient-to-tr from-gold-main to-navy-deep p-1 shadow-xl">
              <div className="rounded-[30px] overflow-hidden bg-slate-50 dark:bg-navy-mid aspect-[4/3] sm:aspect-[1.1] relative">
                <img
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800"
                  alt="Financial Meeting"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Float tag */}
                <div className="absolute top-4 right-4 bg-navy-deep/90 dark:bg-[#0A2342]/90 backdrop-blur-md px-3 py-1.5 rounded-xl border border-gold-main/20 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-gold-main" />
                  <span className="text-xxs font-bold text-white uppercase tracking-wider">Based in India</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 dark:bg-navy-mid/20 p-6 rounded-2xl border border-navy-deep/5 dark:border-gold-main/10">
              <h4 className="font-display font-bold text-sm text-navy-deep dark:text-gold-light uppercase tracking-wider mb-2 flex items-center space-x-2">
                <Handshake className="w-4 h-4 text-gold-main" />
                <span>My Core Philosophy</span>
              </h4>
              <p className="text-xs text-navy-mid/70 dark:text-slate-400 leading-relaxed text-justify">
                "Financial freedom is not about high leverage or chase of viral penny trends. It's built on strategic asset architecture, tax defense, and structured compounding that protects your sleep at night."
              </p>
            </div>
          </div>

          {/* Right Block: Bio paragraphs & Interactive Stats */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4 text-navy-deep dark:text-slate-300">
              <p className="text-base sm:text-lg leading-relaxed font-medium">
                I am a dedicated Finance and Investment Advisor specializing in wealth management, portfolio planning, retirement strategies, tax-efficient investing, and risk assessment.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-navy-mid/80 dark:text-slate-400">
                My mission is to empower clients with informed financial decisions and long-term investment solutions. I collaborate with high-income corporate executives, startup founders, and self-employed professionals to safely shield their active surplus from high inflation and sub-optimal fee channels.
              </p>
            </div>

            {/* Statistics Elements Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {metrics.map((metric, idx) => (
                <div
                  key={metric.id}
                  onClick={() => setActiveMetric(activeMetric === idx ? null : idx)}
                  className={`p-5 rounded-xl border transition-all duration-300 cursor-pointer text-left select-none group relative overflow-hidden ${
                    activeMetric === idx
                      ? "border-gold-main bg-navy-deep/5 dark:bg-gold-main/5 shadow-md scale-[1.01]"
                      : "border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-navy-deep/30 hover:border-gold-main/40 hover:bg-white dark:hover:bg-[#081a33]"
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="p-2 rounded-lg bg-white dark:bg-navy-mid/50 border border-slate-100 dark:border-slate-800 shadow-sm group-hover:scale-105 transition-transform">
                      {metric.icon}
                    </div>
                    <div>
                      <span className="block font-display font-extrabold text-2xl text-navy-deep dark:text-white leading-none">
                        {metric.value}
                      </span>
                      <span className="font-sans text-xs font-semibold text-navy-mid dark:text-gold-light">
                        {metric.title}
                      </span>
                    </div>
                  </div>
                  
                  <p className="text-xxs text-navy-mid/60 dark:text-slate-400 leading-snug mt-2">
                    {metric.description}
                  </p>

                  {/* Expand details smoothly */}
                  <div
                    className={`mt-3 text-2xs dark:text-slate-300 border-t border-dashed border-slate-200 dark:border-slate-800 pt-2 transition-all duration-300 ${
                      activeMetric === idx ? "max-h-24 opacity-100" : "max-h-0 opacity-0 overflow-hidden py-0 mt-0 border-t-0"
                    }`}
                  >
                    {metric.details}
                  </div>

                  <span className="absolute bottom-2 right-2 text-3xs text-navy-mid/30 dark:text-slate-600">
                    {activeMetric === idx ? "[Hide]" : "[Detail]"}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
