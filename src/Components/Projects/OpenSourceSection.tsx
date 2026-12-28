import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Banner, Flower, Sticker } from "../Stickers/Stickers";
import { Color, Shape, colors, tilt } from "../Stickers/stickerStyles";
import portrait from "../../assets/images/portrait.webp";

const github = "https://github.com/Ibeneme";

const featured = [
  {
    name: "archilles",
    tag: "Rust + JS",
    description:
      "Small real-time library: Rust sockets, rooms and WebRTC signaling with a JavaScript API.",
  },
  {
    name: "react-native-headwind",
    tag: "React Native",
    description: "Tailwind v4 classes for React Native and Expo Go.",
  },
  {
    name: "ferro",
    tag: "Rust + React",
    description:
      "A web framework with a Rust server and ordinary React and TypeScript. Early release.",
  },
  {
    name: "onecall",
    tag: "WebRTC",
    description:
      "Voice calls and chat for React, React Native and Expo Go, with a Node.js server.",
  },
];

const tools = [
  {
    name: "paystack-verify",
    tag: "JavaScript",
    description:
      "Checks that a webhook really came from Paystack, and keeps repeats from being handled twice.",
  },
  {
    name: "naija-phone",
    tag: "JavaScript",
    description:
      "Cleans up Nigerian phone numbers and tells you the network they started on.",
  },
  {
    name: "nuban-check",
    tag: "JavaScript",
    description:
      "Checks Nigerian bank account numbers offline, and suggests which banks one could belong to.",
  },
  {
    name: "kobo-js",
    tag: "JavaScript",
    description:
      "Exact naira and kobo amounts: parse, format, split and write in words.",
  },
];

const bannerStyles: { color: Color; deg: number }[] = [
  { color: "pink", deg: -2.5 },
  { color: "yellow", deg: 2 },
  { color: "green", deg: -1.5 },
  { color: "purple", deg: 2.5 },
];

const stickerStyles: { color: Color; shape: Shape; deg: number }[] = [
  { color: "blue", shape: "pill", deg: -2 },
  { color: "white", shape: "scallop", deg: 1.5 },
  { color: "pink", shape: "rect", deg: -1 },
  { color: "lime", shape: "ribbon", deg: 1.5 },
  { color: "red", shape: "ticket", deg: -1.5 },
  { color: "purple", shape: "round", deg: 2 },
];

const focusRing =
  "block focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#FFD000]";

const phrase = "MIT LICENSED \u2726 FREE TO USE \u2726\u00a0";
const phraseWidth = 600;

const RibbonWave = () => {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 1600 300"
      aria-hidden="true"
      className="relative left-1/2 mb-14 w-[max(100vw,1100px)] max-w-none -translate-x-1/2 text-[#00C853] md:mb-20"
    >
      <path
        id="ribbon-wave"
        d="M-60 170 C 160 10, 400 10, 640 150 S 1080 300, 1300 150 S 1540 60, 1680 130"
        fill="none"
        stroke="currentColor"
        strokeWidth="76"
      />
      <text fill="#000" fontSize="36" fontWeight="700" dy="13">
        <textPath
          href="#ribbon-wave"
          startOffset="0"
          textLength={phraseWidth * 5}
        >
          {!reduceMotion && (
            <animate
              attributeName="startOffset"
              from={-phraseWidth}
              to="0"
              dur="9s"
              repeatCount="indefinite"
            />
          )}
          {phrase.repeat(5)}
        </textPath>
      </text>
    </svg>
  );
};

const OpenSourceSection: React.FC<{ showAll?: boolean }> = ({ showAll }) => {
  const Heading = showAll ? "h1" : "h2";

  return (
    <section
      id="open-source"
      className="overflow-hidden bg-[#0A0314] px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Heading className="mb-10 text-[clamp(3.25rem,14vw,11.5rem)] font-bold leading-[0.9] tracking-tighter text-white">
          Open source
        </Heading>
        <div className="mb-10 flex flex-col gap-8 md:mb-14 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl text-lg leading-relaxed text-zinc-300 md:text-xl">
            Libraries and command line tools I build in Rust and JavaScript. All
            MIT licensed. Click any project to open its code on GitHub.
          </p>
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${focusRing} w-fit shrink-0`}
          >
            <span className="flex items-center">
              <img
                src={portrait}
                alt=""
                style={tilt(-5)}
                className="tilt relative z-10 size-24 rounded-2xl border-4 border-white object-cover object-top grayscale md:size-32"
              />
              <span className="-ml-3 flex flex-col items-start">
                <span
                  style={tilt(-3)}
                  className={`tilt relative z-10 ml-5 px-4 py-1.5 text-base font-bold md:text-lg ${colors.lime}`}
                >
                  Created by
                </span>{" "}
                <span
                  style={tilt(2)}
                  className={`tilt -mt-1 py-3 pl-7 pr-5 text-2xl font-bold tracking-tight md:text-4xl ${colors.pink}`}
                >
                  Ibeneme Ikenna
                </span>
              </span>
            </span>
          </a>
        </div>
        <RibbonWave />

        <ul className="mb-16 space-y-5 md:mb-24 md:space-y-4">
          {featured.map((project, i) => (
            <motion.li
              key={project.name}
              initial={{ opacity: 0, x: i % 2 ? 160 : -160 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ type: "spring", stiffness: 90, damping: 16 }}
            >
              <a
                href={`${github}/${project.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className={focusRing}
              >
                <Banner {...bannerStyles[i % bannerStyles.length]}>
                  <h3 className="flex items-center gap-3 text-[clamp(1.45rem,5vw,3.75rem)] font-bold leading-none tracking-tight text-current md:order-2">
                    {project.name}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-[0.7em] shrink-0"
                    />
                  </h3>
                  <div className="md:max-w-[300px]">
                    <p className="mb-3 leading-snug text-current">
                      {project.description}
                    </p>
                    <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm font-semibold text-current">
                      <span>{project.tag}</span>
                      <span className="underline underline-offset-4">
                        Open on GitHub
                      </span>
                    </p>
                  </div>
                </Banner>
              </a>
            </motion.li>
          ))}
        </ul>

        {!showAll && (
          <Link
            to="/open-source"
            className={`${focusRing} mx-auto w-fit text-lg font-medium text-white underline-offset-4 hover:underline`}
          >
            View more
          </Link>
        )}

        {showAll && (
          <ul className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((project, i) => (
              <motion.li
                key={project.name}
                initial={{ opacity: 0, scale: 0.6, rotate: i % 2 ? 12 : -12 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 14,
                  delay: (i % 3) * 0.08,
                }}
              >
                <a
                  href={`${github}/${project.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${focusRing} h-full`}
                >
                  <Sticker
                    {...stickerStyles[i % stickerStyles.length]}
                    className="h-full w-full px-10 py-9"
                  >
                    <h3 className="mb-2 text-2xl font-bold tracking-tight text-current">
                      {project.name}
                    </h3>
                    <p className="mb-3 text-[15px] leading-snug text-current">
                      {project.description}
                    </p>
                    <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm font-semibold text-current">
                      <span>{project.tag}</span>
                      <span className="underline underline-offset-4">
                        Open on GitHub
                      </span>
                    </p>
                  </Sticker>
                </a>
              </motion.li>
            ))}
            <li>
              <a
                href={`${github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className={`${focusRing} relative mx-auto grid size-52 place-items-center`}
              >
                <Flower className="absolute inset-0 text-[#FFD000]" />
                <span className="relative text-center text-lg font-bold leading-tight text-black">
                  See all on
                  <br />
                  GitHub
                </span>
              </a>
            </li>
          </ul>
        )}
      </div>
    </section>
  );
};

export default OpenSourceSection;
