"use client";

import { Button } from "@/components/ui/button";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <article className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col justify-center px-5 py-24 md:px-8">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-brass">
        Plate slipped
      </p>
      <h1 className="mt-4 font-heading text-5xl tracking-tight text-paper md:text-6xl">
        This page failed to come into focus.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
        The galaxy is fine. The rendering is not. Try the plate again.
      </p>
      <div className="mt-8">
        <Button type="button" onClick={() => reset()}>
          Try again
        </Button>
      </div>
    </article>
  );
}
