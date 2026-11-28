import type { Metadata } from "next";
import { Chapter } from "@/components/chapter";

export const metadata: Metadata = {
  title: "A footnote",
  description:
    "A short, public-record sketch of Elon Musk’s life, written for amusement beside a field guide to the stars.",
};

const timeline = [
  {
    when: "1971",
    text: "Born Elon Reeve Musk in Pretoria, 28 June. Mother Maye, a model and dietitian, Canadian-born. Father Errol, an engineer.",
  },
  {
    when: "1979",
    text: "Parents already divorced, he chooses to live with his father because that house has an encyclopedia and a computer. He later calls the choice a mistake and becomes estranged.",
  },
  {
    when: "1983",
    text: "At twelve, sells a BASIC game called Blastar to a magazine for about five hundred dollars.",
  },
  {
    when: "1989",
    text: "Leaves South Africa at seventeen, partly to avoid conscription under apartheid. Odd jobs in Canada, including a farm and a lumber-mill boiler room, then Queen’s University.",
  },
  {
    when: "1997",
    text: "Penn awards the degrees he had finished coursework for in 1995: physics, and economics from Wharton. He had been admitted to a materials-science doctorate at Stanford and did not enroll.",
  },
  {
    when: "1999",
    text: "Compaq buys Zip2, the city-guide company he started with his brother Kimbal. His share is about twenty-two million dollars. He founds X.com the same year.",
  },
  {
    when: "2000",
    text: "Marries Justine Wilson, whom he met at Queen’s. The board of the merged X.com / PayPal company removes him as chief executive.",
  },
  {
    when: "2002",
    text: "eBay buys PayPal. He receives about a hundred and seventy-six million dollars. He becomes a U.S. citizen and founds SpaceX. The first child of the marriage, Nevada, dies of sudden infant death syndrome at ten weeks.",
  },
  {
    when: "2004",
    text: "Leads the early investment in Tesla, which Martin Eberhard and Marc Tarpenning had founded the year before.",
  },
  {
    when: "2008",
    text: "Divorces Justine. Becomes Tesla’s chief executive. SpaceX reaches orbit on the fourth attempt, after three failures that nearly ended the company.",
  },
  {
    when: "2010–16",
    text: "Marries the actress Talulah Riley at Dornoch Cathedral, divorces her, marries her again, and divorces her again.",
  },
  {
    when: "2018",
    text: "Puts a red Tesla Roadster on the first Falcon Heavy test flight, with a spacesuited mannequin and David Bowie on the stereo. A post claiming funding was secured to take Tesla private ends in an SEC settlement.",
  },
  {
    when: "2019–20",
    text: "Releases a rap track, “RIP Harambe,” and then an electronic track, “Don’t Doubt Ur Vibe,” under his own vocals. The second is about as necessary as the first.",
  },
  {
    when: "2021",
    text: "Hosting Saturday Night Live, he says he has Asperger’s syndrome. He offers it as context for a manner people experience as abrupt. By the end of the year he is describing himself as single.",
  },
  {
    when: "2022",
    text: "Buys Twitter for about forty-four billion dollars. A son with the musician Grimes is registered as X, middle name Æ A-Xii, because California would not accept the digits in the name as first announced. He says it is pronounced like the letter X, then Ash, then A-Twelve.",
  },
  {
    when: "2023",
    text: "Renames Twitter to X. He had bought the old X.com domain back in 2017 because he missed it.",
  },
  {
    when: "2025–26",
    text: "The public family count sits at fourteen children, including the one who died. In July 2026 he was still describing Shivon Zilis, with whom he has four children, as his partner. The form changes often enough that this page refuses to guess past that.",
  },
];

export default function FootnotePage() {
  return (
    <Chapter
      plate="Plate 05 · Annex, not science"
      title="Local resident announces intention to leave."
      lede="The Milky Way does not have a press office. If it did, it would not have heard of Elon Reeve Musk. He is one primate on the Orion Spur, born in Pretoria on 28 June 1971, and he has spent the public part of his life trying to make “leave the planet” sound like a logistics problem."
    >
      <div className="rounded-[1.4rem] border border-brass/30 bg-primary/10 px-5 py-4 text-sm leading-6 text-foreground/90 md:px-6">
        This annex is a sketch from the public record, written because a star guide that pretended the loudest departure announcement on Earth was not happening would be a worse guide. It is for amusement. It is not a biography, not a verdict, and not a roster of his children. Where a story is disputed, the page says so. The political argument of the last few years is acknowledged once and left to the news.
      </div>

      <div className="mt-14 grid items-start gap-14 lg:grid-cols-[minmax(0,42rem)_minmax(16rem,20rem)]">
        <div className="max-w-2xl space-y-14 text-base leading-7 text-foreground/90 md:text-[1.05rem] md:leading-8">
          <section>
            <h2 className="font-heading text-3xl tracking-tight text-paper md:text-4xl">
              The house with the encyclopedia
            </h2>
            <p className="mt-5">
              He has a younger brother, Kimbal, and a younger sister, Tosca. After the divorce he picked the parent with the reference set and the machine, which is the most revealing domestic decision a future industrialist can make at nine, and one he has said he regrets. He was bullied badly enough, in one incident, to be hospitalized. He has described a wilderness school as something closer to a barracks than a campus. The childhood in the public telling is books, isolation, and a computer, not a pastoral.
            </p>
            <p className="mt-5">
              The books he credits are the ones a star guide would have guessed: <em>The Lord of the Rings</em>, Asimov’s <em>Foundation</em>, and <em>The Hitchhiker’s Guide to the Galaxy</em>. At ten he taught himself to program from a VIC-20 manual. At twelve he sold Blastar. The price, about five hundred dollars, matters less than the habit: science fiction treated as a product requirement.
            </p>
            <p className="mt-5">
              He and his father have both, at times, described family money that involved emeralds. The precise arrangement has been told more than one way. It is not the fortune that funded the rockets. PayPal was.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-paper md:text-4xl">
              The fortune that bought the hobby
            </h2>
            <p className="mt-5">
              At Queen’s, and then at Penn, he studied physics and economics. The university awarded the degrees in 1997. He has said 1995, which is when he finished the coursework and left for the web boom. Stanford had admitted him and he never started. He has said he applied to Netscape and never heard back. The origin story prefers the version in which the internet was urgent and the doctorate could wait. Both can be true.
            </p>
            <p className="mt-5">
              Zip2, with Kimbal and Greg Kouri, sold online city guides to newspapers. To impress investors he once built a large plastic cabinet around an ordinary computer, so the machine would look like a small supercomputer. He slept in the office and showered at the YMCA. Compaq bought the company in 1999. His cut was about twenty-two million dollars, which is a life-changing sum and, as it turned out, a down payment.
            </p>
            <p className="mt-5">
              X.com followed, an online bank with the name he has been trying to give things ever since. It merged with Confinity, whose money-transfer product, PayPal, was the one people actually used. The board removed him. When eBay bought PayPal in 2002 he left with about a hundred and seventy-six million dollars. He has described the ouster as a wound. He used the money anyway.
            </p>
            <p className="mt-5">
              In 2001 he tried to buy surplus Russian missiles, the idea being a small greenhouse flung toward Mars. He came home without missiles and founded SpaceX the next year, putting about a hundred million dollars of the PayPal money into it. He has said he would like to die on Mars, with the caveat that the landing should be survivable. The joke works because the ambition is sincere and the phrasing is a product demo.
            </p>
            <p className="mt-5">
              Tesla is the chapter people compress. Martin Eberhard and Marc Tarpenning founded the company in 2003. Musk led the 2004 investment, became chairman, then chief executive in 2008, and a lawsuit settlement later allowed him to be called a co-founder, along with several others. The cars are his era. The founding paperwork is more crowded than the myth.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-paper md:text-4xl">
              The domestic record, which is also public
            </h2>
            <p className="mt-5">
              He married the writer Justine Wilson in 2000. They had six children. The first, Nevada, died at ten weeks. That fact is on the timeline and is not a story this page tells. Five children followed, twins and then triplets, and the marriage ended in 2008, publicly and unhappily, which is as much detail as a star guide needs.
            </p>
            <p className="mt-5">
              Talulah Riley came next: a wedding at Dornoch Cathedral in Scotland, a divorce, a remarriage, and a second divorce final in 2016. Some people revise a document. He resubmitted the whole union. A brief relationship with the actress Amber Heard followed.
            </p>
            <p className="mt-5">
              The relationship with the musician Grimes, Claire Boucher, produced three children and a naming crisis, then ended. The eldest was announced to the internet under a string California would not print in full. The birth certificate carries the first name X, the middle name Æ A-Xii, and the surname Musk. He has given the pronunciation as the letter X, then Ash, then A-Twelve. The other names in that branch of the family are similarly spacecraft-adjacent, and this page is not going to line them up. Children are not a bit.
            </p>
            <p className="mt-5">
              He has four children with Shivon Zilis, an executive at Neuralink, and in July 2026 he was still publicly calling her his partner. Fourteen children are in the public record, counting the one who died. He has talked about the size of the family as a kind of duty, tied to a fear that the species is not having enough children. A 2025 <span className="italic">Wall Street Journal</span> report said people close to him believe the true number is higher. No number is printed here as final. Partnership status in this household changes in public faster than a catalog can be typeset.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-paper md:text-4xl">
              Hours, games, and a preference for the letter X
            </h2>
            <p className="mt-5">
              He has described work weeks of eighty to a hundred-plus hours, and he has slept on factory floors during production crises. The Zip2 version of the same habit was the couch and the YMCA. Whether the habit is wisdom is outside the scope of a star guide, which has its own long timescales and does not ship on Fridays.
            </p>
            <p className="mt-5">
              He plays a great deal — Quake, Diablo, Elden Ring, Polytopia — and has said the games recalibrate him. He once claimed a world-class ranking and later acknowledged account boosting, which is the practice of paying someone else to play. The admission is funnier than the claim, and more informative.
            </p>
            <p className="mt-5">
              There are also two songs. “RIP Harambe,” a rap, in 2019. “Don’t Doubt Ur Vibe,” electronic, with his own voice, in 2020. They exist. The galaxy has no comment, and neither does a careful person for longer than a sentence.
            </p>
            <p className="mt-5">
              The letter X is the personal tic that escaped into the corporate registry. A bank in 1999. A domain bought back in 2017 for sentimental value. A child. A social network, purchased in 2022 for about forty-four billion dollars and renamed the next year. The preference is stable even when the paperwork is not. A 2018 post claiming he had funding secured to take Tesla private ended in a settlement with the U.S. Securities and Exchange Commission and a stretch in which some of his posts about the company had to be reviewed. He has said he does not regret the post.
            </p>
            <p className="mt-5">
              On Saturday Night Live in 2021 he said he has Asperger’s syndrome, and that he had not been diagnosed as a child. It is a self-description. This page does not treat it as material.
            </p>
          </section>

          <section>
            <h2 className="font-heading text-3xl tracking-tight text-paper md:text-4xl">
              Why he is in a book about stars
            </h2>
            <p className="mt-5">
              Because the personal project and the public project are the same sentence. The greenhouse he could not launch with a purchased missile became a rocket company. For the first flight of the Falcon Heavy he put his own red Roadster on top, a mannequin named Starman buckled in, David Bowie playing. It is still on a long orbit around the Sun that crosses the path of Mars. Of all the personal effects in this footnote, it is the only one currently in interplanetary space.
            </p>
            <p className="mt-5">
              From 2024 on, the public diary is as much politics as engineering. He became one of the largest political donors in the United States and, from January to May 2025, a senior advisor in the Trump administration, then left and had a public falling-out with the president. In 2026 the financial press briefly described him as a trillionaire and then watched a large piece of that figure move with a stock. This guide does not track the number and does not try the political case. Both are being conducted, loudly, elsewhere.
            </p>
            <p className="mt-5">
              The Large Magellanic Cloud, a satellite galaxy in the catalog, can stand in the night sky over Pretoria and never rises over London. That is the only astronomical privilege of his birthplace, and it is a real one. The stars were fusing hydrogen before the city existed. They will still be doing it if the move to Mars is late.
            </p>
            <p className="mt-5 text-paper">
              The Milky Way has on the order of a hundred billion stars and no opinion. He would like a second planet. Both of these can be true, and only one of them is measurable from an observatory.
            </p>
          </section>
        </div>

        <aside className="rounded-[1.6rem] border border-border bg-card/70 p-5 lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.18em] text-brass">
            A short chronology
          </p>
          <ol className="mt-4 space-y-4">
            {timeline.map((item) => (
              <li key={item.when} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-3">
                <span className="font-mono text-[0.68rem] uppercase tracking-[0.08em] text-brass">
                  {item.when}
                </span>
                <span className="text-sm leading-6 text-foreground/90">{item.text}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </Chapter>
  );
}
