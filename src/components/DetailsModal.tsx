import { motion } from "framer-motion";
import { X, ExternalLink, Calendar, Code, User, Compass } from "lucide-react";
import { Project, JournalEntry } from "../types";

interface DetailsModalProps {
  item: Project | JournalEntry | null;
  onClose: () => void;
}

export default function DetailsModal({ item, onClose }: DetailsModalProps) {
  if (!item) return null;

  // Determine if it is a Project or Journal Entry
  const isProject = "category" in item && !("readTime" in item);
  const isJournal = "readTime" in item;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-10">
      {/* Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/95 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Main Panel */}
      <motion.div
        initial={{ scale: 0.94, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 26, stiffness: 220 }}
        className="relative w-full max-w-4xl max-h-[90vh] bg-surface border border-stroke rounded-3xl overflow-y-auto z-10 flex flex-col md:flex-row shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full bg-bg border border-stroke hover:bg-stroke/40 text-text-primary flex items-center justify-center cursor-pointer transition-all duration-300 z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Huge Visual Frame */}
        <div className="w-full md:w-[45%] aspect-[4/3] md:aspect-auto md:min-h-[500px] bg-bg relative overflow-hidden">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 halftone-overlay opacity-[0.1] mix-blend-multiply pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Right Column: Explanatory Content */}
        <div className="w-full md:w-[55%] p-6 md:p-10 flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              {/* Category */}
              <span className="text-[10px] text-muted uppercase tracking-[0.3em] font-semibold mb-2 block">
                {isProject ? (item as Project).category : (item as JournalEntry).category}
              </span>
              
              {/* Title */}
              <h3 className="text-3xl md:text-4xl font-light text-text-primary leading-tight font-display italic">
                {item.title}
              </h3>
            </div>

            {/* Narrative detail (Mocked according to title but highly descriptive and premium) */}
            <div className="space-y-4 text-sm text-muted leading-relaxed">
              <p>
                {isProject ? (
                  `The ${item.title} initiative showcases modern responsive development with highly polished fluid micro-interactions, utilizing custom shader architectures and spatial layouts to craft elegant, sensory web experiences.`
                ) : (
                  `Exploring the subtle, understated design choices that define modern premium digital products. This article breaks down the mathematical alignment of curves, transitions, and palettes that create professional authority.`
                )}
              </p>
              <p>
                By engineering custom asset compression, leveraging HLS streaming buffers, and minimizing client-side main thread operations, we maintain fluid visual excellence without compromising baseline performance indicators.
              </p>
            </div>

            {/* Core metadata stats */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-stroke/60 text-xs select-none">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-muted" />
                <div>
                  <p className="text-muted/60 uppercase text-[9px] font-mono leading-none">Released</p>
                  <p className="text-text-primary font-medium mt-1">
                    {isProject ? "Spring 2026" : (item as JournalEntry).date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Code className="w-3.5 h-3.5 text-muted" />
                <div>
                  <p className="text-muted/60 uppercase text-[9px] font-mono leading-none">Platform</p>
                  <p className="text-text-primary font-medium mt-1">
                    {isProject ? "React + GLSL" : "Design Research"}
                  </p>
                </div>
              </div>

              {isProject && (
                <>
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5 text-muted" />
                    <div>
                      <p className="text-muted/60 uppercase text-[9px] font-mono leading-none">Client</p>
                      <p className="text-text-primary font-medium mt-1">Stripe Innovation</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Compass className="w-3.5 h-3.5 text-muted" />
                    <div>
                      <p className="text-muted/60 uppercase text-[9px] font-mono leading-none">Role</p>
                      <p className="text-text-primary font-medium mt-1">Lead Architect</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Action Footer */}
          <div className="mt-8 pt-6 border-t border-stroke/60 flex items-center justify-between">
            <div className="text-[10px] text-muted font-mono uppercase tracking-wider">
              {isJournal ? "Journal Entry" : "Featured Case Study"}
            </div>

            <a
              href={isProject ? "https://github.com" : "#"}
              className="relative inline-flex items-center gap-2 rounded-full text-xs uppercase tracking-[0.15em] font-semibold px-5 py-2.5 bg-text-primary text-bg overflow-hidden cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <span>{isProject ? "Launch Demo" : "Read Full Post"}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
