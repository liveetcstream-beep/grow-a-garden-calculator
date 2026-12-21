import type { Metadata } from "next";
import Link from "next/link";
import AdUnit from "@/components/AdUnit";

const guideTitle = "Grow a Garden Beginner's Guide: Crops, Mutations & Value";
const guideDesc =
  "New to Grow a Garden? Learn how crops, weight and mutations set value, price a fruit before you sell, and avoid bad trades. Free calculators.";
const guideUrl = "https://growagardencalcs.com/beginners-guide";

const guideFaqs = [
  {
    q: "How do I find out what my fruit is worth?",
    a: "Note its weight, growth variant and mutations, then enter them in the crop value calculator or mutation calculator. The formula is Base Value × weight² × variant × mutation bracket. Do this before selling anything unusual, because a mutated fruit can be worth thousands of times a plain one of the same weight.",
  },
  {
    q: "Is Shocked plus Frozen worth ×1,000?",
    a: "No. Environmental mutations add: 1 + 99 + 9 = ×109. The ×1,000 figure comes from multiplying ×100 by ×10, which the verified formula does not do. A growth variant can multiply that bracket further, so Golden + Shocked + Frozen comes to ×2,180.",
  },
  {
    q: "Can a fruit be both Golden and Rainbow?",
    a: "No. A fruit carries only one growth variant at a time, so Golden ×20 and Rainbow ×50 can never be on the same fruit. If someone offers a “Golden Rainbow” fruit, assume a mistake or a misleading claim, and check its actual stats before trading anything.",
  },
  {
    q: "Why did my fruit sell for so little?",
    a: "Check four things: the fruit’s actual weight, because value rises with weight squared; whether you added mutations instead of multiplying them; whether your multipliers predate a patch; and whether the fruit has one growth variant. Light fruit sells cheap, and most surprises come from forgetting to price a stack.",
  },
  {
    q: "Is a heavier fruit always worth more?",
    a: "With the same variant and mutations, yes. Weight is squared, so a 3 kg Carrot is worth 10 × 9 = 90 before variants and mutations, while three 1 kg Carrots total 30. One heavy fruit usually beats several light ones, which is why weight deserves a quick check before every sale.",
  },
  {
    q: "How many crops, pets and mutations are there?",
    a: "Our data covers 99 crops, 59 pets and 173 mutations. The value list shows crop base values, the pet calculator covers all pets, and the mutation guide lists every mutation. These counts reflect our current data, and new content in later updates may change them.",
  },
  {
    q: "Is there an official Grow a Garden formula?",
    a: "No. Roblox and the developers never published one. The formula in this guide comes from the Fandom wiki, which is the best available community reference but not an official source. We cross-checked it against other calculators, but results are estimates and can change when the game updates.",
  },
  {
    q: "Does the Pollinated mutation still give ×11?",
    a: "No. The May 2, 2026 Bizzy Bee update patched Pollinated from ×11 to ×3. Older guides and calculators that still show ×11 are out of date. It is a good reminder to check the last-updated date on any multiplier list before pricing a fruit or a trade.",
  },
  {
    q: "Can I use Grow a Garden 2 numbers here?",
    a: "No. Grow a Garden 2 (GAG2) is a separate game, so its multipliers and values must never be mixed with the original game’s. Everything in this guide applies to the original Grow a Garden only. For GAG2, use the dedicated pages on this site instead.",
  },
];

const guideFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: guideFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const metadata: Metadata = {
  title: guideTitle,
  description: guideDesc,
  keywords: [
    "grow a garden beginner guide",
    "how to play grow a garden",
    "grow a garden tips",
    "grow a garden sheckles",
    "grow a garden mutations beginner",
    "gag beginner guide",
  ],
  alternates: { canonical: "/beginners-guide" },
  openGraph: {
    title: guideTitle,
    description: guideDesc,
    url: guideUrl,
    siteName: "Grow A Garden Calculator",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: guideTitle,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: guideTitle,
    description: guideDesc,
    images: ["/og-image.png"],
  },
};

const variantRows: [string, string, string][] = [
  ["Normal", "×1", "The default"],
  ["Silver", "×5", "One variant per fruit"],
  ["Golden", "×20", "Never together with Rainbow"],
  ["Rainbow", "×50", "Never together with Golden"],
];

const environmentalRows: [string, string, string][] = [
  ["Goldsparkle", "×500", "499"],
  ["Astral", "×365", "364"],
  ["Cosmic", "×240", "239"],
  ["Disco", "×125", "124"],
  ["Celestial", "×120", "119"],
  ["Shocked", "×100", "99"],
  ["Fractured", "×92", "91"],
  ["Aurora", "×90", "89"],
  ["Frozen", "×10", "9"],
  ["Rot", "×8", "7"],
  ["Pollinated", "×3", "2"],
];

const workedExampleRows: [string, string, string][] = [
  ["Plain Carrot, 1 kg", "10 × 1", "10"],
  ["Plain Carrot, 3 kg", "10 × 9", "90"],
  ["Shocked + Frozen Carrot, 1 kg", "10 × 109", "1,090"],
  ["Golden + Shocked + Frozen Carrot, 1 kg", "10 × 2,180", "21,800"],
  ["Plain Mango, 1 kg", "350 × 1", "350"],
  ["Rainbow + Fractured Mango, 1 kg", "350 × 4,600", "1,610,000"],
  ["Five Rainbow + Fractured Mangoes, 1 kg each", "5 × 1,610,000", "8,050,000"],
  ["Rainbow + Shocked + Fractured Mango, 1 kg", "350 × 9,550", "3,342,500"],
  ["Rainbow + Fractured Mango, 3 kg", "350 × 9 × 4,600", "14,490,000"],
];

export default function BeginnersGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideFaqSchema) }}
      />
      <div className="text-center mb-10">
        <h1
          className="text-3xl sm:text-4xl font-extrabold mb-3"
          style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
        >
          🌱 Grow a Garden Beginner&apos;s Guide: How to Play, Value Your Crops and Avoid Costly
          Mistakes
        </h1>
        <p className="text-sm max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
          By the GrowAGardenCalcs editorial team · Last updated: 29 November 2026
        </p>
        <p className="text-sm max-w-3xl mx-auto leading-relaxed mt-2" style={{ color: "var(--muted)" }}>
          This is a fan-made guide. growagardencalcs.com is not affiliated with Roblox or the
          developers of Grow a Garden.
        </p>
        <div
          className="max-w-3xl mx-auto mt-6 p-4 rounded-2xl border text-left"
          style={{ borderColor: "var(--glass-border)", background: "var(--surface-1)" }}
        >
          <p className="text-sm leading-relaxed" style={{ color: "var(--foreground)" }}>
            <strong>Quick answer:</strong> In Grow a Garden you buy seeds, plant them in your
            garden plots, harvest the fruit and sell it for Sheckles. A fruit&apos;s price is Base
            Value × weight² × growth variant × mutation bracket. Check every fruit&apos;s weight
            and mutations before you sell, because a mutated fruit can be worth thousands of times
            a plain one.
          </p>
        </div>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Almost every new player makes the same first mistake. You harvest a fruit that looks
          different from the rest, with a glow or an odd colour, and you sell it for the same price
          as everything else. Later you learn what it was worth, and it hurts.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Learning how to play Grow a Garden well is mostly learning how value works. The game is
          simple on the surface: plant, wait, harvest, sell. Underneath it sits a pricing system
          with weight, growth variants and stacking mutations. Once you understand that system, you
          stop guessing and start deciding.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          This guide takes you from your first seed to your first fair trade. It covers how the
          game loop works, how to handle your first harvest, how crop value is calculated, what
          mutations really do, how pets and trading fit in, and how to earn Sheckles faster. We
          also correct the myths that cost beginners the most, like the &ldquo;×1,000 stack&rdquo;
          and the idea that Golden and Rainbow can combine.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Everything here applies to the original Grow a Garden only. Grow a Garden 2 (GAG2) is a
          separate game, and its numbers must never be mixed with these.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How does Grow a Garden work?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Grow a Garden is a Roblox farming game built on one loop: buy seeds, plant them in your
          garden plots, wait for the crops to grow, harvest the fruit and sell it for Sheckles.
          Each fruit has its own weight, growth variant and mutations, and those decide what it
          sells for.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Sheckles are the in-game currency. You spend them on seeds and other items, and you earn
          them by selling fruit. Then you reinvest, buying better seeds, upgrades and pets, and the
          loop repeats with higher stakes.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Four things drive almost everything else in the game:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li><strong>Crops:</strong> the site tracks 99 of them, each with its own base value.</li>
          <li><strong>Weight:</strong> each harvested fruit has a weight, and weight is squared in the price.</li>
          <li><strong>Mutations:</strong> special effects that raise a fruit&apos;s value, 173 of them in our data.</li>
          <li><strong>Pets:</strong> 59 in total. They can help with mutations and are valuable in their own right.</li>
        </ul>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          You can also trade with other players. That is where understanding value pays off most,
          because it is where careless players lose the most.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What should you do with your first harvest?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Before selling, check three things on every fruit: its weight, its growth variant and any
          mutations. Then price it with a calculator. Most beginner losses happen in the few
          seconds between harvesting a mutated fruit and selling it at the plain price. Looking
          first costs nothing and can save millions of Sheckles on a rare fruit.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Here is a simple routine you can follow from your very first harvest:
        </p>
        <ol className="text-sm leading-relaxed space-y-2 list-decimal pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li>Buy seeds. Start with whichever crop you can afford. This guide does not quote seed prices, because they change.</li>
          <li>Plant in your garden plots. Place seeds in your plots and give them time to grow.</li>
          <li>Harvest the fruit. Collect the fruit when it is ready.</li>
          <li>Inspect each fruit. Note its weight, its growth variant (Normal, Silver, Golden or Rainbow) and any mutations.</li>
          <li>Price anything unusual. Plain fruit is simple to sell. Anything with a variant or a mutation deserves a quick calculation first.</li>
          <li>Decide: sell, keep or trade. A fruit with high value may be worth more as a trade item than as a quick sale.</li>
          <li>Reinvest. Put your Sheckles into more seeds, better crops or pets.</li>
        </ol>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Step five is the one that separates beginners who stay poor from beginners who grow
          quickly. It takes ten seconds with the{" "}
          <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            crop value calculator
          </Link>
          , and it prevents the most expensive mistake in the game.
        </p>
      </div>

      <AdUnit slot="responsive" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How is a crop&apos;s value calculated?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A crop&apos;s value is Base Value × weight multiplier × growth variant × mutation bracket,
          rounded. On this site base values are set at 1 kg, so the weight multiplier is weight
          squared. Roblox never published an official formula, so this version comes from the
          Fandom wiki and is best treated as a reliable estimate.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          In full:
        </p>
        <p className="text-sm leading-relaxed mb-4 font-semibold" style={{ color: "var(--foreground)" }}>
          Total Price = round(Base Value × Weight Multiplier × Variant Multiplier × Mutation
          Multiplier)
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Here is what each part means:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li><strong>Base Value:</strong> the crop&apos;s starting price. A Carrot is 10 Sheckles and a Mango is 350 at 1 kg.</li>
          <li><strong>Weight Multiplier:</strong> how much the fruit&apos;s weight adds. Here, it is weight squared.</li>
          <li><strong>Variant Multiplier:</strong> the growth variant: ×1, ×5, ×20 or ×50.</li>
          <li><strong>Mutation Multiplier:</strong> the environmental bracket, explained in the next section.</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The wiki&apos;s own version divides by each crop&apos;s base weight and never lets the
          ratio drop below 0.95. This site defines base values at 1 kg and simplifies to weight
          squared. For heavier fruit, the two agree.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          You can look up the base value of any crop on the{" "}
          <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
            value list
          </Link>
          , and the{" "}
          <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            crop value calculator
          </Link>{" "}
          does the full multiplication for you. A friend boost, an extra multiplier on sale value,
          and a quantity field are also built into it.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Why does weight matter so much?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Weight is squared, so value climbs faster than size. A 3 kg Carrot is worth 10 × 9 = 90
          Sheckles before variants and mutations, while three 1 kg Carrots total only 30. One heavy
          fruit usually beats several light ones, which is why light fruit sells cheap.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          That is the second most common beginner surprise. A small fruit is not just worth a
          little less than a big one. It sits on the flat part of a curve that climbs steeply. A 2
          kg Carrot is worth 40 and a 3 kg Carrot 90, because the weight multiplier is ×4 and ×9.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          What is the friend boost?
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Friend boost is an extra multiplier on a crop&apos;s sale value. The crop value calculator
          has a field for it, so your estimate can match your server. This site does not publish
          boost percentages, so read the number in the game and enter it yourself.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What are mutations in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Mutations are special effects that raise a fruit&apos;s price. There are two kinds:
          growth variants (Normal, Silver, Golden, Rainbow), of which a fruit has only one, and
          environmental mutations such as Shocked or Frozen, which add together in a bracket. The
          site tracks 173 mutations in total.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          The growth variants
        </h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Growth variant</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Multiplier</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Key detail</th>
              </tr>
            </thead>
            <tbody>
              {variantRows.map((row) => (
                <tr key={row[0]} style={{ borderBottom: "1px solid var(--glass-border)" }}>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[0]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[1]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Can Golden and Rainbow stack?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          No. A fruit carries only one growth variant, so Golden ×20 and Rainbow ×50 can never
          share a fruit. Anyone claiming a Golden Rainbow fruit, or a ×1,000 total built from the
          two, is mistaken or trying to mislead you. Silver, Golden and Rainbow are alternatives,
          not layers.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Do mutations multiply or add?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Environmental mutations add; they do not multiply. Subtract one from each multiplier,
          sum the results, add one, and use that bracket. Shocked ×100 and Frozen ×10 give 1 + 99
          + 9 = ×109, not ×1,000. Growth variants then multiply the bracket, which is where very
          large totals come from.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          This is the ×1,000 myth. It comes from multiplying ×100 by ×10, which the verified
          formula does not do. If you believe it, you will overprice every stacked fruit by nearly
          ten times. If someone else believes it, they may try to sell you one at that price.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          The environmental mutations you will meet most
        </h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Mutation</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Multiplier</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Bonus added to the bracket</th>
              </tr>
            </thead>
            <tbody>
              {environmentalRows.map((row) => (
                <tr key={row[0]} style={{ borderBottom: "1px solid var(--glass-border)" }}>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[0]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[1]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Goldsparkle is the strongest single mutation in our data. Pollinated is much weaker now
          than older guides claim, because it was patched from ×11 to ×3 in the May 2, 2026 Bizzy
          Bee update. The{" "}
          <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation guide
          </Link>{" "}
          lists all 173.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          How do you get mutations?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Mutations arrive through weather events such as thunderstorms, Aurora Borealis and meteor
          showers, mutation sprays like the Golden Spray and Rainbow Spray, pet abilities, and
          combination chains where two mutations merge into a stronger one. Keep crops you want
          mutated in your plots when an event starts.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Three combination chains are verified:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li>Wet + Chilled → Frozen</li>
          <li>Aurora + Celestial → Cosmic</li>
          <li>Glitched + Plasma → Fractured</li>
        </ul>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          We do not publish event schedules or drop rates, because we cannot verify them and they
          change.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Worked examples
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          These use the verified multipliers and the 1 kg base convention.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Fruit</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Calculation</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Value in Sheckles</th>
              </tr>
            </thead>
            <tbody>
              {workedExampleRows.map((row) => (
                <tr key={row[0]} style={{ borderBottom: "1px solid var(--glass-border)" }}>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[0]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[1]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The stacked totals come from simple steps. Golden + Shocked + Frozen is 20 × 109 =
          ×2,180. Rainbow + Fractured is 50 × 92 = ×4,600. For Rainbow + Shocked + Fractured, the
          bracket is 1 + 99 + 91 = 191, and 50 × 191 = ×9,550.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Look at the Mango rows. One fruit is worth 1,610,000 Sheckles, and a plain Mango is
          worth 350. They can look almost the same in a trade window. That is why you check before
          you sell.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do pets work, and how is pet value decided?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The site tracks 59 pets. A pet&apos;s value depends on its weight, age and ability. The{" "}
          <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            pet calculator
          </Link>{" "}
          gives a baseline estimate, but no formula fully captures ability or demand, so compare
          against similar pets before you buy or trade one.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          As a beginner, you do not need to master pets on day one. Two habits are enough:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li><strong>Compare like with like.</strong> A heavier, older pet of the same name is generally worth more than a lighter, younger one. Overpaying for a light pet is a common beginner trade mistake.</li>
          <li><strong>Treat ability as a variable.</strong> Pet abilities can matter, including as a source of mutations. We do not publish specific ability details, because we cannot verify them and they can change with patches.</li>
        </ul>
      </div>

      <AdUnit slot="vertical" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you trade fairly in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Price every item on both sides, add up each side in Sheckles, and compare. Crops use the
          full formula; pets use weight, age and ability. The{" "}
          <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            trade calculator
          </Link>{" "}
          returns Win, Fair or Lose. Formula value is a baseline, and player demand can move real
          prices above or below it.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The most expensive first trade looks like this:
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>You give</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>You get</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Verdict</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-2 px-3" style={{ color: "var(--muted)" }}>1 Rainbow + Fractured Mango, 1 kg = 1,610,000</td>
                <td className="py-2 px-3" style={{ color: "var(--muted)" }}>3 plain Mangoes, 1 kg = 1,050</td>
                <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>Lose, by a huge margin</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Appearance misleads in trades. Always price the actual stats, not the look.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          What are the red flags of a bad trade?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Red flags include rushing you, refusing to let you check values, quoting a ×1,000 stack,
          claiming Golden and Rainbow on one fruit, changing the offer at the last second, and
          prices that look too good. Any one of them is a reason to pause. You can always say no
          and walk away.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A short routine prevents most regret:
        </p>
        <ol className="text-sm leading-relaxed space-y-2 list-decimal pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li>Slow down.</li>
          <li>Record weight, variant and mutations for every crop, and weight, age and ability for every pet.</li>
          <li>Run each item through the right calculator.</li>
          <li>Total both sides in the trade calculator.</li>
          <li>Re-check the final offer on screen before you confirm.</li>
        </ol>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          If the other player will not wait while you do this, that tells you what you need to
          know. For the full method, read our companion guide on{" "}
          <Link href="/trading-guide" className="text-[var(--primary)] hover:underline font-semibold">
            fair trading
          </Link>
          .
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you earn Sheckles faster?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Grow heavy fruit, aim for high-multiplier mutations, and never sell a mutated crop
          without pricing it first. Because weight is squared and mutations add into a bracket, a
          few heavy, well-mutated fruits out-earn many light plain ones. Use the{" "}
          <Link href="/seed-profit" className="text-[var(--primary)] hover:underline font-semibold">
            seed profit calculator
          </Link>{" "}
          to compare crops before you spend.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A few habits compound over time:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li><strong>Price before you sell.</strong> This single habit protects your best fruit.</li>
          <li><strong>Favour weight.</strong> A heavy fruit of a cheaper crop can beat a light fruit of a better one. Check both with the calculator.</li>
          <li><strong>Time your mutations.</strong> Weather events are the main natural source, so keep the crops you want mutated in your plots when one starts.</li>
          <li><strong>Use sprays and sprinklers thoughtfully.</strong> The Golden Spray and Rainbow Spray target growth variants. Some sprinklers apply specific mutations, such as the Haunted Sprinkler, which gives the ×4 Haunted mutation to crops during the Halloween event.</li>
          <li><strong>Think about trading, not just selling.</strong> A highly mutated fruit may be worth more as a trade item than as a quick sale.</li>
          <li><strong>Reinvest.</strong> Put Sheckles back into seeds and pets that improve your next harvest.</li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What are the most common beginner mistakes?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The most common mistakes are selling a mutated fruit at plain price, multiplying
          mutations instead of adding them, believing Golden and Rainbow can stack, ignoring
          weight, overpaying for a light pet, trusting a stranger&apos;s claimed value and using
          multipliers from before a patch. Each can cost a fortune on a rare fruit.
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li><strong>Selling a mutated fruit at plain price.</strong> One Rainbow + Fractured Mango equals 4,600 plain Mangoes of the same weight.</li>
          <li><strong>Multiplying instead of adding.</strong> Shocked and Frozen make ×109, not ×1,000.</li>
          <li><strong>Stacking variants.</strong> Golden and Rainbow can never be on the same fruit.</li>
          <li><strong>Ignoring weight.</strong> Light fruit sits on the flat end of a squared curve.</li>
          <li><strong>Overpaying for a light pet.</strong> Compare weight and age, not just the name.</li>
          <li><strong>Trusting a claimed value.</strong> Check it yourself, every time.</li>
          <li><strong>Using stale multipliers.</strong> Pollinated was ×11 before it became ×3.</li>
          <li><strong>Mixing games.</strong> GAG2 numbers do not belong in a Grow a Garden calculation.</li>
          <li><strong>Treating any calculator as official.</strong> None are, including this one.</li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which calculators should beginners use?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Start with the{" "}
          <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            crop value calculator
          </Link>{" "}
          for single fruit, then the{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>
          , the{" "}
          <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            pet calculator
          </Link>{" "}
          and the{" "}
          <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            trade calculator
          </Link>
          . The{" "}
          <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
            value list
          </Link>{" "}
          gives base numbers, and the{" "}
          <Link href="/reverse-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            reverse calculator
          </Link>{" "}
          works backward from a price. Any GAG calculator is only as good as the stats you enter
          into it.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The full toolkit on growagardencalcs.com:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>
            <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Crop value calculator
            </Link>{" "}
            — base value, weight, variant, mutations, friend boost and quantity.
          </li>
          <li>
            <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Mutation calculator
            </Link>{" "}
            — test a stack before you commit.
          </li>
          <li>
            <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Pet calculator
            </Link>{" "}
            — estimates value from weight, age and ability for all 59 pets.
          </li>
          <li>
            <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Trade calculator
            </Link>{" "}
            — compares both sides and returns Win, Fair or Lose.
          </li>
          <li>
            <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
              Value list
            </Link>{" "}
            — base values for all 99 crops.
          </li>
          <li>
            <Link href="/seed-profit" className="text-[var(--primary)] hover:underline font-semibold">
              Seed profit calculator
            </Link>{" "}
            — compare crops before you buy seeds.
          </li>
          <li>
            <Link href="/reverse-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Reverse calculator
            </Link>{" "}
            — work backward from a quoted price.
          </li>
          <li>
            <Link href="/seed-combiner" className="text-[var(--primary)] hover:underline font-semibold">
              Seed combiner
            </Link>{" "}
            — plan seed combinations.
          </li>
          <li>
            <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Mutation guide
            </Link>{" "}
            and{" "}
            <Link href="/mutation-stacking-guide" className="text-[var(--primary)] hover:underline font-semibold">
              mutation stacking guide
            </Link>{" "}
            — deeper reference for all 173 mutations and how they combine.
          </li>
          <li>
            <Link href="/trading-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Fair trading guide
            </Link>{" "}
            — how to price both sides of any trade and avoid bad deals.
          </li>
          <li>
            <Link href="/best-mutations-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Best mutations guide
            </Link>{" "}
            — every mutation ranked by multiplier, from Goldsparkle ×500 to Rot ×8.
          </li>
        </ul>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          A good first habit: after every harvest, run your best fruit through the grow a garden
          calculator before you decide what to do with it.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which updates and events matter to beginners?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The best-documented change is Pollinated, patched from ×11 to ×3 in the May 2, 2026
          Bizzy Bee update. The Fairy update and the Ghoul Garden Halloween event also changed the
          game, and events can add temporary mutations such as Haunted ×4. Always check a
          guide&apos;s last-updated date.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Patches are the reason stale numbers are dangerous. If a guide or calculator still shows
          Pollinated at ×11, it predates the Bizzy Bee update, and its other numbers deserve a
          second look. We deliberately do not publish event dates, because they change and we
          cannot verify them in advance.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Are there redeem codes?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Roblox games often offer redeem codes, and they change frequently, so any list goes stale
          quickly. This guide lists none. Check the site&apos;s wiki codes page for what is
          currently tracked, and confirm any code in the game. Grow a Garden 2 codes belong to a
          separate game.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Is Grow a Garden 2 the same game?
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          No. Grow a Garden 2 (GAG2) is a separate game, so its numbers must never be mixed with
          the original game&apos;s. Everything in this guide applies to the original Grow a Garden
          only; use the dedicated GAG2 pages on this site for the second game.
        </p>
      </div>

      <AdUnit slot="banner" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How were these numbers verified, and what are the limits?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Multipliers and the formula were checked against the Fandom wiki and cross-checked with
          other community calculators. No official formula exists, so the wiki is the best
          available authority, not an official source. Values can change with any patch, so treat
          results as a reliable baseline.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Methodology.</strong> We compared the formula and each multiplier with the live
          Fandom wiki, then cross-checked results against other calculators. Where we could not
          verify a figure, we left it out. That is why this guide contains no seed prices, no XP
          thresholds, no drop rates, no event dates and no redeem codes.
        </p>
        <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--muted)" }}>
          Limits you should know about.
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>The game can change at any time, and a patch can invalidate a multiplier. Pollinated is the proof.</li>
          <li>Pet value includes ability and demand, which no formula fully captures.</li>
          <li>This site simplifies weight to weight squared because base values are set at 1 kg.</li>
          <li>Formula value is a baseline. Real trades depend on what two players agree to.</li>
          <li>This is a fan-made site, not affiliated with Roblox or the game&apos;s developers.</li>
        </ul>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          If a number no longer matches the live game, trust the game and let us know.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {guideFaqs.map((f) => (
            <div key={f.q}>
              <h3 className="font-bold text-sm mb-1" style={{ color: "var(--foreground)" }}>
                {f.q}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
