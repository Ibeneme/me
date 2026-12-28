import React from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Banner, Flower } from "../Stickers/Stickers";
import "./ContactUs.css";

// One loop every 320 units along a 15% slope, so sliding by one loop is seamless.
const coil = Array.from({ length: 300 }, (_, i) => {
  const angle = -4 * Math.PI + i * 0.2;
  const x = (angle * 320) / (2 * Math.PI) - 95 * Math.sin(angle);
  const y = 150 + 0.15 * x - 95 * Math.cos(angle);
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ");

const ContactUs: React.FC = () => {
  return (
    <section className="relative overflow-x-clip pt-[calc(11vw+4rem)] pb-20 md:pb-32 px-5 md:px-10">
      <div
        aria-hidden="true"
        className="slant-edge pointer-events-none absolute inset-0 overflow-hidden bg-[#FFD000]"
      >
        <Flower className="absolute -right-40 -top-40 w-[34rem] text-[#FFB800]" />
      </div>
      <svg
        viewBox="0 0 1600 520"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[-25vw] w-[200%] max-w-none md:top-[-12.5vw] md:w-full"
      >
        <polyline
          points={coil}
          className="coil"
          stroke="#FF4FA3"
          strokeWidth="44"
          strokeLinejoin="round"
        />
      </svg>
      <div className="relative max-w-6xl mx-auto">
        {/* Status */}
        <div className="flex items-center gap-2.5 mb-8 md:mb-12">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black/50" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-black" />
          </span>
          <span className="text-black/60 text-sm font-medium tracking-wide">
            Open to new projects
          </span>
        </div>

        {/* Heading + Description */}
        <div className="grid md:grid-cols-[1.35fr_1fr] gap-8 md:gap-16 items-end mb-14 md:mb-20">
          <h2 className="text-[clamp(2.4rem,6.5vw,5rem)] font-black text-black tracking-tighter leading-[0.95]">
            Let’s build the future of your product.
          </h2>

          <p className="text-black/65 text-lg md:text-xl font-light leading-relaxed max-w-md md:pb-1.5">
            Currently taking on new collaborations and engineering projects —
            let’s talk through your architecture, design goals, and execution
            strategy.
          </p>
        </div>

        {/* Contact methods */}
        <div className="space-y-5">
          <a
            href="mailto:ikennaibenemee@gmail.com"
            className="block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-black"
          >
            <Banner color="pink" deg={-1.5}>
              <span className="flex items-center gap-3 text-4xl font-bold tracking-tight md:order-2 md:text-6xl">
                Email
                <ArrowUpRight aria-hidden="true" className="size-[0.7em]" />
              </span>
              <span className="break-all text-lg">
                ikennaibenemee@gmail.com
              </span>
            </Banner>
          </a>
          <a
            href="https://wa.me/2348120710198"
            target="_blank"
            rel="noopener noreferrer"
            className="block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-black"
          >
            <Banner color="purple" deg={1.5}>
              <span className="flex items-center gap-3 text-4xl font-bold tracking-tight md:order-2 md:text-6xl">
                WhatsApp
                <MessageCircle aria-hidden="true" className="size-[0.7em]" />
              </span>
              <span className="text-lg">+234 812 071 0198</span>
            </Banner>
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
