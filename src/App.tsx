/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import About from "./components/About.tsx";
import Services from "./components/Services.tsx";
import Skills from "./components/Skills.tsx";
import Calculators from "./components/Calculators.tsx";
import Timeline from "./components/Timeline.tsx";
import Certifications from "./components/Certifications.tsx";
import Testimonials from "./components/Testimonials.tsx";
import Blog from "./components/Blog.tsx";
import Contact from "./components/Contact.tsx";
import Footer from "./components/Footer.tsx";
import ClientPortal from "./components/ClientPortal.tsx";

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("workspace-theme");
      // Default to Elegant Dark setting
      return saved !== "light";
    }
    return true;
  });

  const [isPortalOpen, setIsPortalOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("workspace-theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("workspace-theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleScheduleRedirect = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#0A2342] text-navy-deep dark:text-slate-100 transition-colors duration-300 overflow-x-hidden antialiased">
      {/* Sticky Top Navigation */}
      <Navbar isDark={isDark} toggleTheme={toggleTheme} onOpenClientPortal={() => setIsPortalOpen(true)} />

      {/* Main Single Page Sections */}
      <main className="relative">
        <Hero onScheduleClick={handleScheduleRedirect} />
        <About />
        <Services />
        <Skills />
        <Calculators />
        <Timeline />
        <Certifications />
        <Testimonials />
        <Blog />
        <Contact />
      </main>

      {/* Secure Client Portal Interactive Simulation */}
      <ClientPortal isOpen={isPortalOpen} onClose={() => setIsPortalOpen(false)} />

      {/* Global Footer Credits */}
      <Footer />
    </div>
  );
}

