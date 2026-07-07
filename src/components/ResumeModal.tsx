import { motion } from "framer-motion";
import { X, Award, Briefcase, GraduationCap, Code } from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Side Drawer Panel */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 220 }}
        className="relative w-full max-w-2xl h-full bg-surface border-l border-stroke/40 overflow-y-auto z-10 p-8 md:p-12 flex flex-col justify-between"
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-10 border-b border-stroke pb-6">
          <div>
            <h2 className="text-3xl font-display italic text-text-primary">Curriculum Vitae</h2>
            <p className="text-xs text-muted font-mono mt-1">Swift Automates — Chicago, IL</p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-stroke hover:bg-stroke/40 text-text-primary flex items-center justify-center cursor-pointer transition-all duration-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-grow space-y-12 pr-2">
          {/* Section: Experience */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Briefcase className="w-4 h-4 text-muted" />
              <h3 className="text-xs uppercase tracking-[0.25em] font-bold text-text-primary">Experience</h3>
            </div>
            
            <div className="space-y-8">
              <div className="relative pl-6 border-l border-stroke/50 group">
                <div className="absolute left-[-4.5px] top-1.5 w-2 h-2 rounded-full bg-stroke group-hover:accent-gradient transition-all duration-300" />
                <span className="text-[10px] font-mono text-muted block mb-1">2023 — Present</span>
                <h4 className="text-base font-semibold text-text-primary">Lead Creative Technologist</h4>
                <p className="text-xs text-muted/80 italic mb-2">Stripe Design Studio</p>
                <p className="text-sm text-muted">Directing design systems engineering, fluid micro-interactions, and visual branding paradigms.</p>
              </div>

              <div className="relative pl-6 border-l border-stroke/50 group">
                <div className="absolute left-[-4.5px] top-1.5 w-2 h-2 rounded-full bg-stroke group-hover:accent-gradient transition-all duration-300" />
                <span className="text-[10px] font-mono text-muted block mb-1">2020 — 2023</span>
                <h4 className="text-base font-semibold text-text-primary">Senior Interaction Engineer</h4>
                <p className="text-xs text-muted/80 italic mb-2">Apple — Special Projects Group</p>
                <p className="text-sm text-muted">Architected exploratory spatial computing interfaces, shader models, and high-fidelity mockups.</p>
              </div>

              <div className="relative pl-6 border-l border-stroke/50 group">
                <div className="absolute left-[-4.5px] top-1.5 w-2 h-2 rounded-full bg-stroke group-hover:accent-gradient transition-all duration-300" />
                <span className="text-[10px] font-mono text-muted block mb-1">2017 — 2020</span>
                <h4 className="text-base font-semibold text-text-primary">Product Engineer & Designer</h4>
                <p className="text-xs text-muted/80 italic mb-2">Vercel (Formerly ZEIT)</p>
                <p className="text-sm text-muted">Designed and coded key elements of documentation layouts, template interfaces, and developer dashboards.</p>
              </div>
            </div>
          </div>

          {/* Section: Education */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-4 h-4 text-muted" />
              <h3 className="text-xs uppercase tracking-[0.25em] font-bold text-text-primary">Education</h3>
            </div>
            
            <div className="space-y-6">
              <div className="relative pl-6 border-l border-stroke/50">
                <span className="text-[10px] font-mono text-muted block mb-1">2015 — 2017</span>
                <h4 className="text-base font-semibold text-text-primary">MFA in Interaction Design</h4>
                <p className="text-sm text-muted">School of Visual Arts, New York</p>
              </div>

              <div className="relative pl-6 border-l border-stroke/50">
                <span className="text-[10px] font-mono text-muted block mb-1">2011 — 2015</span>
                <h4 className="text-base font-semibold text-text-primary">BS in Computer Science & Art</h4>
                <p className="text-sm text-muted">University of Chicago, IL</p>
              </div>
            </div>
          </div>

          {/* Section: Core Skills */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Code className="w-4 h-4 text-muted" />
              <h3 className="text-xs uppercase tracking-[0.25em] font-bold text-text-primary">Expertise</h3>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {[
                "Creative Direction",
                "TypeScript & React",
                "GLSL & Shaders",
                "CGI / Motion Design",
                "UI/UX Design Systems",
                "HLS Media Engineering",
                "Framer Motion",
                "GSAP Animation",
                "Product Architecture"
              ].map((skill) => (
                <span
                  key={skill}
                  className="text-xs text-text-primary bg-stroke/30 px-3.5 py-1.5 rounded-full border border-stroke/40"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-12 pt-6 border-t border-stroke/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[10px] text-muted font-mono">
            UPDATED: JULY 2026
          </div>
          
          <button className="w-full sm:w-auto relative rounded-full text-xs uppercase tracking-[0.15em] font-bold px-6 py-3 border border-stroke text-text-primary cursor-pointer hover:scale-105 active:scale-95 transition-transform overflow-hidden group">
            <span className="absolute inset-0 rounded-full p-[1px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="flex items-center justify-center w-full h-full rounded-full bg-surface text-text-primary">
                Download PDF
              </span>
            </span>
            <span className="relative z-10">Download PDF</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
