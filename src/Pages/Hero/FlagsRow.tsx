import React, { type CSSProperties } from "react";
import "./FlagsRow.css";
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
  <section className="overflow-hidden border-t border-zinc-900 bg-[#0A0314] py-16 md:py-20">
    <div className="orbit relative grid place-items-center">
      <div
        aria-hidden="true"
        className="orbit-line absolute rounded-[50%] border-2 border-dashed border-white/20"
      />

      <div className="max-w-[min(50vw,20rem)] text-center xl:max-w-lg">
        <h2 className="mb-4 text-[min(9.6vw,3.5rem)] font-bold leading-[0.95] tracking-tighter text-white md:mb-6 xl:text-7xl">
          Building across borders.
        </h2>
        <p className="mx-auto max-w-[min(38vw,15rem)] text-sm leading-relaxed text-zinc-300 md:text-base xl:max-w-sm xl:text-lg">
          Operational reach across seven countries, delivering high-impact
          solutions.
        </p>
      </div>

      <ul className="pointer-events-none absolute inset-0 grid place-items-center">
        {flags.map(({ name, src }, i) => (
          <li
            key={name}
            style={{ "--i": i } as CSSProperties}
            className="orbit-x [grid-area:1/1]"
          >
            <div className="orbit-y flex w-20 flex-col items-center gap-2 text-center text-xs font-bold leading-tight text-white md:w-36 md:gap-3 md:text-lg">
              <img
                src={src}
                alt=""
                className="size-14 rounded-full object-cover ring-6 ring-[#0A0314] md:size-24 md:ring-8"
              />
              {name}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default FlagsRow;
