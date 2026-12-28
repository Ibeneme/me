import React from "react";
import { motion, Variants } from "framer-motion";
import type { IconType } from "react-icons";
import {
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRust,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import me from "../../assets/images/portrait.webp";
import { Flower, Sticker } from "../Stickers/Stickers";
import { Color, colors, tilt } from "../Stickers/stickerStyles";

/* ─────────────────────────────────────────────
   Content & config (single source of truth)
───────────────────────────────────────────── */

const content = {
  intro:
    "I've shipped fintech apps that move real money, logistics platforms tracking deliveries in real time, and the AI features layered on top of them. My focus stays the same across all of it: buttery 60fps mobile interfaces, pixel-perfect web frontends, and resilient architectures that never let the user down.",
  approach: {
    title: "How I build",
    body: "I prioritize gesture fluidity, instant touch feedback, and clean component architecture so apps and web interfaces never stutter. Whether it's complex mobile navigation stacks or reactive state management, everything is engineered for speed and responsiveness.",
  },
  stackTitle: "What I build with",
  softSkillsTitle: "Core Strengths",
  softSkills: [
    "Cross-Platform Mobile & Web UI Engineering",
    "UX-First Mobile Intuition",
    "Offline-First Architecture",
    "State Management & Data Flow",
    "Technical Communication & Mentorship",
    "Pragmatic Problem Solving",
    "Rapid Prototyping & Iteration",
    "Cross-Functional Collaboration",
  ] as const,
  timeline: [
    {
      role: "Lead Mobile & Frontend Architect",
      period: "2024 — now",
      copy: "Architecting high-performance mobile apps and web frontends for finance, logistics, and AI products — optimizing bridge communication, custom gesture handling, and responsive layouts. Owning the product lifecycle from design system down to production release.",
    },
    {
      role: "Full-Stack & Mobile Engineer",
      period: "2021 — 2024",
      copy: "Built scalable mobile products and responsive web interfaces for growing teams, mastering React Native animation worklets, state machines, and component optimization. This is where I honed my focus on frontend polish and user experience.",
    },
    {
      role: "Systems & Software Engineer",
      period: "2019",
      copy: "Started out focused on performance and backend fundamentals — the foundation everything since has built on.",
    },
  ],
} as const;

/* ─────────────────────────────────────────────
   Animation
───────────────────────────────────────────── */

const rise: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const viewport = { once: true, margin: "-60px" } as const;

const stack: { name: string; icon: IconType; color: Color; span: string }[] = [
  {
    name: "React Native",
    icon: SiReact,
    color: "purple",
    span: "col-span-2 md:col-span-4",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    color: "white",
    span: "md:col-span-2",
  },
  { name: "Rust", icon: SiRust, color: "pink", span: "md:col-span-2" },
  {
    name: "React / Next.js",
    icon: SiNextdotjs,
    color: "yellow",
    span: "col-span-2 md:col-span-4",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "green",
    span: "md:col-span-3",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "blue",
    span: "md:col-span-3",
  },
];

const timelineStyles: { color: Color; deg: number }[] = [
  { color: "purple", deg: 1.5 },
  { color: "pink", deg: -1.5 },
  { color: "yellow", deg: 1.5 },
];

const About: React.FC = () => {
  return (
    <section className="overflow-hidden bg-[#0A0314] px-6 pb-24 pt-12 selection:bg-[#FFD000] selection:text-black sm:px-8 md:pb-32">
      <div className="mx-auto max-w-6xl space-y-24 md:space-y-32">
        {/* Intro */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid items-center gap-14 md:grid-cols-[300px_1fr] md:gap-20"
        >
          <div className="relative mx-auto w-60 md:w-full">
            <div
              style={tilt(6)}
              className="tilt absolute inset-0 rounded-3xl bg-[#5A14FF]"
            />
            <img
              src={me}
              alt="Ikenna Ibeneme"
              style={tilt(-3)}
              className="tilt relative aspect-[4/5] w-full rounded-3xl object-cover grayscale"
            />
            <Flower className="absolute -right-8 -top-8 w-20 text-[#FFD000]" />
            <Sticker
              color="green"
              shape="pill"
              deg={-6}
              className="absolute -bottom-5 -left-4 px-5 py-2.5 font-semibold"
            >
              5+ years
            </Sticker>
          </div>

          <div>
            <h1 className="mb-6 text-4xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl">
              I build smooth mobile apps and reactive web{" "}
              <span className="text-[#FFD000]">frontends</span>.
            </h1>
            <p className="mb-4 max-w-2xl text-lg leading-relaxed text-zinc-200">
              I'm a full-stack developer with a mobile & frontend major and 5+
              years crafting high-performance products people actually enjoy
              using, focusing on fluid navigation, responsive touch
              interactions, and pixel-perfect design.
            </p>
            <p className="max-w-2xl leading-relaxed text-zinc-400">
              {content.intro}
            </p>
          </div>
        </motion.div>

        {/* Approach */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <div
            style={tilt(-1.5)}
            className={`tilt relative overflow-hidden p-8 md:p-14 ${colors.yellow}`}
          >
            <Flower className="pointer-events-none absolute -right-20 -top-16 w-96 text-[#FFA91A]" />
            <div className="relative grid gap-6 md:grid-cols-[1fr_1.5fr] md:gap-12">
              <h2 className="text-4xl font-bold leading-none tracking-tight text-black md:text-6xl">
                {content.approach.title}
              </h2>
              <p className="text-lg leading-relaxed text-black">
                {content.approach.body}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Stack */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="mb-10 text-4xl font-bold tracking-tight text-white md:text-6xl">
            {content.stackTitle}
          </h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
            {stack.map(({ name, icon: Icon, color, span }) => (
              <li
                key={name}
                className={`relative flex h-44 items-end overflow-hidden rounded-3xl p-5 md:h-60 md:p-8 ${colors[color]} ${span}`}
              >
                <Icon
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 size-32 rotate-12 opacity-90 md:-right-8 md:-top-8 md:size-52"
                />
                <span className="relative text-xl font-bold leading-none tracking-tight md:text-4xl">
                  {name}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Strengths */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-white md:text-4xl">
            {content.softSkillsTitle}
          </h2>
          <ul className="grid gap-x-12 gap-y-4 md:grid-cols-2">
            {content.softSkills.map((skill, i) => (
              <li
                key={skill}
                className="flex items-center gap-3 text-lg text-zinc-200"
              >
                <Flower
                  className={`w-5 shrink-0 ${
                    ["text-[#FFD000]", "text-[#FF4FA3]", "text-[#00C853]"][
                      i % 3
                    ]
                  }`}
                />
                {skill}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Career */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
        >
          <h2 className="mb-12 text-3xl font-bold tracking-tight text-white md:text-4xl">
            My career so far
          </h2>
          <ol className="mx-auto max-w-4xl space-y-6">
            {content.timeline.map((item, i) => {
              const { color, deg } = timelineStyles[i % timelineStyles.length];
              return (
                <li key={item.role} className="relative">
                  <div
                    style={tilt(-deg)}
                    className="tilt absolute inset-0 rounded-3xl bg-white/15"
                  />
                  <div
                    style={tilt(deg)}
                    className={`tilt relative rounded-3xl p-7 md:p-10 ${colors[color]}`}
                  >
                    <div className="mb-3 flex flex-col-reverse gap-2 md:flex-row md:items-baseline md:justify-between">
                      <h3 className="text-2xl font-bold tracking-tight text-current md:text-3xl">
                        {item.role}
                      </h3>
                      <span className="shrink-0 font-semibold">
                        {item.period}
                      </span>
                    </div>
                    <p className="max-w-2xl leading-relaxed text-current">
                      {item.copy}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
