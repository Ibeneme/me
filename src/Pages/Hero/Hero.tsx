import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import meVideo from "../../assets/videos/me.mp4";
import mePoster from "../../assets/videos/me-poster.webp";
import { tilt } from "../../Components/Stickers/stickerStyles";
import "./Hero.css";

const Badge = () => (
  <svg
    viewBox="0 0 200 200"
    role="img"
    aria-label="Available for new work"
    className="w-full"
  >
    <circle cx="100" cy="100" r="100" fill="#FFB8E0" />
    <circle cx="100" cy="100" r="50" fill="#FFF8EC" />
    <g className="hero-badge-text">
      <path id="hero-badge" fill="none" d="M100 34 a66 66 0 1 1 -0.1 0" />
      <text fill="#0A0314" fontSize="23" fontWeight="700">
        <textPath href="#hero-badge" textLength="405">
          AVAILABLE FOR NEW WORK ✦
        </textPath>
      </text>
    </g>
    <path
      fill="#D6006E"
      d="M100 66 L109 88 L133 89 L114 104 L121 127 L100 114 L79 127 L86 104 L67 89 L91 88 Z"
    />
  </svg>
);

const button =
  "inline-flex w-44 items-center justify-center gap-2 rounded-full border py-4 text-base font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFD000]";

const Hero: React.FC = () => {
  return (
    <section
      className="relative min-h-[100dvh] pt-[48px] overflow-hidden bg-[#0A0314] text-[#ECEFF3]"
      style={
        {
          "--font-display": "'Space Grotesk', sans-serif",
          "--font-mono": "'JetBrains Mono', monospace",
        } as React.CSSProperties & Record<string, string>
      }
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#ECEFF3 1px, transparent 1px), linear-gradient(90deg, #ECEFF3 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-24 lg:px-10">
        <h1 className="mb-10 text-[19vw] font-bold leading-[0.95] tracking-tighter text-white sm:whitespace-nowrap sm:text-[min(12.2vw,9.2rem)] lg:mb-14">
          <span className="block overflow-hidden pb-[0.12em]">
            <span className="block animate-reveal-up [animation-delay:120ms]">
              Ibeneme <span className="block sm:inline">Ikenna</span>
            </span>
          </span>
        </h1>

        <div className="grid items-center gap-12 lg:grid-cols-[1fr_360px_1fr] lg:gap-14">
          <div>
            <p className="mb-5 text-2xl font-semibold leading-tight tracking-tight text-white">
              Mobile &amp; Frontend Engineer, Rust Developer
            </p>
            <p className="max-w-[44ch] text-base leading-relaxed text-zinc-300 sm:text-lg">
              I build high-performance mobile apps and reactive web frontends
              that feel effortless, with smooth 60fps animations and resilient
              architecture.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 lg:order-3 lg:flex-col lg:items-end">
            <a
              href="mailto:ikennaibenemee@gmail.com"
              className={`${button} border-[#FFD000] bg-[#FFD000] text-[#0A0314] hover:border-white hover:bg-white`}
            >
              Email me <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              href="https://wa.me/2348120710198"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp (opens in a new tab)"
              className={`${button} border-white/30 text-white hover:border-white`}
            >
              <MessageCircle size={18} aria-hidden="true" /> WhatsApp
            </a>
          </div>

          {/* Portrait video in a postage-stamp frame */}
          <div className="relative mx-auto w-full max-w-[340px] lg:order-2 lg:max-w-none">
            <div style={tilt(4)} className="tilt hero-stamp bg-[#FFF8EC] p-7">
              <video
                src={meVideo}
                poster={mePoster}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-label="Ibeneme Ikenna"
                className="aspect-[4.5/5] w-full object-cover object-top grayscale"
              />
            </div>
            <div className="absolute -bottom-10 -right-4 w-32 md:w-36">
              <Badge />
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="relative z-10 -rotate-1 -translate-y-4 border-y-2 border-black bg-[#D4FF3F] py-6"
      >
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-xl font-black uppercase tracking-tight text-[#0B0014]">
          {Array.from({ length: 3 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>open to work</span>
              <span>✦</span>
              <span>react native</span>
              <span>✦</span>
              <span>frontend major</span>
              <span>✦</span>
              <span>rust developer</span>
              <span>✦</span>
              <span>buttery 60fps</span>
              <span>✦</span>
              <span>port harcourt → anywhere</span>
              <span>✦</span>
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes reveal-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-reveal-up {
          animation: reveal-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-reveal-up { animation: none; }
        }

        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 18s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee { animation: none; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
