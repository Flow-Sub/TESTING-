import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onResumeClick: () => void;
}

export default function Navbar({ activeSection, onNavigate, onResumeClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [logoHovered, setLogoHovered] = useState(false);
  const [sayHiHovered, setSayHiHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4">
      <div
        className={`inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface/80 px-2 py-1.5 md:py-2 transition-all duration-300 ${
          isScrolled ? "shadow-lg shadow-black/40 border-white/20 bg-surface" : ""
        }`}
      >
        {/* 1. Logo */}
        <button
          id="nav-logo"
          onClick={() => onNavigate("home")}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          className="relative flex items-center justify-center w-8 h-8 rounded-full cursor-pointer transition-transform duration-300 hover:scale-110 active:scale-95"
        >
          {/* Outer Ring with Accent Gradient */}
          <div
            className={`absolute inset-0 rounded-full accent-gradient p-[1.5px] transition-transform duration-700 ease-in-out ${
              logoHovered ? "rotate-180" : "rotate-0"
            }`}
          >
            <div className="w-full h-full rounded-full bg-bg" />
          </div>
          {/* Inner Text */}
          <span className="relative z-10 font-display italic text-text-primary text-[12px] font-bold tracking-tight">
            SA
          </span>
        </button>

        {/* Divider (hidden on mobile) */}
        <div className="hidden sm:block w-px h-5 bg-stroke mx-2" />

        {/* 2. Nav Links */}
        <div className="flex items-center gap-1">
          {["Home", "Work"].map((link) => {
            const sectionId = link.toLowerCase();
            const isActive = activeSection === sectionId;
            return (
              <button
                key={link}
                id={`nav-link-${sectionId}`}
                onClick={() => onNavigate(sectionId)}
                className={`text-xs sm:text-sm font-medium rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "text-text-primary bg-stroke/60 font-semibold"
                    : "text-muted hover:text-text-primary hover:bg-stroke/30"
                }`}
              >
                {link}
              </button>
            );
          })}

          {/* Resume link triggers a beautiful CV Modal overlay */}
          {/* <button
            id="nav-link-resume"
            onClick={onResumeClick}
            className={`text-xs sm:text-sm font-medium rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-all duration-300 cursor-pointer ${
              activeSection === "resume"
                ? "text-text-primary bg-stroke/60 font-semibold"
                : "text-muted hover:text-text-primary hover:bg-stroke/30"
            }`}
          >
            Resume
          </button> */}
        </div>

        {/* Divider */}
        <div className="w-px h-5 bg-stroke mx-2" />

        {/* 3. Say hi button */}
        <button
          id="nav-btn-sayhi"
          onClick={() => onNavigate("contact")}
          onMouseEnter={() => setSayHiHovered(true)}
          onMouseLeave={() => setSayHiHovered(false)}
          className="relative text-xs sm:text-sm rounded-full py-1.5 sm:py-2 px-3 sm:px-4 text-text-primary transition-all duration-300 cursor-pointer"
        >
          {/* Expanding Gradient Border on Hover */}
          <AnimatePresence>
            {sayHiHovered && (
              <motion.span
                layoutId="sayhi-border"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute -inset-[1.5px] rounded-full accent-gradient -z-10"
              />
            )}
          </AnimatePresence>

          {/* Button Content with backdrop-blur */}
          <span className="flex items-center gap-1 relative z-10">
            Say hi <span className="font-mono text-[10px] md:text-xs">↗</span>
          </span>
        </button>
      </div>
    </nav>
  );
}
