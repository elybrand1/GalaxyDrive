import Link from "next/link";
import { ScaleBench } from "@/components/scale-bench";
import { nav } from "@/lib/nav";

const facts = [
  { figure: "800,000 km/h", label: "Around the galactic center, roughly" },
  { figure: "26,000 ly", label: "From here to Sagittarius A*" },
  { figure: "230 million yr", label: "One trip around. A galactic year." },
  { figure: "4.6 billion yr", label: "Age of the local star, the Sun" },
];

export default function Home() {
  return (
    <article className="mx-auto w-full max-w-6xl px-5 pb-24 pt-12 md:px-8 md:pt-16">
      <header className="relative">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-brass">
          Plate 01 · Local Group, Orion Spur
        </p>
        <h1 className="mt-5 max-w-4xl font-heading text-[clamp(3.4rem,8vw,6.6rem)] leading-[0.9] tracking-[-0.04em] text-paper">
          The tea stays
          <span className="block italic text-brass">in the cup.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl md:leading-9">
          You, the cup, and the kitchen are moving around the Milky Way at about
          800,000 kilometers an hour. This is a field guide to the galaxy doing
          that, to the stars that built the cup, and to one neighbor who has made
          a public project out of leaving.
        </p>
      </header>

      <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[1.4rem] border border-border bg-border md:grid-cols-4">
        {facts.map((fact) => (
          <div key={fact.figure} className="bg-card/90 px-4 py-5 md:px-5">
            <dt className="font-heading text-2xl tracking-tight text-paper md:text-[1.7rem]">
              {fact.figure}
            </dt>
            <dd className="mt-2 text-sm leading-5 text-muted-foreground">{fact.label}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-16 grid gap-10 border-t border-border pt-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <div>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-brass">
            Galactic address
          </p>
          <h2 className="mt-3 font-heading text-4xl tracking-tight text-paper">
            You are here, in the boring-good suburbs.
          </h2>
          <ul className="mt-6 space-y-3 text-base leading-7 text-foreground/90">
            <li>Local Group, a few dozen galaxies, three of them large.</li>
            <li>The Milky Way, a barred spiral of on the order of a hundred billion stars, possibly several times that.</li>
            <li>The Orion Spur, a minor branch between the Sagittarius and Perseus arms.</li>
            <li>About 26,000 light-years from the central black hole, a little north of the disk’s midplane.</li>
            <li>Planet three, around a G2V star, 4.6 billion years into a main sequence of about ten.</li>
          </ul>
          <p className="mt-6 text-base leading-7 text-muted-foreground">
            The last time the Sun was on this side of the galaxy, the first dinosaurs were walking. The next time, whatever is taking notes will not be us, or it will be us and unrecognizable. The cup does not spill because everything in the kitchen shares the motion. Speed is only dramatic from outside.
          </p>
        </div>
        <div className="rounded-[1.6rem] border border-border bg-card/60 p-6 md:p-8">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-verdigris">
            A note on the number
          </p>
          <p className="mt-4 font-heading text-3xl leading-tight text-paper">
            220 kilometers a second is the sedate version.
          </p>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            That is the Sun’s speed around the galactic center, often quoted near 220 kilometers a second, which is about 800,000 kilometers an hour. The Earth is also doing 30 kilometers a second around the Sun, and the Sun has its own small drift relative to the local stars. Stacked, it is a lot of velocity and a very quiet afternoon.
          </p>
          <p className="mt-4 text-base leading-7 text-muted-foreground">
            Ask for the galaxy’s diameter and you get a follow-up question: diameter of what? The bright disk is commonly put near 100,000 light-years. A standard isophotal measure comes out nearer 87,000. The dark halo may stretch a couple of million. This guide says which ruler it is using.
          </p>
        </div>
      </section>

      <section className="mt-20">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-brass">
          Three ways to hold it
        </p>
        <h2 className="mt-3 max-w-2xl font-heading text-4xl tracking-tight text-paper">
          Shrink it until the numbers fit in a room.
        </h2>
        <div className="mt-8">
          <ScaleBench />
        </div>
      </section>

      <section className="mt-20">
        <p className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-brass">
          Contents
        </p>
        <h2 className="mt-3 font-heading text-4xl tracking-tight text-paper">
          Read in order, or start an argument with the catalog.
        </h2>
        <ol className="mt-8">
          {nav.slice(1).map((item) => (
            <li key={item.href} className="border-t border-border">
              <Link
                href={item.href}
                className="group grid gap-3 py-6 md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-6"
              >
                <span className="font-mono text-sm text-brass">{item.num}</span>
                <span>
                  <span className="block font-heading text-3xl tracking-tight text-paper transition-colors group-hover:text-brass">
                    {item.title}
                  </span>
                  <span className="mt-2 block max-w-2xl text-base leading-7 text-muted-foreground">
                    {item.blurb}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
