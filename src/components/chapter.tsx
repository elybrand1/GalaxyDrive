export function Chapter({
  plate,
  title,
  lede,
  children,
}: {
  plate: string;
  title: string;
  lede: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto w-full max-w-6xl px-5 pb-24 pt-12 md:px-8 md:pt-16">
      <header className="max-w-3xl">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-brass">
          {plate}
        </p>
        <h1 className="mt-4 font-heading text-[clamp(2.8rem,6vw,5rem)] leading-[0.95] tracking-[-0.03em] text-paper">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          {lede}
        </p>
      </header>
      <div className="mt-14">{children}</div>
    </article>
  );
}

export function Section({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-16 border-t border-border pt-10">
      {kicker ? (
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-brass">
          {kicker}
        </p>
      ) : null}
      <h2 className="mt-3 max-w-2xl font-heading text-3xl tracking-tight text-paper md:text-4xl">
        {title}
      </h2>
      <div className="mt-6 max-w-2xl space-y-5 text-base leading-7 text-foreground/90 md:text-[1.05rem] md:leading-8">
        {children}
      </div>
    </section>
  );
}
