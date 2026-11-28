"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/nav";

function Wordmark() {
  return (
    <Link href="/" className="group block shrink-0">
      <span className="block font-heading text-[1.7rem] leading-none italic tracking-tight text-paper">
        Orrery
      </span>
      <span className="mt-1 block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground">
        Field notes · Orion Spur
      </span>
    </Link>
  );
}

function NavLinks({ pathname }: { pathname?: string }) {
  return (
    <nav aria-label="Chapters" className="flex flex-wrap gap-1 md:justify-end">
      {nav.map((item) => {
        const active =
          pathname !== undefined &&
          (item.href === "/"
            ? pathname === "/"
            : pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`shrink-0 rounded-full px-3 py-2 font-mono text-[0.72rem] uppercase tracking-[0.14em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass ${
              active
                ? "bg-primary/15 text-brass"
                : "text-muted-foreground hover:bg-muted hover:text-paper"
            }`}
          >
            <span className="mr-1.5 text-brass/80">{item.num}</span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-4 md:flex-row md:items-end md:justify-between md:px-8">
        <Wordmark />
        <NavLinks pathname={pathname} />
      </div>
    </header>
  );
}

export function SiteHeaderFallback() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-4 md:flex-row md:items-end md:justify-between md:px-8">
        <Wordmark />
        <NavLinks />
      </div>
    </header>
  );
}
