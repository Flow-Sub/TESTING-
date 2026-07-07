import { type MouseEvent, type ElementType, useCallback, useRef, useState, memo } from "react";
import { Palette, Globe, Smartphone, Cloud, Cog, Code2, ArrowRight } from "lucide-react";
import type { JournalEntry } from "../types";

const journalEntries: JournalEntry[] = [
  {
    id: "service-1",
    title: "Brand & UI Design",
    category: "Design",
    readTime: "Crafting visual identities",
    date: "Figma / Framer",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "service-2",
    title: "Web Development",
    category: "Web",
    readTime: "Next.js / React / Tailwind",
    date: "Responsive & Fast",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "service-3",
    title: "Mobile Applications",
    category: "App",
    readTime: "React Native / Flutter",
    date: "iOS & Android",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "service-4",
    title: "SaaS Architecture",
    category: "SaaS Application",
    readTime: "Scalable Multi-tenant",
    date: "Cloud Native",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "service-5",
    title: "Workflow Automation",
    category: "Automation",
    readTime: "Zapier / Custom Scripts",
    date: "Zero Manual Work",
    image: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "service-6",
    title: "Data Extraction",
    category: "Web Scraping",
    readTime: "Python / Playwright",
    date: "Structured Datasets",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=200&q=80"
  }
];

const iconMap: Record<string, ElementType> = {
  Design: Palette,
  Web: Globe,
  App: Smartphone,
  "SaaS Application": Cloud,
  Automation: Cog,
  "Web Scraping": Code2
};

/* ── Subtle color accents per card ── */
const cardAccents = [
  { dot: "bg-rose-400/70",  glow: "group-hover:shadow-rose-500/[0.07]",  border: "group-hover:border-rose-400/20"  },
  { dot: "bg-sky-400/70",   glow: "group-hover:shadow-sky-500/[0.07]",   border: "group-hover:border-sky-400/20"   },
  { dot: "bg-violet-400/70",glow: "group-hover:shadow-violet-500/[0.07]",border: "group-hover:border-violet-400/20"},
  { dot: "bg-amber-400/70", glow: "group-hover:shadow-amber-500/[0.07]", border: "group-hover:border-amber-400/20" },
  { dot: "bg-emerald-400/70",glow:"group-hover:shadow-emerald-500/[0.07]",border:"group-hover:border-emerald-400/20"},
  { dot: "bg-cyan-400/70",  glow: "group-hover:shadow-cyan-500/[0.07]",  border: "group-hover:border-cyan-400/20"  }
];

interface CardProps {
  entry: JournalEntry;
  index: number;
  onEntryClick: (entry: JournalEntry) => void;
}

const ServiceCard = memo(function ServiceCard({ entry, index, onEntryClick }: CardProps) {
  const Icon = iconMap[entry.category] || Globe;
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: -200, y: -200, active: false });
  const accent = cardAccents[index];

  const handleMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setPos({ x: e.clientX - r.left, y: e.clientY - r.top, active: true });
  }, []);

  const handleLeave = useCallback(() => {
    setPos(p => ({ ...p, active: false }));
  }, []);

  const isWide = index === 0 || index === 3;

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={() => onEntryClick(entry)}
      onKeyDown={e => e.key === "Enter" && onEntryClick(entry)}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`
        group relative overflow-hidden rounded-2xl cursor-pointer
        border border-white/[0.06] bg-white/[0.02]
        transition-all duration-500 ease-out
        hover:-translate-y-0.5 hover:shadow-2xl ${accent.glow} ${accent.border}
        ${isWide ? "md:col-span-7" : "md:col-span-5"}
      `}
    >
      {/* ── Lightweight spotlight ── */}
      <div
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.04), transparent 50%)`
        }}
      />

      {/* ── Half-Cut Circular Image (detached top-right) ── */}
      <div className="absolute -top-6 -right-6 w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden opacity-25 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none z-0 ring-1 ring-white/[0.08]">
        <img
          src={entry.image}
          alt=""
          className="w-full h-full object-cover scale-110 transition-transform duration-700 ease-out group-hover:scale-100"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 p-7 md:p-9 flex flex-col justify-between min-h-[240px] md:min-h-[270px]">

        {/* Top row */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06] text-white/40 group-hover:text-white/80 group-hover:border-white/10 transition-all duration-500">
              <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-1.5 h-1.5 rounded-full ${accent.dot} opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
              <span className="text-[11px] text-white/30 uppercase tracking-[0.18em] font-medium group-hover:text-white/50 transition-colors duration-500">
                {entry.category}
              </span>
            </div>
          </div>

          <div className="w-8 h-8 rounded-full border border-white/[0.08] flex items-center justify-center text-white/30 scale-75 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500 ease-out group-hover:border-white/20 group-hover:text-white/80">
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-auto space-y-3.5">
          <h3 className="text-xl md:text-2xl font-medium text-white/85 group-hover:text-white transition-colors duration-500 leading-snug tracking-tight">
            {entry.title}
          </h3>

          <p className="text-[13px] text-white/25 group-hover:text-white/45 transition-colors duration-500 leading-relaxed translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
            {entry.readTime}
          </p>

          <div className="pt-3.5 border-t border-white/[0.04] group-hover:border-white/[0.08] transition-colors duration-500">
            <span className="font-mono text-[10px] text-white/15 group-hover:text-white/30 uppercase tracking-[0.2em] transition-colors duration-500">
              {entry.date}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
});

export default function Journal({ onEntryClick }: { onEntryClick: (entry: JournalEntry) => void }) {
  return (
    <section id="journal" className="bg-[#0a0a0b] py-16 md:py-24 relative overflow-hidden">
      {/* Subtle background texture */}
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
        backgroundSize: "32px 32px"
      }} />

      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 relative z-10">

        {/* ── Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-6 h-px bg-white/20" />
              <span className="text-[11px] text-white/30 uppercase tracking-[0.3em] font-semibold">
                Journal
              </span>
            </div>
            <h2 className="text-3xl md:text-[44px] font-light tracking-[-0.03em] text-white/90 mb-3 leading-[1.05]">
              What we <em className="not-italic font-medium">build</em>
            </h2>
            <p className="text-sm text-white/30 max-w-sm leading-relaxed">
              End-to-end execution from pixel-perfect interfaces to robust backend automations.
            </p>
          </div>

          <button className="group hidden md:inline-flex items-center gap-2.5 rounded-full text-[11px] uppercase tracking-[0.15em] font-semibold px-6 py-3 border border-white/10 text-white/60 hover:text-white hover:border-white/25 hover:bg-white/[0.03] transition-all duration-300 cursor-pointer hover:scale-[1.03] active:scale-[0.98]">
            Start a project
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
          </button>
        </div>

        {/* ── Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-4">
          {journalEntries.map((entry, i) => (
            <ServiceCard key={entry.id} entry={entry} index={i} onEntryClick={onEntryClick} />
          ))}
        </div>

        {/* ── Mobile CTA ── */}
        <div className="mt-10 flex justify-center md:hidden">
          <button className="group inline-flex items-center gap-2.5 rounded-full text-[11px] uppercase tracking-[0.15em] font-semibold px-6 py-3 border border-white/10 text-white/60 hover:text-white hover:border-white/25 transition-all duration-300 cursor-pointer">
            Start a project
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}