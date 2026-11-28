import type { Metadata } from "next";
import { Chapter, Section } from "@/components/chapter";
import { GalaxyMap } from "@/components/galaxy-map";

export const metadata: Metadata = {
  title: "The galaxy",
  description:
    "What the Milky Way is made of, where the Sun sits, and who our neighbors are.",
};

const parts = [
  {
    term: "Thin disk",
    detail:
      "Where the Sun lives. A flattened swarm of stars, gas, and dust, on the order of a thousand light-years thick and tens of thousands across. Spiral arms are denser traffic in this disk, not walls.",
  },
  {
    term: "Bulge and bar",
    detail:
      "The central pile. Old, redder stars, elongated into a bar that astronomers describe as peanut-shaped if you could see it edge-on from the side. We see it as the glow of the Milky Way in Sagittarius, cut up by dust.",
  },
  {
    term: "Stellar halo",
    detail:
      "A thin fog of ancient stars on long, tilted orbits, including the leftovers of dwarf galaxies the Milky Way has eaten. The oldest of them are more than 13 billion years old. The universe itself is about 13.8.",
  },
  {
    term: "Dark halo",
    detail:
      "Most of the mass. On the order of a trillion Suns, depending on the method and on where you decide the galaxy ends. The stuff announces itself by gravity and has not introduced itself by any other means.",
  },
];

export default function GalaxyPage() {
  return (
    <Chapter
      plate="Plate 02 · A barred spiral, type SB(rs)bc, more or less"
      title="A city of stars with a peanut in the middle."
      lede="The Milky Way is a barred spiral. From the inside, which is the only seat we have, it looks like a pale band of unresolved light. The name is older than the explanation. The explanation is still being revised by a satellite that has measured nearly two billion stars, about one percent of the company."
    >
      <GalaxyMap />

      <Section kicker="The parts" title="Four layers, only one of which you can see easily.">
        <p>
          Home is the thin disk. Everything dramatic in a poster of a galaxy — the blue arms, the dust lanes, the pink clouds of hydrogen — is a disk phenomenon. The bar is older and quieter. The halo is older still. The dark mass is the majority shareholder and does not emit.
        </p>
        <dl className="!mt-8 grid gap-4">
          {parts.map((part) => (
            <div key={part.term} className="rounded-2xl border border-border bg-card/60 p-5">
              <dt className="font-heading text-2xl text-paper">{part.term}</dt>
              <dd className="mt-2 text-base leading-7 text-foreground/90">{part.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section kicker="The center" title="A black hole that is mostly not eating.">
        <p>
          Sagittarius A* holds about 4.3 million solar masses in a region smaller than Mercury’s orbit. Stars whip around it on orbits of a decade or two, which is how Andrea Ghez and Reinhard Genzel weighed it before anyone had a picture of the hole itself. The 2022 image from the Event Horizon Telescope shows the glowing ring of material, not a drawing of an idea.
        </p>
        <p>
          It is a restrained object, as central black holes go. Other galaxies have quasars, engines bright enough to outshine the stars. Ours is between meals. The danger of the galactic center is the crowd and the radiation when something does fall in, not a permanent roar.
        </p>
      </Section>

      <Section kicker="The neighbors" title="Andromeda has our number. The meeting is in four and a half billion years.">
        <p>
          The Local Group is the Milky Way, Andromeda, the smaller spiral Triangulum, and a crowd of dwarf galaxies, the Large and Small Magellanic Clouds among them. Andromeda is 2.5 million light-years away and approaching. The disks will pass through each other. Stars are so far apart that collisions between them are rare. Gas clouds will hit, star formation will spike, and the settled remnant will be an elliptical galaxy that nobody official has named, though “Milkomeda” gets used by people who enjoy a nickname.
        </p>
        <p>
          The Sun’s main-sequence life runs out on a similar schedule, a few billion years from now. The galaxy’s merger and the Sun’s retirement are not the same event. They are neighbors on a calendar that has no other entries we can read.
        </p>
      </Section>

      <Section kicker="Still open" title="The arm map is a draft.">
        <p>
          A working picture: two major arms, Perseus and Scutum–Centaurus; lesser arms, including Sagittarius and Norma; and the Orion Spur, where the Sun sits. Gaia’s census keeps moving the ink. Mass estimates move when the method moves. The star count is a range — a hundred billion, and possibly four times that — because we have not counted them and cannot see through our own dust.
        </p>
        <p>
          That incompleteness is the subject, not a flaw in the guide. We are in the disk, looking along the disk, trying to draw the disk. The schematic on this page is labeled as a schematic for that reason.
        </p>
      </Section>
    </Chapter>
  );
}
