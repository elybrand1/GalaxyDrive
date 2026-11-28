import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <article className="mx-auto flex min-h-[60vh] w-full max-w-3xl flex-col justify-center px-5 py-24 md:px-8">
      <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-brass">
        Empty coordinate
      </p>
      <h1 className="mt-4 font-heading text-5xl tracking-tight text-paper md:text-6xl">
        Nothing is plotted here.
      </h1>
      <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
        That address is off the plates. The galaxy is still there. The log starts at the address page.
      </p>
      <div className="mt-8">
        <Button render={<Link href="/" />}>Back to the address</Button>
      </div>
    </article>
  );
}
