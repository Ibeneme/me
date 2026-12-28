import React from "react";
import { motion } from "framer-motion";
import ng from "../../assets/flags/ng.svg";
import ca from "../../assets/flags/ca.svg";
import us from "../../assets/flags/us.svg";
import gh from "../../assets/flags/gh.svg";
import ke from "../../assets/flags/ke.svg";
import nl from "../../assets/flags/nl.svg";
import gb from "../../assets/flags/gb.svg";

const flags = [
  { name: "Nigeria", src: ng },
  { name: "Canada", src: ca },
  { name: "United States", src: us },
  { name: "Ghana", src: gh },
  { name: "Kenya", src: ke },
  { name: "Netherlands", src: nl },
  { name: "United Kingdom", src: gb },
];

const FlagsRow: React.FC = () => (
  <section className="overflow-hidden border-t border-zinc-900 bg-[#0A0314] px-6 py-24 md:py-32">
    <div className="mx-auto max-w-6xl">
      <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
        <h2 className="text-3xl font-bold tracking-tight text-[#FFD000] md:text-4xl">
          Building across borders.
        </h2>
        <p className="max-w-sm text-base leading-relaxed text-zinc-300 md:text-lg">
          Operational reach across seven countries, delivering high-impact
          solutions.
        </p>
      </div>

      {/* Country names as one big run of text, each with its flag */}
      <ul className="flex flex-wrap items-center gap-x-[0.45em] gap-y-[0.22em] text-[clamp(2rem,6.6vw,5.5rem)] font-bold leading-none tracking-tighter text-white">
        {flags.map(({ name, src }, i) => (
          <motion.li
            key={name}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: i * 0.08,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex items-center gap-[0.22em] whitespace-nowrap transition-colors duration-300 hover:text-[#FFD000]"
          >
            <img
              src={src}
              alt=""
              className="h-[0.72em] w-[1.15em] rounded-full object-cover transition-[width] duration-500 ease-out group-hover:w-[1.7em]"
            />
            {name}
          </motion.li>
        ))}
      </ul>
    </div>
  </section>
);

export default FlagsRow;
