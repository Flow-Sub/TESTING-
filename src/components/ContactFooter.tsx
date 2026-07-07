import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Hls from "hls.js";
import { ArrowUpRight, Github, Linkedin, MessageSquare, Twitter } from "lucide-react";

const videoUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export default function ContactFooter() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);

  // Initialize HLS video stream
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls: Hls | null = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(videoUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => console.log("Footer HLS play error:", err));
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = videoUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((err) => console.log("Footer native HLS play error:", err));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  // GSAP Infinite Horizontal Marquee
  useEffect(() => {
    const marquee = marqueeRef.current;
    if (!marquee) return;

    const ctx = gsap.context(() => {
      gsap.to(marquee, {
        xPercent: -50,
        ease: "none",
        duration: 40,
        repeat: -1,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    // Added "isolate" here to fix the z-index stacking context issue!
    <footer
      id="contact"
      className="isolate relative bg-bg pt-20 md:pt-28 pb-10 md:pb-16 overflow-hidden border-t border-stroke/20 flex flex-col justify-between min-h-[85vh]"
    >
      {/* Background HLS Video (mirrored vertically) */}
      <div className="absolute inset-0 overflow-hidden -z-20">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          // Increased brightness from 0.25 to 0.4 so it fights through the overlay
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 scale-y-[-1] brightness-[0.9]"
        />
      </div>

      {/* Heavy Cinematic Dark Overlay - Reduced opacity from 60% to 30% */}
      <div className="absolute inset-0 bg-black/0 -z-10" />
      <div className="absolute inset-0 bg-gradient-to-b from-bg via-transparent to-bg -z-10" />

      {/* 1. GSAP Marquee (Positioned high in footer) */}
      <div className="w-full overflow-hidden relative select-none py-4 border-y border-white/[0.03] bg-black/10 backdrop-blur-[1px] z-10">
        <div
          ref={marqueeRef}
          className="inline-block whitespace-nowrap text-5xl md:text-8xl lg:text-[10rem] font-display italic text-text-primary/10 tracking-widest uppercase font-medium leading-none"
        >
          {Array(15).fill("BUILDING THE FUTURE • ").join("")}
        </div>
      </div>

      {/* 2. Main Call To Action Centered */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16 text-center my-16 md:my-24 flex flex-col items-center z-10">
        <span className="text-xs text-muted uppercase tracking-[0.3em] font-body mb-6 block font-semibold">
          Get In Touch
        </span>
        
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-light text-text-primary mb-8 leading-tight max-w-2xl">
          Ready to launch your next AI or SaaS <span className="italic font-medium">timeproject?</span> Let's talk.
        </h2>

        {/* Oversized Interactive Email Button */}
        <a
          href="mailto:qayyumabdul84@yahoo.com"
          id="cta-email-btn"
          className="group relative inline-flex items-center gap-3 bg-surface/40 backdrop-blur-md border border-stroke px-8 md:px-12 py-5 md:py-6 rounded-full text-base md:text-lg font-medium text-text-primary cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300"
        >
          {/* Gradient outer ring on hover */}
          <span className="absolute -inset-[1.5px] rounded-full p-[1.5px] accent-gradient-border opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 shadow-lg shadow-blue-500/10" />
          
          <span className="font-mono">qayyumabdul84@yahoo.com</span>
          <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-text-primary transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 duration-300" />
        </a>
      </div>

      {/* 3. Footer Bar */}
      <div className="max-w-[1200px] w-full mx-auto px-6 md:px-10 lg:px-16 border-t border-stroke/40 pt-8 mt-auto flex flex-col md:flex-row items-center justify-between gap-6 z-10">
        {/* Left: Social Handles */}
        <div className="flex items-center gap-6 select-none">
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-text-primary hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
          >
            <Twitter className="w-3.5 h-3.5" />
            <span className="font-mono">Twitter</span>
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-text-primary hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
          >
            <Linkedin className="w-3.5 h-3.5" />
            <span className="font-mono">LinkedIn</span>
          </a>
          <a
            href="https://dribbble.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-text-primary hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span className="font-mono">Dribbble</span>
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted hover:text-text-primary hover:scale-105 transition-all duration-300 flex items-center gap-1.5"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="font-mono">GitHub</span>
          </a>
        </div>

        {/* Center: Pulsing availability label */}
        <div className="flex items-center gap-2 bg-stroke/20 backdrop-blur-sm px-4 py-2 rounded-full border border-stroke/30 select-none">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] uppercase tracking-[0.15em] text-text-primary font-bold">
            Available for projects
          </span>
        </div>

        {/* Right: Copyright info */}
        <div className="text-[10px] text-muted/60 font-mono select-none">
          &copy; 2026 Swift Automates. All rights reserved.
        </div>
      </div>
    </footer>
  );
}