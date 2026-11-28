"use client";

import { useMemo, useState } from "react";
import { catalog, kindLabel, type CatalogKind } from "@/lib/astronomy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const filters: Array<{ id: "all" | CatalogKind; label: string }> = [
  { id: "all", label: "All sixteen" },
  { id: "star", label: "Stars" },
  { id: "nebula", label: "Nebulae" },
  { id: "cluster", label: "Clusters" },
  { id: "remnant", label: "Remnants" },
  { id: "hole", label: "Black hole" },
  { id: "galaxy", label: "Galaxies" },
];

export function CatalogBrowser() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<(typeof filters)[number]["id"]>("all");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((entry) => {
      if (kind !== "all" && entry.kind !== kind) return false;
      if (!q) return true;
      return [entry.name, entry.where, entry.distance, entry.signature, entry.why, kindLabel[entry.kind]]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, kind]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="w-full max-w-md">
          <label
            htmlFor="catalog-search"
            className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-brass"
          >
            Search the log
          </label>
          <Input
            id="catalog-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Sirius, pulsar, Andromeda…"
            className="mt-2 h-11 bg-card/70 px-3 text-base"
            autoComplete="off"
          />
        </div>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground" aria-live="polite">
          Showing {visible.length} of {catalog.length}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by kind">
        {filters.map((filter) => (
          <Button
            key={filter.id}
            type="button"
            variant={kind === filter.id ? "default" : "outline"}
            className="h-11 px-4"
            aria-pressed={kind === filter.id}
            onClick={() => setKind(filter.id)}
          >
            {filter.label}
          </Button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-[1.6rem] border border-dashed border-border bg-card/50 px-6 py-12">
          <h2 className="font-heading text-3xl text-paper">Nothing by that name is in the log.</h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-muted-foreground">
            {kind === "all"
              ? "Sixteen objects, chosen because each one teaches something. Try “nebula”, “white dwarf”, or clear the search."
              : `The ${filters.find((filter) => filter.id === kind)?.label ?? "current"} filter is still on, so other kinds stay hidden. Clear the log to search the whole sixteen.`}
          </p>
          <Button
            type="button"
            className="mt-6"
            onClick={() => {
              setQuery("");
              setKind("all");
            }}
          >
            Clear the log
          </Button>
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-border border-y border-border">
          {visible.map((entry) => (
            <li key={entry.id} className="grid gap-3 py-6 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-8">
              <div>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.16em] text-brass">
                  {kindLabel[entry.kind]}
                </p>
                <h2 className="mt-1 font-heading text-3xl tracking-tight text-paper">
                  {entry.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{entry.where}</p>
                <p className="mt-1 font-mono text-xs text-foreground/80">{entry.distance}</p>
              </div>
              <div>
                <p className="text-sm leading-6 text-brass">{entry.signature}</p>
                <p className="mt-2 text-base leading-7 text-foreground/90">{entry.why}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
