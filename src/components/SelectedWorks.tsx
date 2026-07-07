import { useEffect, useRef, useCallback, type RefObject } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Project } from "../types";

const projects: Project[] = [
  {
    id: "proj-1",
    title: "Automotive Motion",
    category: "CGI & Motion Design",
    image: "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/10] md:aspect-[1.4/1]"
  },
  {
    id: "proj-2",
    title: "Urban Architecture",
    category: "Digital Spaces",
    image: "https://www.taskade.com/static_images/blog/embed-agents.gif",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[1/1] md:aspect-[1/1]"
  },
  {
    id: "proj-3",
    title: "Human Perspective",
    category: "Interactive Art",
    image: "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
    spanClass: "md:col-span-5",
    aspectClass: "aspect-[1/1] md:aspect-[1/1]"
  },
  {
    id: "proj-4",
    title: "Brand Identity",
    category: "Creative Direction",
    image: "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
    spanClass: "md:col-span-7",
    aspectClass: "aspect-[16/10] md:aspect-[1.4/1]"
  }
];

interface SelectedWorksProps {
  onProjectClick: (project: Project) => void;
}

// Custom Hook: Slow, minimal drifting star field
function useStarField(canvasRef: RefObject<HTMLCanvasElement | null>) {
  const starsRef = useRef<{ x: number; y: number; size: number; speed: number; opacity: number }[]>([]);
  const velocityRef = useRef(0);
  const lastScrollYRef = useRef(0);

  const initStars = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Fewer stars for a cleaner look
    starsRef.current = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      size: Math.random() * 1.2 + 0.4, // Smaller, cleaner dots
      speed: Math.random() * 0.2 + 0.05, // Individual slow drift speed
      opacity: Math.random() * 0.4 + 0.1, // Subtle base opacity
    }));
  }, [canvasRef]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initStars();
    };
    resize();
    window.addEventListener("resize", resize);

    const handleScroll = () => {
      const currentY = window.scrollY;
      velocityRef.current = currentY - lastScrollYRef.current;
      lastScrollYRef.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    let animationId: number;
    let time = 0;

    const animate = () => {
      if (!ctx || !canvas) return;
      time += 0.01;
      
      // Heavy friction to keep it slow and smooth
      velocityRef.current *= 0.92; 
      const scrollInfluence = velocityRef.current * 0.15; // Very subtle scroll reaction

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      starsRef.current.forEach((star) => {
        // 1. Base slow drift upward
        // 2. Add gentle sine wave for organic floating feel
        // 3. Add scroll velocity influence
        star.y -= star.speed + scrollInfluence;
        star.x += Math.sin(time + star.y * 0.01) * 0.1; // Micro horizontal sway

        // Wrap around screen seamlessly
        if (star.y < -5) {
          star.y = canvas.height + 5;
          star.x = Math.random() * canvas.width;
        } else if (star.y > canvas.height + 5) {
          star.y = -5;
          star.x = Math.random() * canvas.width;
        }

        // Calculate clean dynamic opacity (brightens slightly when scrolling)
        const speedFactor = Math.min(Math.abs(scrollInfluence) / 5, 1);
        const dynamicOpacity = star.opacity + speedFactor * 0.3;

        // Clean, simple circle rendering
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${dynamicOpacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [canvasRef, initStars]);
}

export default function SelectedWorks({ onProjectClick }: SelectedWorksProps) {
  const starCanvasRef = useRef<HTMLCanvasElement>(null);
  useStarField(starCanvasRef);

  return (
    <section id="work" className="bg-bg py-16 md:py-24 relative overflow-hidden isolate">
      
      {/* Slow Star Field Layer */}
      <canvas
        ref={starCanvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        style={{ mixBlendMode: "screen" }}
      />

      {/* Background soft ambient spot */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
        >
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-px bg-stroke" />
              <span className="text-xs text-muted uppercase tracking-[0.3em] font-body font-semibold">
                Selected Work
              </span>
            </div>

            {/* Title */}
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-text-primary mb-4 leading-none">
              Featured <span className="font-display italic font-medium">projects</span>
            </h2>

            {/* Subtext */}
            <p className="text-sm md:text-base text-muted max-w-md">
              A selection of projects I've worked on, from concept to launch.
            </p>
          </div>

          {/* Desktop "View all work" Action */}
          <button className="group relative hidden md:inline-flex items-center gap-2 rounded-full text-xs uppercase tracking-[0.15em] font-semibold px-6 py-3 border border-stroke text-text-primary overflow-hidden cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300">
            {/* Gradient Outline */}
            <span className="absolute inset-0 rounded-full p-[1px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="flex items-center gap-2 justify-center w-full h-full rounded-full bg-bg text-text-primary">
                View all work <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </span>
            <span className="relative z-10 flex items-center gap-2">
              View all work <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              onClick={() => onProjectClick(project)}
              className={`group relative overflow-hidden bg-surface border border-stroke rounded-3xl cursor-pointer shadow-inner shadow-black/40 ${project.spanClass} ${project.aspectClass}`}
            >
              {/* Media Container */}
              <div className="absolute inset-0 w-full h-full overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 brightness-[0.85] group-hover:brightness-[0.7]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />

                {/* Halftone Overlay Texture */}
                <div className="absolute inset-0 halftone-overlay opacity-[0.12] mix-blend-multiply pointer-events-none" />

                {/* Subtle dark bottom vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
              </div>

              {/* Bottom Project Details (Standard view) */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between transition-opacity duration-300 group-hover:opacity-0 z-10">
                <div>
                  <p className="text-[10px] text-muted uppercase tracking-[0.2em] mb-1 font-semibold">
                    {project.category}
                  </p>
                  <h3 className="text-xl md:text-2xl font-light text-text-primary font-display italic">
                    {project.title}
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full border border-stroke/80 bg-surface/50 backdrop-blur-sm flex items-center justify-center text-text-primary shadow-lg">
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>

              {/* Immersive Blur Overlay on Hover */}
              <div className="absolute inset-0 bg-bg/50 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-center items-center p-8 backdrop-blur-md z-20">
                {/* Categorization eyebrow */}
                <span className="text-[10px] text-muted uppercase tracking-[0.3em] mb-3 scale-90 group-hover:scale-100 transition-transform duration-500 font-semibold">
                  {project.category}
                </span>

                {/* High Contrast Hover Pill */}
                <div className="p-[1.5px] rounded-full accent-gradient-border shadow-2xl scale-95 group-hover:scale-100 transition-all duration-500">
                  <div className="bg-white text-black px-6 py-2.5 rounded-full font-medium flex items-center gap-2 hover:scale-[1.02] transition-transform">
                    <span className="text-sm font-sans tracking-tight">
                      View — <span className="font-display italic font-semibold">{project.title}</span>
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile View All Work Button */}
        <div className="mt-8 flex justify-center md:hidden">
          <button className="group relative inline-flex items-center gap-2 rounded-full text-xs uppercase tracking-[0.15em] font-semibold px-6 py-3 border border-stroke text-text-primary cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300">
            <span className="absolute -inset-[1px] rounded-full p-[1.5px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            View all work <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}