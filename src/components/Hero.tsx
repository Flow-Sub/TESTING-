import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import Hls from "hls.js";

interface HeroProps {
  onSeeWork: () => void;
  onReachOut: () => void;
}

const roles = ["AI Automation Engineer", "LLMs & APIs Specialist", "Workflow & Task Automation Architect", "Business Process Automation Consultant"];
const videoUrl = "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export default function Hero({ onSeeWork, onReachOut }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  // Cycle through professional roles
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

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
        video.play().catch((err) => console.log("HLS play error:", err));
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Fallback for native HLS players like Safari
      video.src = videoUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((err) => console.log("Native HLS play error:", err));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  // GSAP entrance animations for title and subtitle details
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".name-reveal",
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1.2 },
        0.1
      );

      tl.fromTo(
        ".blur-in",
        { opacity: 0, filter: "blur(10px)", y: 20 },
        { opacity: 1, filter: "blur(0px)", y: 0, duration: 1.0, stagger: 0.1 },
        0.3
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    // Added "isolate" here to fix the z-index stacking context issue!
    <div
      ref={containerRef}
      id="home"
      className="isolate relative w-full h-screen overflow-hidden flex flex-col justify-center items-center px-6 md:px-12 bg-bg"
    >
      {/* Background HLS Video */}
      <div className="absolute inset-0 overflow-hidden -z-20">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          // Increased brightness slightly so it fights through the overlays
          className="absolute top-1/2 left-1/2 min-w-full min-h-full object-cover -translate-x-1/2 -translate-y-1/2 brightness-[0.9]"
        />
      </div>

      {/* Dark Overlay Filter - Reduced opacity so video is visible */}
      <div className="absolute inset-0 bg-black/0 -z-10" />

      {/* Ambient Radial Gradient (Crafted spotlight look) - Reduced opacity */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(4,4,4,0.6)_85%)] -z-10" />

      {/* Bottom Cinematic Fade Out */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent -z-10" />

      {/* Hero Central Content */}
      <div className="w-full max-w-4xl text-center z-10 flex flex-col items-center">
        {/* Eyebrow */}
        <p className="blur-in text-xs text-muted uppercase tracking-[0.35em] mb-6 font-body font-semibold">
          COLLECTION '26
        </p>

        {/* Name Reveal Display */}
        <h1 className="name-reveal text-6xl md:text-8xl lg:text-9xl font-display italic leading-[0.9] tracking-tight text-text-primary mb-6">
          Swift Automates
        </h1>

        {/* Role Subtitle with CSS Fade-In animation */}
        <div className="blur-in text-lg md:text-2xl font-light text-muted/90 tracking-wide mb-6 h-10 select-none">
          <span>A </span>
          <span
            key={roleIndex}
            className="font-display italic text-text-primary font-medium inline-block animate-role-fade-in"
          >
            {roles[roleIndex]}
          </span>
          <span> lives in innovation.</span>
        </div>

        {/* Description Paragraph */}
        <p className="blur-in text-sm md:text-base text-muted max-w-md mb-12 leading-relaxed">
          Building scalable web applications, AI-powered systems, SaaS platforms, and automation solutions that help businesses grow faster.
        </p>

        {/* CTA Buttons */}
        <div className="blur-in inline-flex flex-wrap justify-center gap-4">
          {/* See Works */}
          <button
            onClick={onSeeWork}
            className="group relative rounded-full text-sm font-medium px-8 py-4 bg-text-primary text-bg overflow-hidden cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300"
          >
            {/* Hover Gradient Outline */}
            <span className="absolute inset-0 rounded-full p-[1.5px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="flex items-center justify-center w-full h-full rounded-full bg-bg text-text-primary font-medium">
                See Works
              </span>
            </span>
            <span className="relative z-10 group-hover:opacity-0 transition-opacity duration-300">
              See Works
            </span>
          </button>

          {/* Reach Out */}
          <button
            onClick={onReachOut}
            className="group relative rounded-full text-sm font-medium px-8 py-4 border-2 border-stroke bg-bg/40 backdrop-blur-sm text-text-primary cursor-pointer hover:scale-105 active:scale-95 transition-all duration-300"
          >
            {/* Hover Gradient Overlay */}
            <span className="absolute -inset-[2px] rounded-full p-[1.5px] accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            <span className="relative z-10 group-hover:text-text-primary">
              Reach out...
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 select-none">
        <span className="text-[10px] text-muted/60 uppercase tracking-[0.25em] font-mono">
          SCROLL
        </span>
        <div className="w-[1.5px] h-10 bg-stroke/50 overflow-hidden relative rounded-full">
          <div className="absolute top-0 left-0 right-0 h-1/2 accent-gradient rounded-full animate-scroll-down" />
        </div>
      </div>
    </div>
  );
}