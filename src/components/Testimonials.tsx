import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const list = [
    {
      id: "test-1",
      name: "Suresh Ramanathan",
      role: "Managing Director",
      company: "Apex Tech Logistics Ltd",
      text: "Arvind helped us restructure our investments and significantly improve long-term returns. His direct plan approach saved us extensive distributor commissions.",
      location: "Chennai",
    },
    {
      id: "test-2",
      name: "Meera Krishnan",
      role: "Senior Lead Architect",
      company: "Global Tech Solutions",
      text: "Professional, knowledgeable, and always available for financial guidance. He didn't push high-fee insurance models, unlike other mainstream brokers.",
      location: "Bengaluru",
    },
    {
      id: "test-3",
      name: "Dr. Aditya Sen",
      role: "Lead Orthopedic Surgeon",
      company: "Apollo Medical City",
      text: "As a practicing doctor, I have zero hours for stock screening. Arvind built a custom passive retirement systematic plan that matches my cash flows smoothly.",
      location: "Hyderabad",
    },
    {
      id: "test-4",
      name: "Rajesh & Priya Deshmukh",
      role: "NRI Founders",
      company: "Silicon Valley Design Labs",
      text: "His deep clarity on NRI cross-border compliance, dual-tax treaties, and direct stock models gave our offshore funds pristine security.",
      location: "San Jose, California",
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === list.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? list.length - 1 : prev - 1));
  };

  return (
    <section
      id="testimonials"
      className="py-24 bg-slate-50 dark:bg-[#09152C] border-t border-slate-100 dark:border-slate-900/50 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-widest text-gold-deep dark:text-gold-main font-bold font-display px-3 py-1 rounded-full bg-gold-main/10 inline-block">
            Client Success
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-navy-deep dark:text-white">
            Client Testimonials
          </h2>
          <div className="w-16 h-1 bg-gold-main mx-auto rounded-full" />
        </div>

        {/* Carousel Holder */}
        <div className="max-w-3xl mx-auto relative px-4 sm:px-12">
          
          <div className="relative min-h-[280px] sm:min-h-[220px] bg-white dark:bg-[#0A2342]/40 rounded-3xl p-8 sm:p-12 border border-slate-100 dark:border-gold-main/10 shadow-2xl flex flex-col justify-between">
            {/* Quote Icon */}
            <Quote className="absolute top-6 right-8 w-12 h-12 text-navy-deep/[0.03] dark:text-gold-main/[0.04] pointer-events-none stroke-[3]" />

            {/* Testimonial Active Slide */}
            <div className="space-y-6">
              {/* Stars decoration */}
              <div className="flex space-x-1">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-4 h-4 fill-gold-main text-gold-main" />
                ))}
              </div>

              {/* Text */}
              <p className="font-sans text-sm sm:text-base italic text-navy-mid/95 dark:text-slate-200 leading-relaxed text-justify">
                "{list[currentIndex].text}"
              </p>
            </div>

            {/* Client Info line */}
            <div className="mt-8 pt-6 border-t border-dashed border-slate-100 dark:border-navy-light/40 flex items-center justify-between">
              <div>
                <h4 className="font-display font-bold text-sm text-navy-deep dark:text-white">
                  {list[currentIndex].name}
                </h4>
                <p className="font-sans text-3xs font-semibold text-gold-deep dark:text-gold-main">
                  {list[currentIndex].role}, {list[currentIndex].company}
                </p>
              </div>
              <span className="font-sans text-3xs font-bold uppercase tracking-wider text-navy-mid/40 dark:text-slate-400">
                {list[currentIndex].location}
              </span>
            </div>

          </div>

          {/* Carousel Arrows */}
          <div className="flex justify-center sm:justify-between items-center mt-6 sm:mt-0 sm:absolute sm:inset-y-0 sm:-left-4 sm:-right-4 px-2 hover:opacity-100 duration-200 gap-4">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white dark:bg-navy-mid hover:bg-gold-main hover:text-navy-deep text-navy-deep dark:text-gold-light border border-slate-100 dark:border-gold-main/15 shadow-md transition-colors cursor-pointer"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white dark:bg-navy-mid hover:bg-gold-main hover:text-navy-deep text-navy-deep dark:text-gold-light border border-slate-100 dark:border-gold-main/15 shadow-md transition-colors cursor-pointer"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Paging Dots */}
          <div className="flex justify-center space-x-2 mt-8">
            {list.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx ? "w-6 bg-gold-main" : "w-2 bg-slate-300 dark:bg-navy-deep"
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
