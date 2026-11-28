"use client";

import { useState } from "react";
import { galaxyRegions, type RegionId } from "@/lib/astronomy";
import { Button } from "@/components/ui/button";

function spiral(rot: number, turns = 1.15) {
  const a = 16;
  const b = 0.24;
  const steps = 110;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * turns * Math.PI * 2;
    const r = a * Math.exp(b * t);
    const x = r * Math.cos(t + rot);
    const y = r * Math.sin(t + rot);
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}

const rot = -0.85;
const majorA = spiral(rot, 1.18);
const majorB = spiral(rot + Math.PI, 1.18);
const minorA = spiral(rot + 1.15, 0.95);
const minorB = spiral(rot + 1.15 + Math.PI, 0.95);

export function GalaxyMap() {
  const [active, setActive] = useState<RegionId>("you");
  const region = galaxyRegions.find((item) => item.id === active) ?? galaxyRegions[0];

  const arm = (id: RegionId, dim: number) =>
    active === id ? 0.95 : dim;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div className="rounded-[1.6rem] border border-border bg-card/70 p-4 md:p-6">
        <svg
          viewBox="-120 -120 240 240"
          role="img"
          aria-labelledby="galaxy-map-title galaxy-map-desc"
          className="mx-auto aspect-square w-full max-w-[560px]"
        >
          <title id="galaxy-map-title">Schematic of the Milky Way</title>
          <desc id="galaxy-map-desc">
            A barred spiral with the Sun marked in the Orion Spur, about halfway from the center to the bright edge.
          </desc>
          <defs>
            <radialGradient id="diskGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#e0a45a" stopOpacity="0.35" />
              <stop offset="42%" stopColor="#f4ecdc" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#f4ecdc" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle
            r="112"
            fill="none"
            stroke={active === "halo" ? "#8fcfc2" : "#8fcfc2"}
            strokeOpacity={active === "halo" ? 0.9 : 0.28}
            strokeDasharray="2 3"
            strokeWidth={active === "halo" ? 1.4 : 0.7}
          />
          <circle r="98" fill="url(#diskGlow)" />
          <circle
            r="96"
            fill="none"
            stroke="#f4ecdc"
            strokeOpacity="0.18"
          />
          {[40, 62, 84].map((radius) => (
            <circle
              key={radius}
              r={radius}
              fill="none"
              stroke="#f4ecdc"
              strokeOpacity="0.08"
            />
          ))}
          <path
            d={minorA}
            fill="none"
            stroke="#f4ecdc"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity={arm("scutum", 0.16)}
          />
          <path
            d={minorB}
            fill="none"
            stroke="#f4ecdc"
            strokeWidth="3.2"
            strokeLinecap="round"
            opacity={arm("perseus", 0.16)}
          />
          <path
            d={majorA}
            fill="none"
            stroke={active === "scutum" ? "#e0a45a" : "#f4ecdc"}
            strokeWidth={active === "scutum" ? 7 : 5}
            strokeLinecap="round"
            opacity={arm("scutum", 0.34)}
          />
          <path
            d={majorB}
            fill="none"
            stroke={active === "perseus" ? "#e0a45a" : "#f4ecdc"}
            strokeWidth={active === "perseus" ? 7 : 5}
            strokeLinecap="round"
            opacity={arm("perseus", 0.34)}
          />
          <path
            d="M18 0 Q 36 8 48 18 T 78 42"
            fill="none"
            stroke={active === "orion" || active === "you" ? "#e0a45a" : "#8fcfc2"}
            strokeWidth={active === "orion" || active === "you" ? 3.4 : 2}
            strokeLinecap="round"
            opacity={active === "orion" || active === "you" ? 1 : 0.55}
          />
          <ellipse
            rx="36"
            ry="10"
            transform="rotate(-28)"
            fill={active === "bar" ? "#e0a45a" : "#c4894a"}
            opacity={active === "bar" ? 0.95 : 0.75}
          />
          <circle
            r="15"
            fill={active === "center" || active === "bar" ? "#f0c48a" : "#e7b56e"}
            opacity="0.9"
          />
          <circle r="2.3" fill="#1a120c" />
          <circle
            r="4.2"
            fill="none"
            stroke="#f4ecdc"
            strokeOpacity={active === "center" ? 0.9 : 0.35}
            strokeWidth="0.6"
          />
          <g className="pulse-dot">
            <circle cx="50" cy="20" r="3.4" fill="#e0a45a" opacity="0.35" />
          </g>
          <circle cx="50" cy="20" r="1.7" fill="#f4ecdc" />
          <text
            x="56"
            y="16"
            fill="#e0a45a"
            fontSize="7"
            fontFamily="ui-sans-serif, system-ui, sans-serif"
          >
            you
          </text>
        </svg>
        <p className="mt-2 text-center font-mono text-[0.65rem] uppercase tracking-[0.16em] text-muted-foreground">
          Schematic · not a photograph · Gaia is still editing the arms
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Parts of the galaxy">
          {galaxyRegions.map((item) => (
            <Button
              key={item.id}
              type="button"
              variant={item.id === active ? "default" : "outline"}
              className="h-11 px-4"
              aria-pressed={item.id === active}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </div>
        <div
          className="mt-6 rounded-[1.4rem] border border-border bg-card/80 p-6"
          aria-live="polite"
        >
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-brass">
            {region.label}
          </p>
          <p className="mt-3 text-base leading-7 text-foreground/95">{region.blurb}</p>
        </div>
      </div>
    </div>
  );
}
