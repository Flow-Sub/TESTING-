import { type MouseEvent, useCallback, useRef, useState, memo, useEffect } from "react";
import { 
  Palette, Globe, Smartphone, Cloud, Cog, Code2, ArrowRight, Zap, Database, Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { JournalEntry } from "../types";

const journalEntries: JournalEntry[] = [
  {
    id: "service-1",
    title: "Brand & UI Design",
    category: "Design",
    readTime: "Visual Identities & Figma",
    date: "Aesthetic & Logic",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-2",
    title: "Web Development",
    category: "Web",
    readTime: "React 19 / Next.js / Performance",
    date: "Modern Web Stack",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-3",
    title: "Mobile Applications",
    category: "App",
    readTime: "iOS & Android Solutions",
    date: "Native Experience",
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-4",
    title: "SaaS Architecture",
    category: "SaaS Application",
    readTime: "Cloud-Scale Infrastructure",
    date: "Multi-tenant Systems",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-5",
    title: "Workflow Automation",
    category: "Automation",
    readTime: "n8n & Custom AI Agents",
    date: "Efficiency First",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-6",
    title: "Data Extraction",
    category: "Web Scraping",
    readTime: "Structured Data Mining",
    date: "Intelligence Tools",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  }
];

const iconMap: Record<string, any> = {
  Design: Palette, Web: Globe, App: Smartphone,
  "SaaS Application": Cloud, Automation: Cog, "Web Scraping": Code2
};

const categoryColors: Record<string, string> = {
  Design: "text-rose-400", Web: "text-sky-400", App: "text-emerald-400",
  "SaaS Application": "text-violet-400", Automation: "text-amber-400", "Web Scraping": "text-indigo-400"
};

/** ── Creative Floating Background ── */
const FloatingParticles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let particles: { x: number; y: number; s: number; v: number }[] = [];
    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = Array.from({ length: 50 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        s: Math.random() * 2, v: Math.random() * 0.5
      }));
    };
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(255,255,255,0.1)";
      particles.forEach(p => {
        p.y -= p.v; if (p.y < 0) p.y = canvas.height;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    init(); animate();
    window.addEventListener("resize", init);
    return () => window.removeEventListener("resize", init);
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none opacity-40" />;
};

const ServiceCard = memo(function ServiceCard({ entry, index, onEntryClick }: { entry: JournalEntry, index: number, onEntryClick: any }) {
  const Icon = iconMap[entry.category] || Globe;
  const colorClass = categoryColors[entry.category] || "text-indigo-400";
  const isWide = index === 0 || index === 3 || index === 5;
  const isLogic = entry.category === "Automation" || entry.category === "Web Scraping";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      onClick={() => onEntryClick(entry)}
      className={`group relative rounded-[2.5rem] bg-[#111113] border border-white/[0.05] overflow-hidden cursor-pointer ${isWide ? "md:col-span-7" : "md:col-span-5"} min-h-[360px] flex flex-col transition-all duration-500 hover:border-white/20`}
    >
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        <img 
          src={entry.image} 
          alt="" 
          className="w-full h-full object-cover opacity-10 group-hover:opacity-30 group-hover:scale-110 transition-all duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-8 md:p-10 flex flex-col h-full flex-grow">
        <div className="flex justify-between items-start">
          <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] group-hover:border-white/20 group-hover:bg-white/5 transition-all duration-500">
            <Icon size={22} className={`${colorClass} transition-colors`} strokeWidth={1.5} />
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 group-hover:text-white/60 transition-colors">
              {entry.category}
            </span>
          </div>
        </div>

        <div className="mt-12 flex-grow">
          <h3 className="text-3xl md:text-4xl font-light text-white/90 leading-[1.1] tracking-tight group-hover:text-white transition-colors">
            {entry.title.split(' ').map((word, i) => (
              <span key={i} className={i === 0 ? "block font-medium" : "block opacity-60 group-hover:opacity-100"}>
                {word}
              </span>
            ))}
          </h3>
        </div>

        {/* Logic Visual for Automation/Scraping (Makes it "understandable") */}
        {isLogic && (
          <div className="absolute top-1/2 right-10 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-700 hidden md:flex items-center gap-4">
             <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-black/40"><Zap size={14} className="text-amber-400" /></div>
             <div className="w-8 h-px bg-white/20 relative overflow-hidden">
                <motion.div animate={{ x: [-40, 40] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-full h-full bg-white/60 shadow-[0_0_8px_white]" />
             </div>
             <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-black/40"><Database size={14} className="text-sky-400" /></div>
          </div>
        )}

        <div className="mt-auto pt-8 border-t border-white/[0.05] flex items-center justify-between">
          <div>
            <p className="text-xs text-white/40 group-hover:text-white/70 transition-colors">{entry.readTime}</p>
            <p className="text-[10px] font-mono text-white/20 mt-1 uppercase tracking-tighter">{entry.date}</p>
          </div>
          <div className="w-12 h-12 rounded-full border border-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500 transform group-hover:scale-110">
            <ArrowRight size={20} />
          </div>
        </div>
      </div>
    </motion.div>
  );
});

export default function Journal({ onEntryClick }: { onEntryClick: (entry: JournalEntry) => void }) {
  return (
    <section id="journal" className="bg-[#0a0a0b] py-24 md:py-32 relative overflow-hidden">
      <FloatingParticles />
      
      <div className="max-w-[1300px] mx-auto px-6 relative z-10">
        
        {/* Header - Fresh Typography */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-[1px] bg-indigo-500" />
              <span className="text-[11px] text-indigo-400 uppercase tracking-[0.4em] font-black">Capabilities</span>
            </div>
            <h2 className="text-6xl md:text-8xl font-light tracking-tighter text-white leading-[0.85]">
              Expertise <br /> 
              <span className="text-white/20 italic font-serif">& Systems.</span>
            </h2>
          </div>
          <div className="md:max-w-xs space-y-6">
            <p className="text-lg text-white/40 leading-relaxed font-light">
              Designing interfaces that <span className="text-white/80">convert</span> and systems that <span className="text-white/80">scale</span>. 
            </p>
            <button className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 hover:text-white transition-colors group">
              View All Work
              <div className="w-8 h-8 rounded-full border border-indigo-400/30 flex items-center justify-center group-hover:bg-indigo-400 group-hover:text-white transition-all">
                <ArrowRight size={14} />
              </div>
            </button>
          </div>
        </div>

        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {journalEntries.map((entry, i) => (
            <ServiceCard key={entry.id} entry={entry} index={i} onEntryClick={onEntryClick} />
          ))}
        </div>

        {/* Simple Bottom Banner */}
        <div className="mt-32 pt-20 border-t border-white/5 flex flex-col items-center">
          <p className="text-[10px] text-white/20 uppercase tracking-[1em] mb-8">Ready to build?</p>
          <button className="px-12 py-5 rounded-full bg-white text-black text-xs font-black uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-2xl shadow-indigo-500/20">
            Start a project
          </button>
        </div>
      </div>
    </section>
  );
}