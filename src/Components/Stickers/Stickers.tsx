import React from "react";
import { Color, Shape, colors, tilt } from "./stickerStyles";
import "./Stickers.css";

export const Flower: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <g className="flower-spin">
      {[0, 45, 90, 135].map((deg) => (
        <rect
          key={deg}
          x="37"
          y="0"
          width="26"
          height="100"
          rx="13"
          transform={`rotate(${deg} 50 50)`}
        />
      ))}
    </g>
  </svg>
);

export const Sticker: React.FC<{
  color: Color;
  shape: Shape;
  deg?: number;
  className?: string;
  children: React.ReactNode;
}> = ({ color, shape, deg = 0, className = "", children }) => (
  <div
    style={tilt(deg)}
    className={`tilt inline-block shape-${shape} ${colors[color]} ${className}`}
  >
    {children}
  </div>
);

/* Wide tilted strip with an oversized flower tint. */
export const Banner: React.FC<{
  color: Color;
  deg: number;
  children: React.ReactNode;
}> = ({ color, deg, children }) => (
  <div
    style={tilt(deg)}
    className={`tilt relative overflow-hidden p-6 md:px-12 md:py-10 ${colors[color]}`}
  >
    <Flower className="pointer-events-none absolute -left-16 -top-8 w-72 text-black opacity-15 md:w-96" />
    <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-10">
      {children}
    </div>
  </div>
);
