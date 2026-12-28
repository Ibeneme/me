import type { CSSProperties } from "react";

/* Each pair is background + a text colour that stays readable on it. */
export const colors = {
  purple: "bg-[#5A14FF] text-white",
  pink: "bg-[#D6006E] text-white",
  yellow: "bg-[#FFD000] text-black",
  green: "bg-[#00C853] text-black",
  blue: "bg-[#2F55FF] text-white",
  lime: "bg-[#DBFF5C] text-black",
  red: "bg-[#E0102B] text-white",
  white: "bg-white text-black",
};

export type Color = keyof typeof colors;
export type Shape =
  | "pill"
  | "round"
  | "rect"
  | "ribbon"
  | "ticket"
  | "scallop";

export const tilt = (deg: number) =>
  ({ "--tilt": `${deg}deg` }) as CSSProperties;
