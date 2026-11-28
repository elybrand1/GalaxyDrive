"use client";

import { useState } from "react";
import { lifeStages } from "@/lib/astronomy";

export function LifeTrack() {
  const [id, setId] = useState(lifeStages[2].id);
  const current = lifeStages.find((stage) => stage.id === id) ?? lifeStages[2];

  return (
    <div className="rounded-[1.6rem] border border-border bg-card/70 p-5 md:p-8">
      <ol className="grid gap-2 sm:grid-cols-5">
        {lifeStages.map((stage, index) => {
          const selected = stage.id === id;
          return (
            <li key={stage.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setId(stage.id)}
                className={`flex h-full w-full flex-col items-start rounded-xl border px-3 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
                  selected
                    ? "border-brass/70 bg-primary/15"
                    : "border-border bg-background/40 hover:border-brass/40"
                }`}
              >
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-brass">
                  0{index + 1}
                </span>
                <span className="mt-2 font-heading text-xl text-paper">{stage.label}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="mt-6" aria-live="polite">
        <h3 className="font-heading text-2xl text-paper">{current.title}</h3>
        <p className="mt-3 max-w-3xl text-base leading-7 text-foreground/90">{current.body}</p>
      </div>
    </div>
  );
}
