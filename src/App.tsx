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

          {/* Floating WhatsApp Icon */}
          <a
            href="https://wa.me/966592045088"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95"
            aria-label="Chat on WhatsApp"
          >
            <svg
              className="h-8 w-8 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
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