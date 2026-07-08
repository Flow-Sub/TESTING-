import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, Image as ImageIcon } from "lucide-react";
import { ExplorationItem } from "../types";
import Strands from "./Strands"; 

// Register ScrollTrigger plugin with GSAP
gsap.registerPlugin(ScrollTrigger);

const explorations: ExplorationItem[] = [
  {
    id: "exp-1",
    title: "Mobile Applications",
    category: "React Native • Flutter • Kotlin",
    image: "https://shakuro.com/__blog/wp-content/uploads/2024/12/original-2ca8bd9903de5cfb51f33c3073045e13-360x270.jpg",
    rotation: "-rotate-3 hover:rotate-0"
  },
  {
    id: "exp-2",
    title: "Task Automation",
    category: "Architectural Drafting",
    image: "https://img.magnific.com/premium-photo/closeup-oblique-angle-view-ai-agent-digital-workflow-interface-screen-displaying-interconnected-node-network-system-dark-background_47274-3991.jpg",
    rotation: "rotate-6 hover:rotate-0"
  },
  {
    id: "exp-3",
    title: "AI Chatbots",
    category: "OpenAI • Claude • Gemini",
    image: "https://mir-s3-cdn-cf.behance.net/projects/404/bb0a58180302477.Y3JvcCwxNjAwLDEyNTEsMCww.png",
    rotation: "-rotate-6 hover:rotate-0"
  },
  {
    id: "exp-4",
    title: "SAAS + Fintech",
    category: "Custom Software Development + No Code",
    image: "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/3e2b4c198555067.664350f7ef478.png",
    rotation: "rotate-3 hover:rotate-0"
  },
  {
    id: "exp-5",
    title: "AI Automation",
    category: "Atmospheric Render",
    image: "https://mir-s3-cdn-cf.behance.net/projects/404/2d5844239196805.Y3JvcCwxMjE0LDk0OSwwLDA.png",
    rotation: "-rotate-2 hover:rotate-0"
  },
  {
    id: "exp-6",
    title: "AI Voice Agents",
    category: "Monochrome Portraits",
    image: "https://i.pinimg.com/videos/thumbnails/originals/08/fd/5c/08fd5cb28f0e81564d67b9828a229d9a.0000000.jpg",
    rotation: "rotate-4 hover:rotate-0"
  }
];

export default function Explorations() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const [activeItem, setActiveItem] = useState<ExplorationItem | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const leftCol = leftColRef.current;
    const rightCol = rightColRef.current;

    if (!container || !leftCol || !rightCol) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftCol,
        { y: 80 },
        {
          y: -280,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          }
        }
      );

      gsap.fromTo(
        rightCol,
        { y: -80 },
        {
          y: 280,
          ease: "none",
          scrollTrigger: {
            trigger: container,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          }
        }
      );
    }, container);

    return () => ctx.revert();
  }, []);

  const leftItems = explorations.filter((_, i) => i % 2 === 0);
  const rightItems = explorations.filter((_, i) => i % 2 !== 0);

  return (
    <section
      ref={containerRef}
      id="explorations"
      className="relative min-h-[220vh] md:min-h-[280vh] bg-[#080808] border-y border-stroke/50"
    >
      {/* Background visual detail */}
      <div className="absolute inset-0 halftone-overlay opacity-[0.03] pointer-events-none" />

      {/* 1. Sticky Pinned Center Text */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center text-center z-10 px-6 overflow-hidden">
        
        {/* --- STATIC STRANDS BACKGROUND --- */}
        {/* Placed inside sticky so it locks exactly to the viewport height */}
        <div className="absolute inset-0 pointer-events-none z-[-1]">
          <Strands
            colors={["#F97316","#7C3AED","#06B6D4"]}
            count={3}
            speed={0.5}
            amplitude={1}
            waviness={1}
            thickness={0.7}
            glow={2.6}
            taper={3}
            spread={1}
            intensity={0.6}
            saturation={2}
            opacity={1}
            scale={1.5}
            glass={false}
            refraction={1}
            dispersion={1}
            glassSize={1}
            hueShift={0}
          />
        </div>
        {/* --------------------------------- */}

        <div className="relative max-w-md bg-[#080808]/80 backdrop-blur-md p-8 rounded-3xl border border-white/[0.04] shadow-2xl shadow-black/50">
          <span className="text-xs text-muted uppercase tracking-[0.35em] mb-4 block font-body font-semibold">
            Explorations
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-text-primary tracking-tight mb-4">
            Technology <span className="font-display italic font-medium">Stack</span>
          </h2>
          <p className="text-xs md:text-sm text-muted mb-8 max-w-sm mx-auto leading-relaxed">
            Modern technologies powering scalable, secure, and intelligent software solutions.
          </p>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full text-[10px] md:text-xs uppercase tracking-[0.2em] font-semibold px-6 py-3 border border-stroke bg-surface hover:bg-stroke/40 text-text-primary transition-all duration-300"
          >
            Visit Dribbble <span className="text-[9px] font-mono">↗</span>
          </a>
        </div>
      </div>

      {/* 2. Parallax Flanking Columns */}
      {/* Left Column (Parallaxes Upwards) */}
      <div
        ref={leftColRef}
        className="absolute left-4 sm:left-8 md:left-12 lg:left-24 top-24 flex flex-col gap-12 sm:gap-16 md:gap-24 w-[130px] sm:w-[220px] md:w-[280px] lg:w-[320px] z-20"
      >
        {leftItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className={`group bg-surface border border-stroke/80 p-2 md:p-3 rounded-2xl md:rounded-3xl cursor-pointer shadow-lg shadow-black/50 overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:shadow-black/70 ${item.rotation}`}
          >
            <div className="aspect-square rounded-xl md:rounded-2xl overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-text-primary">
                  <ImageIcon className="w-4 h-4" />
                </div>
              </div>
            </div>
            <div className="mt-2 md:mt-3 px-1 md:px-2 flex justify-between items-center">
              <div>
                <p className="text-[8px] md:text-[10px] text-muted uppercase tracking-wider">
                  {item.category}
                </p>
                <h4 className="text-xs md:text-sm font-light font-display italic text-text-primary/95">
                  {item.title}
                </h4>
              </div>
              <span className="text-[9px] font-mono text-muted/60">↗</span>
            </div>
          </div>
        ))}
      </div>

      {/* Right Column (Parallaxes Downwards) */}
      <div
        ref={rightColRef}
        className="absolute right-4 sm:right-8 md:right-12 lg:right-24 top-48 flex flex-col gap-12 sm:gap-16 md:gap-24 w-[130px] sm:w-[220px] md:w-[280px] lg:w-[320px] z-20"
      >
        {rightItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className={`group bg-surface border border-stroke/80 p-2 md:p-3 rounded-2xl md:rounded-3xl cursor-pointer shadow-lg shadow-black/50 overflow-hidden transition-all duration-500 hover:scale-[1.03] hover:shadow-black/70 ${item.rotation}`}
          >
            <div className="aspect-square rounded-xl md:rounded-2xl overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-text-primary">
                  <ImageIcon className="w-4 h-4" />
                </div>
              </div>
            </div>
            <div className="mt-2 md:mt-3 px-1 md:px-2 flex justify-between items-center">
              <div>
                <p className="text-[8px] md:text-[10px] text-muted uppercase tracking-wider">
                  {item.category}
                </p>
                <h4 className="text-xs md:text-sm font-light font-display italic text-text-primary/95">
                  {item.title}
                </h4>
              </div>
              <span className="text-[9px] font-mono text-muted/60">↗</span>
            </div>
          </div>
        ))}
      </div>

      {/* 3. Lightbox Overlay Component */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-md z-[9999] flex flex-col justify-center items-center p-6"
            onClick={() => setActiveItem(null)}
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-surface border border-stroke flex items-center justify-center text-text-primary hover:scale-110 active:scale-95 transition-transform"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="max-w-2xl w-full bg-surface border border-stroke rounded-3xl p-4 md:p-6 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="aspect-square rounded-2xl overflow-hidden bg-bg relative">
                <img
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="mt-6 flex justify-between items-end">
                <div>
                  <span className="text-xs text-muted uppercase tracking-widest block mb-1">
                    {activeItem.category}
                  </span>
                  <h3 className="text-2xl font-light text-text-primary font-display italic leading-none">
                    {activeItem.title}
                  </h3>
                </div>
                
                <div className="p-[1px] rounded-full accent-gradient-border">
                  <span className="text-[10px] font-mono text-black font-semibold bg-white px-4 py-1.5 rounded-full block uppercase">
                    Sandbox Code
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}