import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-border">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-8">
        <div>
          <p className="font-heading text-xl italic text-paper">Orrery</p>
          <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            The galaxy, the stars, and one very online neighbor. Distances are
            rounded. The personal chapter is a sketch from the public record,
            written for amusement, and it is not a biography.
          </p>
        </div>
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted-foreground">
          <Link href="/footnote" className="text-brass hover:underline">
            Plate 05
          </Link>
          <span className="mx-2 text-border">/</span>
          Local Group
        </p>
      </div>
    </footer>
  );
}
