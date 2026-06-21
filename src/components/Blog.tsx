import React, { useState } from "react";
import { Clock, Calendar, ArrowRight, X, Heart, MessageSquare, Bookmark } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Blog() {
  const [readingPost, setReadingPost] = useState<number | null>(null);

  const posts = [
    {
      id: 1,
      title: "Top 5 Investment Strategies for 2026",
      category: "Macro Strategies",
      date: "June 18, 2026",
      readTime: "6 Min Read",
      excerpt: "Analyze the shifting rate-hike bounds and index correlations to safely deploy capital inside custom sovereign paths this year.",
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=600",
      content: `### 1. Re-Evaluating the Sovereign Interest Cycle
In 2026, the global interest rate landscape is flashing signs of localized stability. High-yield sovereign bonds and sovereign gold bonds represent reliable pillars to conserve primary capital while locking in stable, risk-managed compounding returns.

### 2. Shifting to Low-Cost Direct Plans
Every investor should immediately audit their mutual holdings. Eliminating high-commission distributor fees instantly adds compounding interest to your compound curves. Ensure that your current portfolio consists of zero-brokerage direct mutual schemes.

### 3. Hedging via Sector-Focused Realignment
Avoid concentration in viral tech bubbles. Realignment into stable consumer defense, public utilities, and infrastructure hedges ensures portfolio resilience.

### 4. Loss/Gain Capital Tax Harvesting
At the close of each quarter, harvesting accrued short-term capital gains against offsetting passive losses helps individuals reduce active tax bills by thousands under Indian Income Tax guidelines.

### 5. Multi-Asset Indexing
Adopt indexing over active stock-picking to outpace high fees. Deploying index funds tracking major indices remains the most reliable long-term engine for building financial freedom.`,
    },
    {
      id: 2,
      title: "Mutual Funds vs. Direct Stocks",
      category: "Equities",
      date: "May 24, 2026",
      readTime: "8 Min Read",
      excerpt: "An impartial quantitative audit on core capital growth. Find out when pooled mutual funds can outpace individual stock-picking.",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=600",
      content: `### The Active Investor's Paradox
Direct stock investing offers unparalleled control, but requires continuous fundamental research, balance sheet audits, and regulatory tracking. For the busy executive or clinician, active stock-picking often leads to suboptimal sector concentrations.

### When Mutual Funds Excel
1. **Instant Diversification**: A single standard mutual plan allocates investments across 50+ high-tier companies instantly.
2. **Professional Risk Underwriting**: Seasoned fund managers supervise allocations under strict capital covenants.
3. **Automated systematic investment plans (SIPs)**: Promotes consistent, discipline-driven buying without attempts to pick market tops or bottoms.

### The Advisor's Directive
For over 80% of personal balance sheets, a combined index-mutual core paired with specialized satellite stock allocations provides the optimal mix of compounding momentum and necessary risk defense.`,
    },
    {
      id: 3,
      title: "Retirement Planning for Young Professionals",
      category: "Retirement Planning",
      date: "April 11, 2026",
      readTime: "5 Min Read",
      excerpt: "The power of early compound multipliers. How starting at 25 instead of 35 can significantly alter your terminal retirement nest.",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=600",
      content: `### The Cost of Delay
The arithmetic of compounding rewards those who begin earliest. A capital contribution of ₹10,000 per month starting at age 25 can accumulate to more than double the terminal retirement balance of someone starting the same allocation at age 35, assuming constant compounding.

### Key Pillars for Young Planners:
1. **Automated Deflection**: Route at least 20% of net post-tax earnings automatically to mutual allocations before lifestyle spending.
2. **NPS Extra Shielding**: Leverage National Pension Scheme (NPS) corporate allocations to capture extra income tax deductions.
3. **Impartial Term Coverage**: Establish Term Life insurance early to secure favorable low premium locks for a lifetime.

Starting early is the single most powerful tool in your financial model. Give your capital the time it needs to compound.`,
    },
  ];

  return (
    <section
      id="blog"
      className="py-24 bg-white dark:bg-[#0A2342] border-t border-slate-100 dark:border-[#081a33] transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-deep dark:text-gold-main font-bold font-display px-3 py-1 rounded-full bg-gold-main/10 inline-block">
            Publications
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-deep dark:text-white">
            Advisory Insights & Blog
          </h2>
          <div className="w-16 h-1 bg-gold-main mx-auto rounded-full" />
        </div>

        {/* Blogs grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <article
              key={post.id}
              className="group flex flex-col justify-between bg-slate-50 dark:bg-[#0A2342]/20 border border-slate-100 dark:border-gold-main/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:border-gold-main/30 transition-all duration-300 cursor-pointer"
              onClick={() => setReadingPost(index)}
            >
              
              <div className="space-y-4">
                {/* Thumbnail image with ReferrerPolicy */}
                <div className="relative overflow-hidden aspect-[16/10] bg-slate-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-navy-deep/80 dark:bg-[#081a33]/90 backdrop-blur-md px-2.5 py-1 rounded-md text-3xs font-semibold text-gold-light border border-gold-main/20">
                    {post.category}
                  </div>
                </div>

                {/* Text blocks */}
                <div className="px-6 space-y-3">
                  <div className="flex items-center space-x-3 text-3xs font-semibold text-navy-mid/50 dark:text-slate-400">
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-gold-main" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="w-3 h-3 text-gold-main" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h3 className="font-display font-bold text-sm sm:text-base text-navy-deep dark:text-white group-hover:text-gold-main transition-colors duration-200 line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="font-sans text-xxs text-navy-mid/70 dark:text-slate-400 leading-relaxed text-justify line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              {/* Read Action Bottom */}
              <div className="p-6 pt-4 border-t border-dashed border-slate-150 dark:border-navy-light/20 flex items-center justify-between mt-6">
                <span className="text-3xs font-bold text-gold-deep dark:text-gold-main flex items-center space-x-1">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <Bookmark className="w-3.5 h-3.5 text-navy-mid/40 dark:text-slate-400 group-hover:text-gold-main transition-colors" />
              </div>

            </article>
          ))}
        </div>

        {/* MODAL: Blog Reader */}
        <AnimatePresence>
          {readingPost !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            >
              <motion.div
                initial={{ scale: 0.95, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 30 }}
                className="bg-white dark:bg-[#0A2342] border border-slate-200 dark:border-gold-main/30 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
              >
                {/* Header info */}
                <div className="relative h-48 sm:h-56 bg-slate-200 shrink-0">
                  <img
                    src={posts[readingPost].image}
                    alt={posts[readingPost].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
                  <button
                    onClick={() => setReadingPost(null)}
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/40 hover:bg-black/80 text-white transition-colors cursor-pointer"
                    aria-label="Close article reader"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="bg-gold-main text-navy-deep font-sans text-3xs font-extrabold px-2 py-0.5 rounded uppercase tracking-wider">
                      {posts[readingPost].category}
                    </span>
                    <h3 className="font-display font-bold text-sm sm:text-lg text-white mt-2 leading-snug">
                      {posts[readingPost].title}
                    </h3>
                  </div>
                </div>

                {/* Scrollable text body */}
                <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-xs text-navy-deep dark:text-slate-200 leading-relaxed text-justify bg-white dark:bg-[#081a33]">
                  
                  {/* Stats bar */}
                  <div className="flex items-center justify-between text-3xs font-semibold text-navy-mid/60 dark:text-slate-400 border-b pb-4 dark:border-slate-800">
                    <div>Published on: {posts[readingPost].date}</div>
                    <div>Reading Time: {posts[readingPost].readTime}</div>
                  </div>

                  {/* Body Text */}
                  <div className="space-y-4 markdown-mock text-xs sm:text-sm">
                    {posts[readingPost].content.split("\n\n").map((para, pIdx) => {
                      if (para.startsWith("###")) {
                        return (
                          <h4 key={pIdx} className="font-display font-extrabold text-xs sm:text-sm text-navy-deep dark:text-gold-main pt-2">
                            {para.replace("###", "").trim()}
                          </h4>
                        );
                      }
                      if (para.match(/^\d\./)) {
                        return (
                          <p key={pIdx} className="pl-4 border-l-2 border-gold-main whitespace-pre-wrap">
                            {para}
                          </p>
                        );
                      }
                      return <p key={pIdx}>{para}</p>;
                    })}
                  </div>

                </div>

                {/* Footer and Social indicators */}
                <div className="px-6 py-4 bg-slate-50 dark:bg-navy-mid/30 flex justify-between items-center border-t dark:border-slate-800 shrink-0">
                  <div className="flex items-center space-x-4 text-navy-mid/60 dark:text-slate-400 text-3xs font-bold">
                    <button className="flex items-center space-x-1 hover:text-rose-500 transition-colors cursor-pointer">
                      <Heart className="w-3.5 h-3.5" />
                      <span>24 Likes</span>
                    </button>
                    <button className="flex items-center space-x-1 hover:text-gold-main transition-colors cursor-pointer">
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>4 Comments</span>
                    </button>
                  </div>
                  <button
                    onClick={() => setReadingPost(null)}
                    className="px-4 py-1.5 bg-navy-deep dark:bg-gold-main text-white dark:text-navy-deep rounded text-3s font-bold hover:bg-navy-mid dark:hover:bg-gold-light transition-colors cursor-pointer"
                  >
                    Done Reading
                  </button>
                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
