import type { Metadata } from "next";
import { Chapter, Section } from "@/components/chapter";
import { LifeTrack } from "@/components/life-track";
import { SpectralBench } from "@/components/spectral-bench";

export const metadata: Metadata = {
  title: "The stars",
  description:
    "Spectral classes, how a star lives, and what the Sun does with its remaining five billion years.",
};

export default function StarsPage() {
  return (
    <Chapter
      plate="Plate 03 · Hydrogen, pressed until it becomes a personality"
      title="A star is a truce between falling in and shining out."
      lede="Mass decides almost everything: color, lifetime, and the manner of the ending. The letters O through M are a temperature sequence. The Sun sits near the middle, at G, which is why the nights are full of stars both fiercer and meeker than the one we orbit."
    >
      <SpectralBench />

      <Section kicker="The life" title="Five stages. Click them. The Sun is on the third.">
        <p>
          Low-mass stars are still on the first job the universe gave them. The universe is not old enough for a red dwarf to have died of old age. High-mass stars are already on their second or third generation of wreckage. We are built from the second kind and warmed by a modest example of the first.
        </p>
      </Section>
      <div className="mt-8">
        <LifeTrack />
      </div>

      <Section kicker="The local case" title="The Sun has about five billion years of ordinary left.">
        <p>
          It is 4.6 billion years old, fusing hydrogen in the core at around fifteen million degrees, with a surface near 5,772 K. It is slowly brightening, on the order of ten percent every billion years. Within about a billion years, Earth as a home for life like the present biosphere is in serious trouble, long before the red-giant phase. The oceans do not have to boil on a Tuesday for the climate to become a different planet.
        </p>
        <p>
          When core hydrogen runs out, the Sun swells. Mercury and Venus are lost. Earth’s odds are bad and the exact orbit of the escape is the sort of thing models still trade papers about. Then the outer layers lift off as a planetary nebula, and the core remains as a white dwarf, cooling for longer than the universe has yet lasted.
        </p>
        <p>
          None of this is scheduled for a century anyone is budgeting. It is scheduled for the same stretch of deep time as the merger with Andromeda. Two large endings, neither of them an emergency.
        </p>
      </Section>

      <Section kicker="The forge" title="The interesting atoms were made in stars that already finished.">
        <p>
          The Big Bang made hydrogen, helium, and a trace of lithium. Stars make the rest up through iron, by fusion, because fusion up to iron releases energy and fusion past iron does not. Heavier than iron, the universe needs violence: supernovae, and for a good share of the gold, silver, and uranium, the collision of neutron stars. That channel stopped being a guess in 2017, when a gravitational-wave event and a flash of light arrived from the same place.
        </p>
        <p>
          The iron in blood was fused in a star that died before the Sun assembled. The calcium in bone has the same kind of résumé. “We are stardust” is a slogan and, on the inventory, also true. The slogan skips the part where the dust is industrial waste from explosions.
        </p>
      </Section>
    </Chapter>
  );
}
