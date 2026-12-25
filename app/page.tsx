"use client";

import { useState } from "react";
import { Header } from "@/app/components/Header";
import { Hero } from "@/app/components/Hero";
import { Footer } from "@/app/components/Footer";
import { ScrollEnhancements } from "@/app/components/ScrollEnhancements";
import { Contact } from "@/app/components/Contact";
import {
  About,
  Journey,
  Project,
  Services,
  Stats,
  Toolkit,
} from "@/app/components/PortfolioSections";

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "portfolio portfolio-dark" : "portfolio"}>
      <ScrollEnhancements />
      <Header
        darkMode={darkMode}
        onThemeToggle={() => setDarkMode((current) => !current)}
      />
      <main id="top">
        <Hero />
        <Stats />
        <About />
        <Toolkit />
        <Services />
        <Project />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
