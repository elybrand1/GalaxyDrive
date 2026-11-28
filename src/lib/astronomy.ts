export type SpectralId = "O" | "B" | "A" | "F" | "G" | "K" | "M"

export type SpectralClass = {
  id: SpectralId
  title: string
  temp: string
  colorName: string
  swatch: string
  mass: string
  life: string
  example: string
  fate: string
  note: string
}

export const spectralClasses: SpectralClass[] = [
  {
    id: "O",
    title: "Brief, and blue",
    temp: "Hotter than about 30,000 K",
    colorName: "Blue",
    swatch: "#9bb6ff",
    mass: "More than about 16 Suns",
    life: "A few million years",
    example: "Alnitak, the eastern star of Orion’s belt",
    fate: "A core-collapse supernova, then a neutron star or a black hole",
    note: "These are rare, because they spend their fuel as if the bill were someone else’s. A single O star can outshine a million suns and then be gone before a mountain range finishes forming on Earth.",
  },
  {
    id: "B",
    title: "Still in a hurry",
    temp: "About 10,000–30,000 K",
    colorName: "Blue-white",
    swatch: "#c5d4ff",
    mass: "Roughly 3 to 16 Suns",
    life: "Tens of millions of years",
    example: "Rigel, in Orion, and Spica, in Virgo",
    fate: "The heavier ones explode. The lighter ones may end more quietly.",
    note: "B stars light up the spiral arms. When you look at a photograph of a galaxy and see blue knots along the arms, you are seeing places where stars like these have just switched on.",
  },
  {
    id: "A",
    title: "The white standard",
    temp: "About 7,500–10,000 K",
    colorName: "White",
    swatch: "#f4f6ff",
    mass: "Roughly 1.5 to 3 Suns",
    life: "A few hundred million to about a billion years",
    example: "Sirius A and Vega",
    fate: "A red giant, a planetary nebula, a white dwarf",
    note: "Hydrogen lines in their spectra are especially strong, which is why the class was put near the front of the alphabet when the scheme was still being sorted by appearance rather than by heat.",
  },
  {
    id: "F",
    title: "Warm white",
    temp: "About 6,000–7,500 K",
    colorName: "Yellow-white",
    swatch: "#fff1c9",
    mass: "Roughly 1 to 1.5 Suns",
    life: "A few billion years",
    example: "Procyon A, the bright star of Canis Minor",
    fate: "A red giant, then a white dwarf",
    note: "F stars are a polite middle. Hot enough to have short, interesting lives by galactic standards, cool enough to last long enough for planets to do something with the time.",
  },
  {
    id: "G",
    title: "Home",
    temp: "About 5,200–6,000 K",
    colorName: "White, called yellow",
    swatch: "#ffe09a",
    mass: "Around one Sun, give or take",
    life: "About ten billion years on the main sequence",
    example: "The Sun, a G2V. Alpha Centauri A is a close cousin.",
    fate: "Red giant, planetary nebula, white dwarf",
    note: "The Sun’s photosphere is about 5,772 K. It looks yellow from the ground because the air scatters the blue. From orbit it is a white star with a slight warm cast. We named the color after the atmosphere, then blamed the star.",
  },
  {
    id: "K",
    title: "The long orange burn",
    temp: "About 3,700–5,200 K",
    colorName: "Orange",
    swatch: "#ffb15a",
    mass: "Roughly 0.5 to 0.8 Suns",
    life: "Tens of billions of years",
    example: "Alpha Centauri B, sometimes called Toliman",
    fate: "The universe is not old enough to have watched a K dwarf finish",
    note: "Arcturus is spectral class K too, and it is not this kind of star. Arcturus is a giant: same surface temperature family, enormous radius, already dying. The letter is the temperature. A second label, the luminosity class, tells you whether you are looking at a dwarf or a balloon.",
  },
  {
    id: "M",
    title: "Most of the company",
    temp: "Cooler than about 3,700 K",
    colorName: "Red",
    swatch: "#ff6d4a",
    mass: "Under about half a Sun, for the dwarfs",
    life: "Longer than the present age of the universe, often by a lot",
    example: "Proxima Centauri, the nearest star",
    fate: "A theoretical white dwarf, someday, if “someday” is allowed to mean trillions of years",
    note: "Most stars are M dwarfs, small and dim and easy to miss. Betelgeuse is class M as well, and it is the opposite object: a red supergiant, swollen, unstable, and due for a supernova on an astronomical schedule. Same letter. Completely different errand.",
  },
]

export type LifeStage = {
  id: string
  label: string
  title: string
  body: string
}

export const lifeStages: LifeStage[] = [
  {
    id: "cloud",
    label: "Cloud",
    title: "A cold knot of gas",
    body: "Stars begin in molecular clouds, mostly hydrogen, dusty enough to hide what they are doing. A passing spiral arm, a nearby supernova, or the cloud’s own weight compresses a knot. If the knot is dense enough, it keeps falling inward.",
  },
  {
    id: "proto",
    label: "Protostar",
    title: "Glowing, and not yet fused",
    body: "Gravity heats the collapsing knot. It shines, which is enough for a photograph and not enough for a star in the strict sense. Fusion has not started. A disk of leftover material orbits it, and planets can condense there while the center is still figuring itself out.",
  },
  {
    id: "main",
    label: "Main sequence",
    title: "The long middle",
    body: "The core gets hot enough to fuse hydrogen into helium. Energy flowing outward balances gravity pulling in. This truce is most of a star’s life. The Sun is here, about 4.6 billion years into a main sequence of roughly ten billion.",
  },
  {
    id: "giant",
    label: "Giant",
    title: "The core runs short",
    body: "When hydrogen in the core runs low, the core contracts and heats, and the outer layers swell and cool. A sun-like star becomes a red giant. A massive star becomes a supergiant. What happens next is almost entirely a question of mass.",
  },
  {
    id: "remnant",
    label: "Remnant",
    title: "What the mass allows",
    body: "A sun-like star sheds its atmosphere as a planetary nebula and leaves a white dwarf, about the size of Earth, with the mass of a star. A massive star collapses: supernova, then a neutron star or a black hole. The debris is the next cloud’s raw material. The iron in blood and a good share of the gold in a ring were assembled in deaths like these, the gold especially in colliding neutron stars.",
  },
]

export type CatalogKind =
  | "star"
  | "nebula"
  | "cluster"
  | "remnant"
  | "galaxy"
  | "hole"

export type CatalogEntry = {
  id: string
  name: string
  kind: CatalogKind
  where: string
  distance: string
  signature: string
  why: string
}

export const kindLabel: Record<CatalogKind, string> = {
  star: "Star",
  nebula: "Nebula",
  cluster: "Cluster",
  remnant: "Remnant",
  galaxy: "Galaxy",
  hole: "Black hole",
}

export const catalog: CatalogEntry[] = [
  {
    id: "sun",
    name: "The Sun",
    kind: "star",
    where: "Orion Spur, local standard of rest",
    distance: "1 astronomical unit · 8.3 light-minutes",
    signature: "G2V · photosphere about 5,772 K",
    why: "The only star whose weather we stand in. It is middle-aged, middle-mass, and middle-everything, which is why it makes a decent yardstick and a poor excuse for thinking the universe is arranged around it.",
  },
  {
    id: "proxima",
    name: "Proxima Centauri",
    kind: "star",
    where: "Centaurus",
    distance: "4.24 light-years",
    signature: "M dwarf · a flare star",
    why: "The nearest star beyond the Sun. It has a planet, Proxima b, in the zone where a calmer star might allow liquid water. Proxima is not calm. It flares hard enough that “habitable” here is a statement about sunlight, not about a place you would want to picnic.",
  },
  {
    id: "alpha-cen",
    name: "Alpha Centauri A and B",
    kind: "star",
    where: "Centaurus",
    distance: "4.37 light-years",
    signature: "G2V and K1V · a pair",
    why: "The bright star beside Proxima, which is gravitationally associated with this pair even though Proxima sits a wide distance off. A is a near-twin of the Sun. To the eye, all three blend into one famous point of light.",
  },
  {
    id: "sirius",
    name: "Sirius",
    kind: "star",
    where: "Canis Major",
    distance: "8.6 light-years",
    signature: "A1V, with the white dwarf Sirius B",
    why: "The brightest star in the night sky. The companion, the Pup, was the first white dwarf understood as such. A teaspoon of it would weigh about as much as an elephant. The brilliance you see is the living star, not the corpse beside it.",
  },
  {
    id: "vega",
    name: "Vega",
    kind: "star",
    where: "Lyra",
    distance: "25 light-years",
    signature: "A0V · a debris disk",
    why: "A former pole star, around twelve thousand years ago, and a future one, around the year 14000. The sky’s north is a slow wobble, not a permanent appointment. Vega also carries a disk of dust, the sort of wreckage planets grow out of or grind themselves into.",
  },
  {
    id: "betelgeuse",
    name: "Betelgeuse",
    kind: "star",
    where: "Orion, the shoulder",
    distance: "Several hundred light-years, still being revised",
    signature: "M supergiant",
    why: "A swollen, dying massive star. It will explode. “Soon” in the papers means sometime in the next hundred thousand years or so, which is soon for Orion and not soon for anyone reading this. When it goes, it will be bright enough to see in the daytime. The light will be news of an event already centuries in the past.",
  },
  {
    id: "polaris",
    name: "Polaris",
    kind: "star",
    where: "Ursa Minor",
    distance: "A few hundred light-years",
    signature: "F7 supergiant · a Cepheid",
    why: "The current north pole star, close to the axis the Earth spins on, and not exactly on it. It is a Cepheid variable, one of the stars whose pulse is used as a distance ruler. Even this famous distance is still being tightened. Bright stars are awkward for precision instruments.",
  },
  {
    id: "eta",
    name: "Eta Carinae",
    kind: "star",
    where: "Carina",
    distance: "About 7,500 light-years",
    signature: "A violent pair of massive stars",
    why: "In the 1840s it threw off so much material that it became the second-brightest star in the sky, then faded into the Homunculus, a double lobe of ejected gas. It is a reminder that “stable star” is a phase, not a personality.",
  },
  {
    id: "m42",
    name: "Orion Nebula",
    kind: "nebula",
    where: "Orion’s sword · M42",
    distance: "About 1,350 light-years",
    signature: "Stellar nursery",
    why: "The nearest place where massive stars are being assembled in public. A small telescope shows it as a glow in the sword. It sits in our own spur of the galaxy, which makes it a local landmark rather than a distant wonder.",
  },
  {
    id: "m45",
    name: "Pleiades",
    kind: "cluster",
    where: "Taurus · M45",
    distance: "About 440 light-years",
    signature: "Young open cluster",
    why: "The Seven Sisters, hot blue stars still wrapped in a wisp of dust they happen to be passing through. They formed together and are already drifting apart. Open clusters are friend groups, not institutions.",
  },
  {
    id: "m57",
    name: "Ring Nebula",
    kind: "nebula",
    where: "Lyra · M57",
    distance: "About 2,500 light-years",
    signature: "Planetary nebula",
    why: "A sun-like star’s last exhale. The name “planetary” is a historical mistake — it looked round in early telescopes — and the object is the opposite of a planet: an atmosphere shrugged off, with the white dwarf sitting in the hole.",
  },
  {
    id: "m1",
    name: "Crab Nebula",
    kind: "remnant",
    where: "Taurus · M1",
    distance: "About 6,500 light-years",
    signature: "Supernova remnant · a pulsar",
    why: "The wreckage of a supernova recorded in 1054. At the center, a neutron star spins about thirty times a second and flashes. Chinese astronomers wrote down a guest star. We are still looking at the mess.",
  },
  {
    id: "m16",
    name: "Pillars of Creation",
    kind: "nebula",
    where: "Eagle Nebula · M16, in Serpens",
    distance: "About 7,000 light-years",
    signature: "Star-forming columns",
    why: "The columns in the famous Hubble picture. Gas and dust, lit and eroded by young stars nearby. By the time a photograph of them arrives, some of what you are admiring has already been rearranged. Distance and delay are the same fact.",
  },
  {
    id: "sgr-a",
    name: "Sagittarius A*",
    kind: "hole",
    where: "The galactic center, in Sagittarius",
    distance: "About 27,000 light-years",
    signature: "About 4.3 million solar masses",
    why: "The Milky Way’s central black hole. Stars orbit it fast enough that the mass was measured before anyone had a picture. In 2022 the Event Horizon Telescope released an image of the glowing ring, about 64 million kilometers across — smaller than the diameter of Mercury’s orbit.",
  },
  {
    id: "lmc",
    name: "Large Magellanic Cloud",
    kind: "galaxy",
    where: "Southern sky · a satellite of the Milky Way",
    distance: "About 160,000 light-years",
    signature: "Irregular dwarf galaxy · home of SN 1987A",
    why: "A companion galaxy, bright to the naked eye from the southern hemisphere and never up from London. From Pretoria it can stand in the night sky. Supernova 1987A went off in it, the nearest supernova seen since the telescope was invented.",
  },
  {
    id: "m31",
    name: "Andromeda Galaxy",
    kind: "galaxy",
    where: "Andromeda · M31",
    distance: "2.5 million light-years",
    signature: "Barred spiral · on its way here",
    why: "The nearest large galaxy, and the most distant thing commonly visible to the unaided eye. It is approaching. In roughly four and a half billion years the two disks will pass through each other and settle into one elliptical. Stars almost never hit stars. The gas will notice.",
  },
]

export type ScaleId = "meter-sun" | "meter-star" | "plate"

export type Scale = {
  id: ScaleId
  label: string
  title: string
  lede: string
  rows: { figure: string; caption: string }[]
}

export const scales: Scale[] = [
  {
    id: "meter-sun",
    label: "A meter-wide Sun",
    title: "Shrink the Sun to a beach ball",
    lede: "Make the Sun one meter across. Everything else in the solar system becomes a walk you could actually take, until you try to walk to the next star.",
    rows: [
      {
        figure: "9 mm",
        caption:
          "Earth, a blueberry, about 107 meters from the ball. A long city block.",
      },
      {
        figure: "28 cm",
        caption:
          "The Moon, a small seed, that far from the blueberry. The famous distance is a short step once the Sun is a meter wide.",
      },
      {
        figure: "3 km",
        caption:
          "Neptune. The planetary system, at this scale, is a walk across a town.",
      },
      {
        figure: "29,000 km",
        caption:
          "Proxima Centauri, the next star over, as another meter-wide ball. A trip around the Earth is about 40,000 kilometers. The nearest star is three-quarters of that.",
      },
    ],
  },
  {
    id: "meter-star",
    label: "A meter to Proxima",
    title: "Put the nearest star at arm’s length",
    lede: "Set the Sun on a table and Proxima one meter away. The galaxy becomes a city, and the part we live in becomes a street.",
    rows: [
      {
        figure: "6 km",
        caption:
          "From the table to the galactic center. Sagittarius A* is across town, not across the room.",
      },
      {
        figure: "20 km",
        caption:
          "The bright stellar disk, using the isophotal diameter near 87,000 light-years. A city, end to end.",
      },
      {
        figure: "240 m",
        caption:
          "The thickness of the thin disk, about a thousand light-years. You live in the glaze of a city-sized record.",
      },
      {
        figure: "1 m",
        caption:
          "Sun to Proxima, the ruler for all of the above. Every step past that meter is another stellar neighbor.",
      },
    ],
  },
  {
    id: "plate",
    label: "A dinner plate",
    title: "The galaxy as something you could drop",
    lede: "Let the starry disk be a dinner plate 26 centimeters across. The romance survives the tableware. The thickness does not.",
    rows: [
      {
        figure: "0.5 mm",
        caption:
          "How thick the plate is, if a thousand light-years of disk has to fit on 26 centimeters. The Milky Way is a smear, not a ball.",
      },
      {
        figure: "4 cm",
        caption:
          "How far the Sun sits from the center of the plate. A crumb, outward of the bar, in the Orion Spur.",
      },
      {
        figure: "7 m",
        caption:
          "Andromeda, another plate, about seven meters away on the floor, on a slow walk toward ours.",
      },
      {
        figure: "A few billion years",
        caption:
          "When the plates meet. Around the same stretch of time, the Sun runs out of an easy core and becomes a red giant. The wedding and the retirement land in the same geological week.",
      },
    ],
  },
]

export type RegionId =
  | "you"
  | "orion"
  | "perseus"
  | "scutum"
  | "bar"
  | "center"
  | "halo"

export type GalaxyRegion = {
  id: RegionId
  label: string
  blurb: string
}

export const galaxyRegions: GalaxyRegion[] = [
  {
    id: "you",
    label: "You",
    blurb:
      "The Sun, in the Orion Spur, about 26,000 light-years from the center and a few dozen light-years north of the midplane. Halfway out is a good neighborhood: enough stars to trace a spiral, few enough that the nights are actually dark.",
  },
  {
    id: "orion",
    label: "Orion Spur",
    blurb:
      "Not a grand arm. A branch between the Sagittarius Arm and the Perseus Arm, and the one we are on. The Orion Nebula is a local landmark in it, about 1,350 light-years away. Next door, galactically, which is still a stupendous walk.",
  },
  {
    id: "perseus",
    label: "Perseus Arm",
    blurb:
      "One of the two major arms in the working picture, outward of the Sun. Spiral arms are traffic jams of gas and young stars more than they are fixed objects. Stars drift through them.",
  },
  {
    id: "scutum",
    label: "Scutum–Centaurus",
    blurb:
      "The other major arm, inward of us, richer in star-forming gas. The Sagittarius Arm is a lesser feature just inside the Sun’s orbit. Gaia has been revising this map, and the revision is not finished.",
  },
  {
    id: "bar",
    label: "The bar",
    blurb:
      "Old stars in a peanut-shaped bar several thousand light-years from end to end. It is why the Milky Way is filed as a barred spiral. From the outside, which we have never been, the bar would be the obvious feature and the arms a decoration.",
  },
  {
    id: "center",
    label: "Sagittarius A*",
    blurb:
      "A black hole of about 4.3 million solar masses. The bright ring assembled by the Event Horizon Telescope, released in 2022, is about 64 million kilometers across, smaller than the diameter of Mercury’s orbit. The hole itself is quieter than its reputation. Most of the time it is not being fed.",
  },
  {
    id: "halo",
    label: "The halo",
    blurb:
      "A sparse sphere of old stars, and beyond it a much larger halo of dark matter that we infer because the visible galaxy rotates too fast for the stars alone. That dark extent may reach a couple of million light-years. The plate in the other chapter is only the bright part.",
  },
]
