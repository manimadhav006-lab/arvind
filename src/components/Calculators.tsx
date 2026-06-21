import React, { useState, useMemo } from "react";
import { DollarSign, Percent, Calendar, Heart, Shield, TrendingUp, Landmark, Calculator, Info, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Calculators() {
  const [activeTab, setActiveTab] = useState<"retirement" | "mortgage" | "investment">("retirement");

  // --- RETIREMENT PLANNER STATE ---
  const [currentAge, setCurrentAge] = useState<number>(30);
  const [retireAge, setRetireAge] = useState<number>(60);
  const [monthlyContribution, setMonthlyContribution] = useState<number>(20000);
  const [currentSavings, setCurrentSavings] = useState<number>(500000);
  const [expectedReturn, setExpectedReturn] = useState<number>(12); // %
  const [inflationRate, setInflationRate] = useState<number>(6); // %

  // --- MORTGAGE AFFORDABILITY STATE ---
  const [annualIncome, setAnnualIncome] = useState<number>(1800000);
  const [downPayment, setDownPayment] = useState<number>(1000000);
  const [otherMonthlyDebt, setOtherMonthlyDebt] = useState<number>(15000);
  const [mortgageRate, setMortgageRate] = useState<number>(8.5); // %
  const [loanTerm, setLoanTerm] = useState<number>(20); // years

  // --- INVESTMENT GROWTH STATE ---
  const [initialAmount, setInitialAmount] = useState<number>(100000);
  const [sipAmount, setSipAmount] = useState<number>(15000);
  const [investmentReturn, setInvestmentReturn] = useState<number>(13.5); // %
  const [investmentYears, setInvestmentYears] = useState<number>(15);

  // --- FORMAT CURRENCY Helper ---
  const formatINR = (value: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // --- RETIREMENT PLANNING CALCULATIONS ---
  const retirementResults = useMemo(() => {
    const yearsToInvest = Math.max(0, retireAge - currentAge);
    const monthsToInvest = yearsToInvest * 12;
    
    // Real rate of return (inflation-adjusted)
    const realReturnRate = ((1 + expectedReturn / 100) / (1 + inflationRate / 100) - 1);
    const monthlyRate = realReturnRate / 12;

    let totalNestEgg = currentSavings;
    // Compound current savings to retirement age
    if (yearsToInvest > 0) {
      totalNestEgg = currentSavings * Math.pow(1 + realReturnRate, yearsToInvest);
    }

    // Compound monthly savings
    if (monthlyRate > 0 && monthsToInvest > 0) {
      const sipFutureValue = monthlyContribution * ((Math.pow(1 + monthlyRate, monthsToInvest) - 1) / monthlyRate) * (1 + monthlyRate);
      totalNestEgg += sipFutureValue;
    } else if (monthsToInvest > 0) {
      totalNestEgg += monthlyContribution * monthsToInvest;
    }

    // Safe monthly retirement withdrawal (assuming 4% rule / 12 months)
    const safeMonthlyWithdrawalFraction = 0.04 / 12;
    const estimatedMonthlyIncome = totalNestEgg * safeMonthlyWithdrawalFraction;
    
    // Total invested
    const totalInvested = currentSavings + (monthlyContribution * monthsToInvest);
    const wealthGained = Math.max(0, totalNestEgg - totalInvested);

    return {
      yearsToInvest,
      totalNestEgg,
      estimatedMonthlyIncome,
      totalInvested,
      wealthGained,
    };
  }, [currentAge, retireAge, monthlyContribution, currentSavings, expectedReturn, inflationRate]);

  // --- MORTGAGE AFFORDABILITY CALCULATIONS ---
  const mortgageResults = useMemo(() => {
    // Standard debt-to-income (DTI) ratio recommended for housing expenses is 28%-36%
    // Let's assume maximum allowable monthly mortgage payment (P&I) is 36% of gross monthly income, minus other monthly debts
    const grossMonthlyIncome = annualIncome / 12;
    const maxMonthlyMortgageBudget = Math.max(0, (grossMonthlyIncome * 0.36) - otherMonthlyDebt);
    
    // Monthly interest rate
    const r = (mortgageRate / 100) / 12;
    const n = loanTerm * 12;

    let maxLoanAmount = 0;
    if (r > 0 && n > 0) {
      // Rearranging PMT formula: Loan = PMT * [1 - (1+r)^-n] / r
      maxLoanAmount = maxMonthlyMortgageBudget * ((1 - Math.pow(1 + r, -n)) / r);
    } else if (n > 0) {
      maxLoanAmount = maxMonthlyMortgageBudget * n;
    }

    const maxHomePrice = maxLoanAmount + downPayment;
    const actualMonthlyPI = maxMonthlyMortgageBudget;

    return {
      maxMonthlyBudget: maxMonthlyMortgageBudget,
      maxLoanAmount,
      maxHomePrice,
      actualMonthlyPI,
    };
  }, [annualIncome, downPayment, otherMonthlyDebt, mortgageRate, loanTerm]);

  // --- INVESTMENT GROWTH SIMULATOR CALCULATIONS ---
  const investmentResults = useMemo(() => {
    const months = investmentYears * 12;
    const r = (investmentReturn / 100) / 12;

    let compoundExisting = initialAmount;
    if (investmentYears > 0) {
      compoundExisting = initialAmount * Math.pow(1 + (investmentReturn / 100), investmentYears);
    }

    let compoundSIP = 0;
    if (r > 0 && months > 0) {
      compoundSIP = sipAmount * ((Math.pow(1 + r, months) - 1) / r) * (1 + r);
    } else if (months > 0) {
      compoundSIP = sipAmount * months;
    }

    const futureValue = compoundExisting + compoundSIP;
    const totalInvested = initialAmount + (sipAmount * months);
    const gains = Math.max(0, futureValue - totalInvested);

    // Generate chart data for display
    const chartIntervals = 5;
    const intervalSize = Math.max(1, Math.floor(investmentYears / chartIntervals));
    const milestones = [];

    for (let i = 0; i <= investmentYears; i += intervalSize) {
      const yrMonths = i * 12;
      const yrCompoundExisting = initialAmount * Math.pow(1 + (investmentReturn / 100), i);
      let yrCompoundSIP = 0;
      if (r > 0 && yrMonths > 0) {
        yrCompoundSIP = sipAmount * ((Math.pow(1 + r, yrMonths) - 1) / r) * (1 + r);
      } else if (yrMonths > 0) {
        yrCompoundSIP = sipAmount * yrMonths;
      }
      const yrTotalVal = yrCompoundExisting + yrCompoundSIP;
      const yrTotalInvested = initialAmount + (sipAmount * yrMonths);
      milestones.push({
        year: i,
        invested: yrTotalInvested,
        growth: Math.max(0, yrTotalVal - yrTotalInvested),
        total: yrTotalVal,
      });
    }

    // Add final year if not included
    if (milestones[milestones.length - 1].year !== investmentYears) {
      milestones.push({
        year: investmentYears,
        invested: totalInvested,
        growth: gains,
        total: futureValue,
      });
    }

    return {
      futureValue,
      totalInvested,
      gains,
      milestones,
    };
  }, [initialAmount, sipAmount, investmentReturn, investmentYears]);

  return (
    <section
      id="calculators"
      className="py-24 bg-slate-50 dark:bg-[#0A2342] text-navy-deep dark:text-slate-100 transition-colors duration-300 border-t border-slate-100 dark:border-[#081a33]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 bg-gold-main/10 border border-gold-main/30 text-gold-main text-xxs font-bold uppercase tracking-widest rounded-full mb-3">
            Financial Suite
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-medium text-navy-deep dark:text-white mb-4 tracking-tight">
            Interactive <span className="text-gold-main font-semibold">Wealth Calculators</span>
          </h2>
          <p className="text-sm text-navy-mid/80 dark:text-slate-300 leading-relaxed">
            Plan your financial parameters with high fidelity calculators configured according to rigorous current tax brackets, safe withdrawal rate targets, and compound rate dynamics.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 p-1.5 max-w-2xl mx-auto bg-slate-200/60 dark:bg-[#081a33]/60 rounded-xl backdrop-blur-sm shadow-inner">
          <button
            onClick={() => setActiveTab("retirement")}
            className={`flex-1 min-w-[150px] flex items-center justify-center space-x-2 py-3 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              activeTab === "retirement"
                ? "bg-white dark:bg-gold-main text-navy-deep shadow-md dark:text-navy-deep scale-[1.02]"
                : "text-navy-mid/70 dark:text-slate-300 hover:text-navy-deep dark:hover:text-white hover:bg-white/40 dark:hover:bg-[#0A2342]/20"
            }`}
          >
            <Heart className="w-4 h-4 shrink-0" />
            <span>Retirement Planner</span>
          </button>
          
          <button
            onClick={() => setActiveTab("mortgage")}
            className={`flex-1 min-w-[150px] flex items-center justify-center space-x-2 py-3 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              activeTab === "mortgage"
                ? "bg-white dark:bg-gold-main text-navy-deep shadow-md dark:text-navy-deep scale-[1.02]"
                : "text-navy-mid/70 dark:text-slate-300 hover:text-navy-deep dark:hover:text-white hover:bg-white/40 dark:hover:bg-[#0A2342]/20"
            }`}
          >
            <Landmark className="w-4 h-4 shrink-0" />
            <span>Mortgage affordability</span>
          </button>

          <button
            onClick={() => setActiveTab("investment")}
            className={`flex-1 min-w-[150px] flex items-center justify-center space-x-2 py-3 px-4 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
              activeTab === "investment"
                ? "bg-white dark:bg-gold-main text-navy-deep shadow-md dark:text-navy-deep scale-[1.02]"
                : "text-navy-mid/70 dark:text-slate-300 hover:text-navy-deep dark:hover:text-white hover:bg-white/40 dark:hover:bg-[#0A2342]/20"
            }`}
          >
            <TrendingUp className="w-4 h-4 shrink-0" />
            <span>SIP Growth Simulator</span>
          </button>
        </div>

        {/* Content Panel Box */}
        <div className="bg-white dark:bg-[#081a33] rounded-3xl border border-slate-100 dark:border-gold-main/15 shadow-2xl p-6 sm:p-10 overflow-hidden">
          {activeTab === "retirement" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Inputs Column */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-navy-deep dark:text-white flex items-center space-x-2">
                    <span>Retirement Factors</span>
                  </h3>
                  <p className="text-xs text-navy-mid/60 dark:text-slate-400 mt-1">Adjust sliders to fit your long-term wealth roadmap.</p>
                </div>

                {/* Age Slider Group */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold text-navy-deep dark:text-slate-300 mb-1">
                      <span>Current Age</span>
                      <span className="text-gold-main font-mono text-sm">{currentAge} Years</span>
                    </div>
                    <input
                      type="range"
                      min="18"
                      max="65"
                      value={currentAge}
                      onChange={(e) => setCurrentAge(parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-gold-main"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold text-navy-deep dark:text-slate-300 mb-1">
                      <span>Target Retirement Age</span>
                      <span className="text-gold-main font-mono text-sm">{retireAge} Years</span>
                    </div>
                    <input
                      type="range"
                      min={currentAge + 1}
                      max="80"
                      value={retireAge}
                      onChange={(e) => setRetireAge(parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-gold-main"
                    />
                  </div>
                </div>

                {/* Savings Slider Group */}
                <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep dark:text-slate-300 mb-2">
                      Current Pension / Ret. Savings Keepings
                    </label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/60 dark:text-slate-400 text-xs font-bold font-mono">
                        ₹
                      </div>
                      <input
                        type="number"
                        min="0"
                        step="50000"
                        value={currentSavings}
                        onChange={(e) => setCurrentSavings(Math.max(0, parseInt(e.target.value) || 0))}
                        className="block w-full pl-8 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A2342] focus:outline-none focus:ring-1 focus:ring-gold-main focus:border-gold-main font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy-deep dark:text-slate-300 mb-2">
                      Monthly Contribution (Defensive Saving Rate)
                    </label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/60 dark:text-slate-400 text-xs font-bold font-mono">
                        ₹
                      </div>
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={monthlyContribution}
                        onChange={(e) => setMonthlyContribution(Math.max(0, parseInt(e.target.value) || 0))}
                        className="block w-full pl-8 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A2342] focus:outline-none focus:ring-1 focus:ring-gold-main focus:border-gold-main font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Return rates Group */}
                <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold text-navy-deep dark:text-slate-300 mb-1">
                      <span>Expected Portfolio Growth Yield</span>
                      <span className="text-gold-main font-mono text-sm">{expectedReturn}% p.a.</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="18"
                      step="0.5"
                      value={expectedReturn}
                      onChange={(e) => setExpectedReturn(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-gold-main"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold text-navy-deep dark:text-slate-300 mb-1">
                      <span>Long-Term Future Inflation Trend</span>
                      <span className="text-[#D4AF37] font-mono text-sm">{inflationRate}% p.a.</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="10"
                      step="0.5"
                      value={inflationRate}
                      onChange={(e) => setInflationRate(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-gold-main"
                    />
                  </div>
                </div>
              </div>

              {/* Outputs Column */}
              <div className="lg:col-span-7 bg-slate-100/50 dark:bg-[#0A2342]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-slate-200/50 dark:border-gold-main/10 relative">
                
                <div className="space-y-8">
                  <div className="border-l-2 border-gold-main pl-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-navy-mid/70 dark:text-slate-400">Projected Outcomes</h4>
                    <p className="text-xxs text-navy-mid/60 dark:text-slate-500">All results represent purchasing power in today's rupee values.</p>
                  </div>

                  {/* High level metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-[#081a33] p-5 rounded-xl border border-slate-100 dark:border-gold-main/5 shadow-sm">
                      <div className="text-navy-mid/75 dark:text-slate-400 text-xxs font-bold uppercase tracking-wider mb-2">Nest Egg at Age {retireAge}</div>
                      <div className="text-2xl sm:text-3xl font-display font-semibold text-navy-deep dark:text-gold-main tracking-tight font-mono">
                        {formatINR(retirementResults.totalNestEgg)}
                      </div>
                      <div className="text-3xs text-navy-mid/50 dark:text-slate-500 mt-2">
                        Real purchasing power after adjustment
                      </div>
                    </div>

                    <div className="bg-white dark:bg-[#081a33] p-5 rounded-xl border border-slate-100 dark:border-gold-main/5 shadow-sm">
                      <div className="text-navy-mid/75 dark:text-slate-400 text-xxs font-bold uppercase tracking-wider mb-2">Sustainable Monthly Income</div>
                      <div className="text-2xl sm:text-3xl font-display font-semibold text-emerald-600 dark:text-emerald-400 tracking-tight font-mono">
                        {formatINR(retirementResults.estimatedMonthlyIncome)}
                      </div>
                      <div className="text-3xs text-navy-mid/50 dark:text-slate-500 mt-2">
                        Assuming 4% annual safe payout rate
                      </div>
                    </div>
                  </div>

                  {/* Calculations Details breakdown list */}
                  <div className="space-y-3 dark:text-slate-300 text-xs">
                    <div className="flex justify-between items-center py-2.5 border-b border-slate-200/50 dark:border-slate-800">
                      <span>Total Time to Investment</span>
                      <span className="font-semibold">{retirementResults.yearsToInvest} Active Years</span>
                    </div>
                    <div className="flex justify-between items-center py-2.5 border-b border-slate-200/50 dark:border-slate-800">
                      <span>Total Principle Contributed</span>
                      <span className="font-semibold font-mono">{formatINR(retirementResults.totalInvested)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2.5">
                      <span>Wealth Built (Real Interest Growth value)</span>
                      <span className="font-semibold text-gold-main font-mono">+{formatINR(retirementResults.wealthGained)}</span>
                    </div>
                  </div>
                </div>

                {/* Professional Advisor Recommendation Alert */}
                <div className="mt-8 bg-gold-main/10 border border-gold-main/20 p-4 rounded-xl flex items-start space-x-3 text-xs leading-relaxed text-navy-deep dark:text-slate-300">
                  <Info className="w-5 h-5 text-gold-main shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-navy-deep dark:text-white block mb-0.5">Advisor Insight on Safe Withdrawal Rate</span>
                    By adjusting your actual returns against general inflation parameters, you insulate your savings from value deprecation. Generating a retirement plan requires evaluating specific taxation on dividends and capital gains over generations. Ensure you speak with Arvind to lock in custom indexation advantages.
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === "mortgage" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Inputs Column */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-navy-deep dark:text-white flex items-center space-x-2">
                    <span>Mortgage Affordability Metrics</span>
                  </h3>
                  <p className="text-xs text-navy-mid/60 dark:text-slate-400 mt-1">Determine what size loan works within secure debt parameters.</p>
                </div>

                {/* Income Inputs */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep dark:text-slate-300 mb-2">
                      Annual Gross Household Income
                    </label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/60 dark:text-slate-400 text-xs font-bold font-mono">
                        ₹
                      </div>
                      <input
                        type="number"
                        min="100000"
                        step="50000"
                        value={annualIncome}
                        onChange={(e) => setAnnualIncome(Math.max(0, parseInt(e.target.value) || 0))}
                        className="block w-full pl-8 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A2342] focus:outline-none focus:ring-1 focus:ring-gold-main focus:border-gold-main font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy-deep dark:text-slate-300 mb-2">
                      Down Payment Capital Ready
                    </label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/60 dark:text-slate-400 text-xs font-bold font-mono">
                        ₹
                      </div>
                      <input
                        type="number"
                        min="0"
                        step="50000"
                        value={downPayment}
                        onChange={(e) => setDownPayment(Math.max(0, parseInt(e.target.value) || 0))}
                        className="block w-full pl-8 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A2342] focus:outline-none focus:ring-1 focus:ring-gold-main focus:border-gold-main font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Fixed Debts */}
                <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep dark:text-slate-300 mb-2">
                      Other Monthly Debt Payments (CAR Loans, EMI, etc)
                    </label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/60 dark:text-slate-400 text-xs font-bold font-mono">
                        ₹
                      </div>
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={otherMonthlyDebt}
                        onChange={(e) => setOtherMonthlyDebt(Math.max(0, parseInt(e.target.value) || 0))}
                        className="block w-full pl-8 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A2342] focus:outline-none focus:ring-1 focus:ring-gold-main focus:border-gold-main font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Terms and Rates sliders */}
                <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold text-navy-deep dark:text-slate-300 mb-1">
                      <span>Mortgage Interest Rate</span>
                      <span className="text-gold-main font-mono text-sm">{mortgageRate}% p.a.</span>
                    </div>
                    <input
                      type="range"
                      min="5"
                      max="14"
                      step="0.1"
                      value={mortgageRate}
                      onChange={(e) => setMortgageRate(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-gold-main"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy-deep dark:text-slate-300 mb-2">
                      Amortization Loan Horizon
                    </label>
                    <select
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(parseInt(e.target.value))}
                      className="block w-full px-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A2342] focus:outline-none focus:ring-1 focus:ring-gold-main"
                    >
                      <option value="10">10 Years</option>
                      <option value="15">15 Years</option>
                      <option value="20">20 Years</option>
                      <option value="25">25 Years</option>
                      <option value="30">30 Years</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Outputs Column */}
              <div className="lg:col-span-7 bg-slate-100/50 dark:bg-[#0A2342]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-slate-200/50 dark:border-gold-main/10 relative">
                
                <div className="space-y-8">
                  <div className="border-l-2 border-gold-main pl-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-navy-mid/70 dark:text-slate-400">Housing Purchasing Power</h4>
                    <p className="text-xxs text-navy-mid/60 dark:text-slate-500">Evaluated on healthy debt load thresholds.</p>
                  </div>

                  {/* High level metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-[#081a33] p-5 rounded-xl border border-slate-100 dark:border-gold-main/5 shadow-sm">
                      <div className="text-navy-mid/75 dark:text-slate-400 text-xxs font-bold uppercase tracking-wider mb-2">Affordable Purchase Price</div>
                      <div className="text-2xl sm:text-3xl font-display font-semibold text-[#D4AF37] tracking-tight font-mono">
                        {formatINR(mortgageResults.maxHomePrice)}
                      </div>
                      <div className="text-3xs text-navy-mid/50 dark:text-slate-500 mt-2">
                        Includes Down Payment + Loan Capacity
                      </div>
                    </div>

                    <div className="bg-white dark:bg-[#081a33] p-5 rounded-xl border border-slate-100 dark:border-gold-main/5 shadow-sm">
                      <div className="text-navy-mid/75 dark:text-slate-400 text-xxs font-bold uppercase tracking-wider mb-2">Suggested Max Monthly EMI</div>
                      <div className="text-2xl sm:text-3xl font-display font-semibold text-emerald-600 dark:text-emerald-400 tracking-tight font-mono">
                        {formatINR(mortgageResults.maxMonthlyBudget)}
                      </div>
                      <div className="text-3xs text-navy-mid/50 dark:text-slate-500 mt-2">
                        P&I threshold mapped at 36% limit
                      </div>
                    </div>
                  </div>

                  {/* Calculations Details breakdown list */}
                  <div className="space-y-3 dark:text-slate-300 text-xs">
                    <div className="flex justify-between items-center py-2.5 border-b border-slate-200/50 dark:border-slate-800">
                      <span>Maximum Allowable Loan Principal</span>
                      <span className="font-semibold font-mono">{formatINR(mortgageResults.maxLoanAmount)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2.5 border-b border-slate-200/50 dark:border-slate-800">
                      <span>Your Down Payment Contribution</span>
                      <span className="font-semibold font-mono text-[#D4AF37]">{formatINR(downPayment)} ({((downPayment / (mortgageResults.maxHomePrice || 1)) * 100).toFixed(1)}%)</span>
                    </div>
                    <div className="flex justify-between items-center py-2.5">
                      <span>Total Life Payments (P + I)</span>
                      <span className="font-semibold font-mono">{formatINR(mortgageResults.actualMonthlyPI * loanTerm * 12)}</span>
                    </div>
                  </div>
                </div>

                {/* Advisor Recommendation Alert */}
                <div className="mt-8 bg-gold-main/10 border border-gold-main/20 p-4 rounded-xl flex items-start space-x-3 text-xs leading-relaxed text-navy-deep dark:text-slate-300">
                  <Shield className="w-5 h-5 text-gold-main shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-navy-deep dark:text-white block mb-0.5">Advisor Insight on Safe Debt Loads</span>
                    Banks will comfortably lend beyond safe limits. Keeping structural housing payments strictly below 36% of gross income protects your long-term portfolio investment pace and preserves compound flexibility. Always talk with a fiduciary before signing long-term debts.
                  </div>
                </div>

              </div>
            </div>
          )}

          {activeTab === "investment" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              {/* Inputs Column */}
              <div className="lg:col-span-5 space-y-6">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-navy-deep dark:text-white flex items-center space-x-2">
                    <span>SIP compounding inputs</span>
                  </h3>
                  <p className="text-xs text-navy-mid/60 dark:text-slate-400 mt-1">Simulate the trajectory of systematic savings plans over generations.</p>
                </div>

                {/* Money Inputs */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-navy-deep dark:text-slate-300 mb-2">
                      Initial Capital Deployed
                    </label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/60 dark:text-slate-400 text-xs font-bold font-mono">
                        ₹
                      </div>
                      <input
                        type="number"
                        min="0"
                        step="10000"
                        value={initialAmount}
                        onChange={(e) => setInitialAmount(Math.max(0, parseInt(e.target.value) || 0))}
                        className="block w-full pl-8 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A2342] focus:outline-none focus:ring-1 focus:ring-gold-main focus:border-gold-main font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-navy-deep dark:text-slate-300 mb-2">
                      Monthly Systematic Investment Plan (SIP)
                    </label>
                    <div className="relative rounded-lg shadow-sm">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-navy-mid/60 dark:text-slate-400 text-xs font-bold font-mono">
                        ₹
                      </div>
                      <input
                        type="number"
                        min="0"
                        step="1000"
                        value={sipAmount}
                        onChange={(e) => setSipAmount(Math.max(0, parseInt(e.target.value) || 0))}
                        className="block w-full pl-8 pr-3 py-2.5 text-sm rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0A2342] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] focus:border-gold-main font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Terms and Rates sliders */}
                <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold text-navy-deep dark:text-slate-300 mb-1">
                      <span>Compounded Yield Return (CAGR)</span>
                      <span className="text-gold-main font-mono text-sm">{investmentReturn}% p.a.</span>
                    </div>
                    <input
                      type="range"
                      min="4"
                      max="20"
                      step="0.5"
                      value={investmentReturn}
                      onChange={(e) => setInvestmentReturn(parseFloat(e.target.value))}
                      className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-gold-main"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center text-xs font-semibold text-navy-deep dark:text-slate-300 mb-1">
                      <span>Investment Horizon duration</span>
                      <span className="text-[#D4AF37] font-mono text-sm">{investmentYears} Years</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="40"
                      step="1"
                      value={investmentYears}
                      onChange={(e) => setInvestmentYears(parseInt(e.target.value))}
                      className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-gold-main"
                    />
                  </div>
                </div>
              </div>

              {/* Outputs Column */}
              <div className="lg:col-span-7 bg-slate-100/50 dark:bg-[#0A2342]/40 rounded-2xl p-6 sm:p-8 flex flex-col justify-between border border-slate-200/50 dark:border-gold-main/10 relative">
                
                <div className="space-y-8">
                  <div className="border-l-2 border-gold-main pl-4">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-navy-mid/70 dark:text-slate-400">Yield Compound Breakdown</h4>
                    <p className="text-xxs text-navy-mid/60 dark:text-slate-500">Compounded monthly at expected percentage rates.</p>
                  </div>

                  {/* High level metrics */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="bg-white dark:bg-[#081a33] p-5 rounded-xl border border-slate-100 dark:border-gold-main/5 shadow-sm">
                      <div className="text-navy-mid/75 dark:text-slate-400 text-xxs font-bold uppercase tracking-wider mb-2">Future Balance</div>
                      <div className="text-2xl sm:text-3xl font-display font-semibold text-emerald-600 dark:text-emerald-400 tracking-tight font-mono">
                        {formatINR(investmentResults.futureValue)}
                      </div>
                      <div className="text-3xs text-navy-mid/50 dark:text-slate-500 mt-2">
                        Total terminal value after compounding
                      </div>
                    </div>

                    <div className="bg-white dark:bg-[#081a33] p-5 rounded-xl border border-slate-100 dark:border-gold-main/5 shadow-sm">
                      <div className="text-navy-mid/75 dark:text-slate-400 text-xxs font-bold uppercase tracking-wider mb-2">Net Growth Gained</div>
                      <div className="text-2xl sm:text-3xl font-display font-semibold text-[#D4AF37] tracking-tight font-mono">
                        {formatINR(investmentResults.gains)}
                      </div>
                      <div className="text-3xs text-navy-mid/50 dark:text-slate-500 mt-2">
                        Accumulated capital compound interest
                      </div>
                    </div>
                  </div>

                  {/* Mini-chart representation using simple clean SVGs for responsive perfection */}
                  <div className="space-y-2 pt-4">
                    <span className="text-xxs font-bold uppercase tracking-wider text-navy-mid/50 dark:text-slate-400 block">Growth trajectory visual</span>
                    <div className="h-28 flex items-end justify-between gap-2.5 pt-4 border-b border-l border-slate-300 dark:border-slate-700 px-3 pb-1">
                      {investmentResults.milestones.map((m, idx) => {
                        const maxVal = investmentResults.futureValue || 1;
                        const totalHeightPercent = (m.total / maxVal) * 100;
                        const investedHeightPercent = (m.invested / maxVal) * 100;
                        const growthHeightPercent = (m.growth / maxVal) * 100;

                        return (
                          <div key={idx} className="flex-1 flex flex-col items-center h-full group relative cursor-pointer">
                            {/* Hover info panel */}
                            <div className="absolute bottom-full mb-1 bg-[#0A2342] dark:bg-gold-main text-white dark:text-navy-deep px-2 py-1 rounded text-3xs font-semibold uppercase tracking-wider opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-10 whitespace-nowrap shadow-md">
                              Yr {m.year}: {formatINR(m.total)}
                            </div>
                            
                            {/* Compounded chart bar stacking */}
                            <div className="w-full flex flex-col justify-end h-full">
                              <div className="w-full rounded-t-sm overflow-hidden flex flex-col justify-end" style={{ height: `${totalHeightPercent}%` }}>
                                <div className="bg-gold-main dark:bg-[#D4AF37]" style={{ height: `${(growthHeightPercent / (totalHeightPercent || 1)) * 100}%` }} title={`Growth: ${formatINR(m.growth)}`}></div>
                                <div className="bg-[#0A2342] dark:bg-slate-400 opacity-60 dark:opacity-80" style={{ height: `${(investedHeightPercent / (totalHeightPercent || 1)) * 100}%` }} title={`Deposited: ${formatINR(m.invested)}`}></div>
                              </div>
                            </div>
                            <span className="text-[9px] font-semibold text-navy-mid/50 dark:text-slate-400 mt-1 font-mono">Yr {m.year}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex justify-center space-x-6 text-[10px] font-semibold">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-[#0A2342] dark:bg-slate-400 opacity-80 rounded-sm"></div>
                        <span className="text-navy-mid/80 dark:text-slate-400">Total Invested</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-gold-main dark:bg-[#D4AF37] rounded-sm"></div>
                        <span className="text-navy-mid/80 dark:text-slate-400">Wealth Gained</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
