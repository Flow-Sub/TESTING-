import { type MouseEvent, type ElementType } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate, useTransform } from "framer-motion";
import { ArrowRight, Palette, Globe, Smartphone, Cloud, Cog, Code2 } from "lucide-react";
import { JournalEntry } from "../types";

const journalEntries: JournalEntry[] = [
  {
    id: "service-1",
    title: "Brand & UI Design",
    category: "Design",
    readTime: "Crafting visual identities",
    date: "Figma / Framer",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-2",
    title: "Web Development",
    category: "Web",
    readTime: "Next.js / React / Tailwind",
    date: "Responsive & Fast",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-3",
    title: "Mobile Applications",
    category: "App",
    readTime: "React Native / Flutter",
    date: "iOS & Android",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-4",
    title: "SaaS Architecture",
    category: "SaaS Application",
    readTime: "Scalable Multi-tenant",
    date: "Cloud Native",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-5",
    title: "Workflow Automation",
    category: "Automation",
    readTime: "Zapier / Custom Scripts",
    date: "Zero Manual Work",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "service-6",
    title: "Data Extraction",
    category: "Web Scraping",
    readTime: "Python / Playwright",
    date: "Structured Datasets",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
  }
];

// FIX: Changed React.ElementType to ElementType
const iconMap: Record<string, ElementType> = {
  "Design": Palette,
  "Web": Globe,
  "App": Smartphone,
  "SaaS Application": Cloud,
  "Automation": Cog,
  "Web Scraping": Code2,
};

interface JournalProps {
  onEntryClick: (entry: JournalEntry) => void;
}

function ServiceCard({ entry, index, onEntryClick }: { entry: JournalEntry; index: number; onEntryClick: (entry: JournalEntry) => void }) {
  const Icon = iconMap[entry.category] || Globe;
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { stiffness: 150, damping: 25 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  // Subtle 3D tilt
  const rotateX = useTransform(springY, [0, 300], [4, -4]);
  const rotateY = useTransform(springX, [0, 500], [-4, 4]);

  // Smooth, elegant spotlight
  const spotlight = useMotionTemplate`
    radial-gradient(
      800px circle at ${springX}px ${springY}px, 
      rgba(255, 255, 255, 0.06), 
      transparent 40%
    )
  `;

  // FIX: Changed React.MouseEvent to MouseEvent
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isLarge = index === 0 || index === 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onEntryClick(entry)}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ease-out hover:-translate-y-1 ${
        isLarge ? "md:col-span-7" : "md:col-span-5"
      }`}
    >
      {/* Sleek Background Layer */}
      <div className="absolute inset-0 z-0 bg-surface/40 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)] rounded-2xl" />
      
      {/* Background Image (Hidden by default, revealed on hover) */}
      <div className="absolute inset-0 z-0 transition-opacity duration-700 opacity-0 group-hover:opacity-100">
        <img
          src={entry.image}
          alt={entry.category}
          className="w-full h-full object-cover scale-105 transition-transform duration-[1.2s] ease-out group-hover:scale-100"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        {/* Dark gradient to keep text readable when image appears */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/80 to-transparent" />
      </div>

      {/* Cursor Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-[2] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: spotlight }}
      />

      {/* Clean Content Container */}
      <div className="relative z-10 p-8 md:p-10 h-full flex flex-col justify-between min-h-[280px]">
        
        {/* Top Section: Icon & Interactive Arrow */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="p-2.5 rounded-xl bg-stroke/30 text-muted group-hover:bg-white/10 group-hover:text-white transition-all duration-500">
              <Icon className="w-5 h-5" />
            </div>
            
            {/* Sliding Category Tag */}
            <span className="text-[11px] text-muted uppercase tracking-[0.2em] font-semibold translate-x-[-10px] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500 delay-75 group-hover:text-white/70">
              {entry.category}
            </span>
          </div>

          {/* Sleek Magnetic Arrow */}
          <div className="w-10 h-10 rounded-full border border-stroke/50 bg-bg/50 flex items-center justify-center text-muted scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all duration-500 shadow-[0_0_15px_rgba(0,0,0,0)] group-hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>

        {/* Middle Section: Title & Description */}
        <div className="mt-auto space-y-4">
          <h3 className="text-2xl md:text-3xl font-display italic font-normal text-text-primary group-hover:text-white transition-colors duration-500 leading-[1.1] translate-y-2 group-hover:translate-y-0">
            {entry.title}
          </h3>
          
          <p className="text-sm text-muted group-hover:text-white/60 transition-colors duration-500 max-w-xs translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
            {entry.readTime}
          </p>

          {/* Bottom Minimal Tech Tag */}
          <div className="pt-4 border-t border-stroke/30 group-hover:border-white/10 transition-colors duration-500">
            <span className="font-mono text-[10px] text-muted/50 group-hover:text-white/30 uppercase tracking-widest transition-colors duration-500">
              {entry.date}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Journal({ onEntryClick }: JournalProps) {
  return (
    <section id="journal" className="bg-bg py-16 md:py-24 relative overflow-hidden">
      {/* Minimal Background Accents */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-stroke/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-body font-semibold">
                Journal
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-text-primary mb-4 leading-none">
              What we <span className="font-display italic font-medium">build</span>
            </h2>

            <p className="text-sm md:text-base text-muted max-w-md">
              End-to-end execution from pixel-perfect interfaces to robust backend automations.
            </p>
          </div>

          {/* Desktop Action Button */}
          <button className="group relative hidden md:inline-flex items-center gap-2 rounded-full text-xs uppercase tracking-[0.15em] font-semibold px-6 py-3 border border-stroke text-text-primary overflow-hidden cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300">
            <span className="absolute inset-0 rounded-full p-[1px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="flex items-center gap-2 justify-center w-full h-full rounded-full bg-bg text-text-primary">
                Start a project <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </span>
            <span className="relative z-10 flex items-center gap-2">
              Start a project <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          {journalEntries.map((entry, index) => (
            // @ts-expect-error React intercepts 'key', TS falsely flags it here
            <ServiceCard key={entry.id} entry={entry} index={index} onEntryClick={onEntryClick} />
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-10 flex justify-center md:hidden">
          <button className="group relative inline-flex items-center gap-2 rounded-full text-xs uppercase tracking-[0.15em] font-semibold px-6 py-3 border border-stroke text-text-primary cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300">
            <span className="absolute -inset-[1px] rounded-full p-[1.5px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            Start a project <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}