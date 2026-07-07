import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";

// Components
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SelectedWorks from "./components/SelectedWorks";
import Journal from "./components/Journal";
import Explorations from "./components/Explorations";
import Stats from "./components/Stats";
import ContactFooter from "./components/ContactFooter";
import ResumeModal from "./components/ResumeModal";
import DetailsModal from "./components/DetailsModal";

// Types
import { Project, JournalEntry } from "./types";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeDetailItem, setActiveDetailItem] = useState<Project | JournalEntry | null>(null);

  // Intersection Observer for scroll-linked active section states
  useEffect(() => {
    if (isLoading) return;

    const sections = ["home", "work", "explorations", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          threshold: 0.2,
          rootMargin: "-20% 0px -45% 0px", // Bias toward the top-middle third
        }
      );
      observer.observe(el);
      return { el, observer };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.el);
        }
      });
    };
  }, [isLoading]);

  // Smooth scroll navigator
  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="relative min-h-screen bg-bg text-text-primary selection:bg-text-primary selection:text-bg">
      {/* 1. Immersive loading screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* 2. Main content pages */}
      {!isLoading && (
        <div className="relative">
          {/* Header & Floating Pill Navigation */}
          <Navbar
            activeSection={activeSection}
            onNavigate={handleNavigate}
            onResumeClick={() => setIsResumeOpen(true)}
          />

          {/* Section 2: Hero viewport with background HLS video */}
          <Hero
            onSeeWork={() => handleNavigate("work")}
            onReachOut={() => handleNavigate("contact")}
          />

          {/* Section 3: Selected works grid */}
          <SelectedWorks onProjectClick={(proj) => setActiveDetailItem(proj)} />

          {/* Section 4: Journal horizontal list cards */}
          <Journal onEntryClick={(entry) => setActiveDetailItem(entry)} />

          {/* Section 5: Explorations parallax sandbox (visual playground) */}
          <Explorations />

          {/* Section 6: Elegant high contrast stats columns */}
          <Stats />

          {/* Section 7: Footer bar + Vertical HLS flipped video + GSAP marquee */}
          <ContactFooter />
        </div>
      )}

      {/* 3. Sliding Curriculum Vitae Panel Overlay */}
      {/* <AnimatePresence>
        {isResumeOpen && (
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        )}
      </AnimatePresence> */}

      {/* 4. Immersive Project/Article Details Overlay */}
      <AnimatePresence>
        {activeDetailItem && (
          <DetailsModal
            item={activeDetailItem}
            onClose={() => setActiveDetailItem(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
