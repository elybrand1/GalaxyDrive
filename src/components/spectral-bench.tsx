"use client";

import { useState } from "react";
import { spectralClasses, type SpectralId } from "@/lib/astronomy";

export function SpectralBench() {
  const [id, setId] = useState<SpectralId>("G");
  const current = spectralClasses.find((item) => item.id === id) ?? spectralClasses[4];

  return (
    <div
      className="rounded-[1.6rem] border border-border bg-card/70 p-5 md:p-8"
      style={{
        backgroundImage: `radial-gradient(ellipse at top left, ${current.swatch}22, transparent 55%)`,
      }}
    >
      <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-brass">
        Temperature, hot to cool
      </p>
      <div
        className="mt-4 flex flex-wrap gap-1 md:gap-2"
        role="group"
        aria-label="Spectral class"
      >
        {spectralClasses.map((item) => {
          const selected = item.id === id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => setId(item.id)}
              className={`min-w-12 rounded-xl px-3 py-2 font-heading text-4xl leading-none tracking-tight transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass md:text-5xl ${
                selected ? "bg-background/70" : "text-muted-foreground hover:text-paper"
              }`}
              style={selected ? { color: item.swatch } : undefined}
            >
              {item.id}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-[auto_minmax(0,1fr)] md:items-start">
        <div className="flex items-center gap-4">
          <span
            className="size-16 shrink-0 rounded-full"
            style={{
              background: `radial-gradient(circle at 35% 35%, #fff, ${current.swatch} 42%, #1a120c 78%)`,
              boxShadow: `0 0 40px ${current.swatch}88`,
            }}
            aria-hidden="true"
          />
          <div>
            <p className="font-heading text-3xl text-paper">{current.title}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
              Class {current.id} · {current.colorName}
            </p>
          </div>
        </div>
        <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          {[
            ["Temperature", current.temp],
            ["Mass", current.mass],
            ["Main-sequence life", current.life],
            ["See one", current.example],
            ["How it ends", current.fate],
          ].map(([term, detail]) => (
            <div key={term} className="border-t border-border pt-3">
              <dt className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-brass">
                {term}
              </dt>
              <dd className="mt-1 text-sm leading-6 text-foreground/95">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-6 max-w-3xl text-base leading-7 text-muted-foreground">
        {current.note}
      </p>
    </div>
  );
}
