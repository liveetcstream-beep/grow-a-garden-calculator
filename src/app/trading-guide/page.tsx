import type { Metadata } from "next";
import Link from "next/link";
import AdUnit from "@/components/AdUnit";

const guideTitle = "Grow a Garden Trading Guide: Price Fair Trades";
const guideDesc =
  "Learn how to price both sides of any Grow a Garden trade, spot bad deals and use the Win, Fair or Lose checker. Verified numbers, worked examples.";
const guideUrl = "https://growagardencalcs.com/trading-guide";

const guideFaqs = [
  {
    q: "How do I know if a Grow a Garden trade is fair?",
    a: "Price every item on both sides with the right calculator, add up each side in Sheckles, and compare. The trade calculator does this and returns Win, Fair or Lose. Treat it as a baseline, because player demand can move real prices above or below formula value.",
  },
  {
    q: "Can a fruit be both Golden and Rainbow in a trade?",
    a: "No such fruit exists. A fruit carries only one growth variant, so Golden ×20 and Rainbow ×50 can never be on the same fruit. If someone offers or asks for a “Golden Rainbow” item, assume a mistake or a misleading claim and check the fruit’s actual stats before continuing.",
  },
  {
    q: "Is Shocked plus Frozen worth ×1,000?",
    a: "No. Environmental mutations add: 1 + 99 + 9 = ×109. The ×1,000 figure comes from multiplying ×100 by ×10, which the verified formula does not do. A growth variant can multiply that bracket further, for example Golden + Shocked + Frozen is ×2,180.",
  },
  {
    q: "How do I price a pet in a trade?",
    a: "Estimate it with the pet calculator using weight, age and ability, then compare it against what similar pets trade for. Value rises with weight and age, but no formula fully captures ability or demand, so treat the number as a starting estimate rather than a fixed price.",
  },
  {
    q: "Does friend boost change a trade’s value?",
    a: "Friend boost is an extra multiplier on a crop’s sale value, and the crop calculator has a field for it. When comparing two sides of a trade, price both without it so neither side is inflated. Check your in-game boost yourself, because this site does not publish boost percentages.",
  },
  {
    q: "What if the other player quotes a different multiplier?",
    a: "Ask which patch the number comes from. Multipliers can change: Pollinated went from ×11 to ×3 in the May 2, 2026 Bizzy Bee update. Compare against the live Fandom wiki and the site’s mutation guide, and do not trade on a claim you cannot check.",
  },
  {
    q: "Are Grow a Garden 2 values the same?",
    a: "No. Grow a Garden 2 (GAG2) is a separate game, so its numbers must never be mixed with the original game’s. Everything in this guide applies to the original Grow a Garden only. Use the dedicated GAG2 pages on this site for GAG2.",
  },
  {
    q: "Should I trade several light fruits for one heavy one?",
    a: "Only after pricing it. Weight is squared, so a 2 kg Rainbow + Fractured Mango equals four 1 kg ones at 6,440,000 Sheckles, while three 1 kg ones total 4,830,000. Run the numbers, because the heavy fruit is usually worth more than a pile of light ones.",
  },
  {
    q: "What does Lose mean on the trade calculator?",
    a: "Lose means the items you give have a higher formula total than the items you get. It is not an order to cancel, because demand can justify paying more, but it is a prompt to ask why. Check the totals and decide whether the extra cost is intentional.",
  },
  {
    q: "Is the trade calculator official?",
    a: "No. The trade calculator is a fan-made tool on a site not affiliated with Roblox or the developers. No official formula exists, so results rest on the Fandom wiki and cross-checked calculators. It estimates formula value and cannot see player demand or the live state of the game.",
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
    "grow a garden trading guide",
    "grow a garden fair trade",
    "grow a garden trade calculator",
    "grow a garden trade values",
    "gag trade checker",
    "grow a garden win fair lose",
  ],
  alternates: { canonical: "/trading-guide" },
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

const multiplierRows: [string, string, string][] = [
  ["Growth variant", "Normal", "×1"],
  ["Growth variant", "Silver", "×5"],
  ["Growth variant", "Golden", "×20"],
  ["Growth variant", "Rainbow", "×50"],
  ["Environmental", "Goldsparkle", "×500"],
  ["Environmental", "Astral", "×365"],
  ["Environmental", "Cosmic", "×240"],
  ["Environmental", "Disco", "×125"],
  ["Environmental", "Celestial", "×120"],
  ["Environmental", "Shocked", "×100"],
  ["Environmental", "Fractured", "×92"],
  ["Environmental", "Aurora", "×90"],
  ["Environmental", "Frozen", "×10"],
  ["Environmental", "Rot", "×8"],
  ["Environmental", "Pollinated", "×3"],
];

const tradeExampleRows: [string, string, string, string][] = [
  [
    "Mutated for plain",
    "1 Rainbow + Fractured Mango, 1 kg = 350 × 4,600 = 1,610,000",
    "3 plain Mangoes, 1 kg = 3 × 350 = 1,050",
    "Lose, by a huge margin",
  ],
  [
    "Bigger stack for smaller",
    "5 Rainbow + Fractured Mangoes = 8,050,000",
    "2 Rainbow + Shocked + Fractured Mangoes = 2 × 3,342,500 = 6,685,000",
    "Lose, by 1,365,000",
  ],
  [
    "Heavy for light",
    "3 kg plain Carrot = 10 × 9 = 90",
    "3 plain Carrots, 1 kg = 30",
    "Win, by 60",
  ],
  [
    "Weight equals count",
    "1 Rainbow + Fractured Mango, 2 kg = 6,440,000",
    "4 Rainbow + Fractured Mangoes, 1 kg = 6,440,000",
    "Fair, exactly equal",
  ],
  [
    "Variant vs bracket",
    "Golden + Shocked + Frozen Carrot, 1 kg = 10 × 2,180 = 21,800",
    "Shocked + Frozen Mango, 1 kg = 350 × 109 = 38,150",
    "Win, by 16,350",
  ],
];

const checklistRows: [string, string, string][] = [
  ["1", "Stop and slow down.", "Rushing is the most common way to lose a good fruit."],
  ["2", "Record weight, variant and mutations for every crop.", "The formula needs exact inputs."],
  ["3", "Record weight, age and ability for every pet.", "Pets depend on all three."],
  ["4", "Run crops through the crop or mutation calculator.", "Do not rely on memory."],
  ["5", "Run pets through the pet calculator.", "Get a baseline estimate."],
  ["6", "Total both sides in the trade calculator.", "See Win, Fair or Lose."],
  ["7", "Decide whether demand justifies any gap.", "The formula is a baseline."],
  ["8", "Re-check the final offer on screen.", "Catch last-second changes."],
  ["9", "Confirm only if you are comfortable.", "You can always say no."],
];

export default function TradingGuidePage() {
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
          🤝 Fair Trading in Grow a Garden: How to Price Both Sides, Avoid Bad Deals and Use the
          Trade Calculator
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
            <strong>Quick answer:</strong> A fair trade is one where both sides add up to roughly
            the same value in Sheckles. Price every crop with Base Value × weight² × growth variant
            × mutation bracket, estimate every pet from weight, age and ability, then compare the
            totals. Never trade on a number you cannot check.
          </p>
        </div>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Everyone who trades in Grow a Garden has seen the moment. A stranger offers a pile of
          plain-looking Mangoes for your one glowing fruit, and you cannot tell in two seconds
          whether you are being generous or being robbed. Maybe you have been rushed, or told
          &ldquo;it&apos;s a ×1,000 stack, trust me,&rdquo; or watched a mutated fruit leave your
          inventory for the price of a plain one.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          None of that has to happen. Trading in Roblox&apos;s Grow a Garden is a pricing problem,
          and pricing has a method. This guide shows that method: how to value a crop, how to value
          a pet, how the trade calculator&apos;s Win, Fair or Lose verdict works, what bad deals
          look like and how to walk away from them. It is the companion to our{" "}
          <Link href="/mutation-stacking-guide" className="text-[var(--primary)] hover:underline font-semibold">
            formula pillar article
          </Link>
          , which explains the mutation stacking formula behind every number here.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Everything below applies to the original Grow a Garden only. Grow a Garden 2 (GAG2) is a
          separate game, and its numbers must never be mixed with these.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How does trading work in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Trading in Grow a Garden is a player-to-player exchange of crops and pets. Each
          item&apos;s worth depends on its own stats: weight, growth variant and mutations for
          crops, weight, age and ability for pets. Because no official formula exists, you have to
          price both sides yourself before you agree.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          That last point matters more than any tip in this guide. Roblox and the game&apos;s
          developers never published a value formula. The best available reference is the Fandom
          wiki, which the community uses and which we verified live, but it is not an official
          source. Every number in a trade, including the ones on this page, is a well-checked
          estimate rather than a promise.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          The practical consequence is simple: nobody can tell you a fruit&apos;s value just by
          looking at it. A plain Mango and a mutated Mango can look almost the same in a trade
          window and be worth wildly different amounts. So you cannot trust your eyes, and you
          cannot trust a stranger&apos;s claim. You can trust arithmetic.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you price a crop trade step by step?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          To price a crop, multiply its base value by weight squared, then by its growth variant,
          then by the mutation bracket. The bracket is one plus the sum of each mutation&apos;s
          multiplier minus one. Do this for every crop on both sides, then add up each side&apos;s
          total in Sheckles.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          On this site, crop base values are defined at 1 kg. That is why the calculators use Base
          × weight². The wiki&apos;s own version divides by each crop&apos;s base weight and floors
          the ratio at 0.95, which agrees with our simplification for heavier fruit. Here is the
          full formula once more:
        </p>
        <p className="text-sm leading-relaxed mb-4 font-semibold" style={{ color: "var(--foreground)" }}>
          Total Price = round(Base Value × Weight Multiplier × Variant Multiplier × Mutation
          Multiplier)
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          The pricing steps
        </h3>
        <ol className="text-sm leading-relaxed space-y-2 list-decimal pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li>Find the base value. The value list has all 99 crops. A Carrot is 10 and a Mango is 350 at 1 kg.</li>
          <li>Apply weight. Square the weight in kilograms. A 2 kg crop is ×4, and a 3 kg crop is ×9.</li>
          <li>Identify the variant. One growth variant only: Normal ×1, Silver ×5, Golden ×20 or Rainbow ×50.</li>
          <li>Build the mutation bracket. Subtract one from each environmental multiplier, add the results together, add one.</li>
          <li>Multiply everything. Variant × bracket × weight multiplier × base value.</li>
          <li>Handle quantity. Multiply by the number of identical fruits.</li>
          <li>Leave the friend boost out when comparing. Price both sides without it so neither side is inflated. If you are actually selling for Sheckles, add your own in-game boost, which this site does not publish.</li>
        </ol>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Verified multipliers for pricing
        </h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Type</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Name</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Multiplier</th>
              </tr>
            </thead>
            <tbody>
              {multiplierRows.map((row) => (
                <tr key={row[1]} style={{ borderBottom: "1px solid var(--glass-border)" }}>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[0]}</td>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[1]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The site tracks 173 mutations in total, and these are the ones you will meet most often
          in trades. For the complete list, use the{" "}
          <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation guide
          </Link>
          .
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Why can a mutated fruit beat thousands of plain ones?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Variants multiply the price and environmental mutations add into a bracket that also
          multiplies it. A Rainbow + Fractured Mango at 1 kg is 350 × 4,600 = 1,610,000 Sheckles,
          while a plain 1 kg Mango is 350. That gap is why appearance misleads in trades.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Why does weight matter so much in a trade?
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Weight is squared, so value grows faster than size. A 3 kg Carrot is worth 10 × 9 = 90
          Sheckles before variants and mutations, while three 1 kg Carrots are worth 30 in total.
          In trades, a heavier fruit can beat a pile of lighter ones of the same total weight.
        </p>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          The same rule applies when the fruit is mutated. One 2 kg Rainbow + Fractured Mango is
          worth 350 × 4 × 4,600 = 6,440,000 Sheckles. That is exactly four 1 kg ones.
        </p>
      </div>

      <AdUnit slot="responsive" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you price a pet trade?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Pet value depends on weight, age and ability. The{" "}
          <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            pet calculator
          </Link>{" "}
          estimates it for all 59 pets, but no formula fully captures ability or demand. Price each
          pet with the calculator, then sanity-check it against what similar pets are actually
          trading for before you accept or offer.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Crops follow a formula you can run by hand. Pets are fuzzier, and we are upfront about
          that. We do not publish specific ability details, because we cannot verify them and they
          can change with patches.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          A method for pet trades
        </h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Step</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>What to do</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>1</td>
                <td className="py-2 px-3" style={{ color: "var(--muted)" }}>Write down each pet&apos;s name, weight and age.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>2</td>
                <td className="py-2 px-3" style={{ color: "var(--muted)" }}>Note its ability, and be honest about whether you know what it does.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>3</td>
                <td className="py-2 px-3" style={{ color: "var(--muted)" }}>Run it through the pet calculator for a baseline estimate.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>4</td>
                <td className="py-2 px-3" style={{ color: "var(--muted)" }}>Compare it with similar pets currently being offered.</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>5</td>
                <td className="py-2 px-3" style={{ color: "var(--muted)" }}>Decide whether the ability makes it worth more or less than the estimate.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          The most common pet mistake is overpaying for a light pet. A pet&apos;s weight and age
          are part of its value, so a lighter, younger pet with the same name is generally worth
          less than a heavier, older one. Always compare like with like: same pet, similar weight,
          similar age. If the seller will not tell you the stats, you cannot price the pet, and
          that is your answer.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How does the Win/Fair/Lose verdict work?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The{" "}
          <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            trade calculator
          </Link>{" "}
          totals the formula value of everything on each side and compares the two totals. It
          returns Win when you receive more, Fair when the sides are roughly balanced, and Lose
          when you give more. Fair means the two totals are within 10% of each other. It is a
          summary, so always read the underlying totals too.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Think of the verdict as a quick check, not a final ruling. A Win from your side means
          the formula says you are receiving more than you give. A Lose means the opposite. Fair
          means the formula sees the sides as close.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Two cautions keep the verdict honest. First, it measures formula value, which is a
          baseline. It cannot see demand, and a Lose might be a price you are happy to pay for
          something you want. Second, it is only as good as the inputs: wrong weight, wrong variant
          or a missing mutation gives a wrong verdict. Enter exactly what is on the item.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What does a fair or unfair trade look like?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A trade is fair when both sides&apos; formula totals are close, whatever the items look
          like. A mutated fruit can be worth thousands of plain ones, so appearance misleads.
          Compute each side, then compare. The examples below use verified multipliers and the
          site&apos;s 1 kg base convention.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Worked trade examples
        </h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Scenario</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>You give</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>You get</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Verdict from your side</th>
              </tr>
            </thead>
            <tbody>
              {tradeExampleRows.map((row) => (
                <tr key={row[0]} style={{ borderBottom: "1px solid var(--glass-border)" }}>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[0]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[1]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[2]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A few things to notice:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li>Row one is the classic bad deal. The mutated fruit is worth 1,610,000 Sheckles, and the plain Mangoes together are worth 1,050. No amount of &ldquo;but it&apos;s three of them&rdquo; changes that.</li>
          <li>Row two shows that more fruit does not mean more value. Two fruit with an extra Shocked mutation beat five without it. Rainbow + Shocked + Fractured has a bracket of 1 + 99 + 91 = 191 and a total of ×9,550.</li>
          <li>Row four is weight squared at work. Doubling the weight is the same as quadrupling the count.</li>
          <li>Row five shows that a Mango with a smaller stack can still beat a Carrot with a bigger one, because base value matters too.</li>
        </ul>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          How does a stale multiplier change a trade?
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          A stale multiplier can double an estimate or worse. Pollinated was patched from ×11 to
          ×3 in the May 2, 2026 Bizzy Bee update. A Mango with Rot and Pollinated at the current
          numbers is 350 × (1 + 7 + 2) = 3,500. With the old ×11 it would look like 350 × (1 + 7 +
          10) = 6,300.
        </p>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          If someone quotes a multiplier you do not recognize, ask where it comes from, and compare
          it with the live wiki and the{" "}
          <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation guide
          </Link>
          .
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What are the red flags of a bad trade, and how do you say no?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Red flags include rushing you, refusing to let you check values, quoting a ×1,000 stack,
          claiming Golden and Rainbow on one fruit, changing the offer at the last second, and
          prices that look too good. Any one is a reason to pause. You can always say no and walk
          away.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          We deliberately keep this advice general. Every player&apos;s experience differs, and we
          do not want to invent stories. The patterns, though, are consistent:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li><strong>Pressure.</strong> &ldquo;Hurry, it&apos;s leaving&rdquo; or &ldquo;I have no time&rdquo; is designed to stop you from running the numbers.</li>
          <li><strong>Refusing verification.</strong> A fair trader lets you open a calculator. Someone who will not wait is telling you something.</li>
          <li><strong>Impossible claims.</strong> A Golden and Rainbow fruit does not exist, because a fruit carries one variant. A ×1,000 stack from Shocked and Frozen does not exist either: the bracket is ×109.</li>
          <li><strong>Last-second changes.</strong> Re-read the final offer before you confirm. Items on the screen are what count, not what was said earlier.</li>
          <li><strong>Too good to be true.</strong> A great fruit for nearly nothing usually means the fruit is not what it seems or the other side has not checked its value.</li>
          <li><strong>Moving off-game.</strong> Never share your login or take a trade outside the game.</li>
        </ul>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          How do you say no politely?
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Short and calm works best. &ldquo;I want to check this first&rdquo; is enough.
          &ldquo;Not at that price&rdquo; ends a bad offer without a fight. If the other player
          becomes aggressive, leave. You lose nothing by walking away, and you can lose a great deal
          by agreeing.
        </p>
      </div>

      <AdUnit slot="rectA" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What is a safe trade routine for Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Pause, record every item&apos;s stats, price both sides with the calculators, compare the
          totals, re-check the final offer, and only then confirm. A short routine prevents most
          regrettable trades. If the other player will not wait for you to run it, that tells you
          what you need to know.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          The trade routine checklist
        </h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Step</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Action</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Why</th>
              </tr>
            </thead>
            <tbody>
              {checklistRows.map((row) => (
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
          Should demand change what you ask for in a trade?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Yes, within reason. Formula value is a baseline, not a law. If a mutation or pet is in
          high demand on your server, it may sell above the number, and a glut can push it below.
          Use the formula to anchor and demand to adjust.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The formula gives you a defensible starting point. Demand is the part no calculator can
          see: what players want this week, what is easy to get, what an event just made common. We
          deliberately do not publish a &ldquo;demand list,&rdquo; because demand moves faster than
          any article can follow.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          The healthy way to combine the two is to use the formula to avoid disasters, then use
          judgment for the final price. If you are about to accept a Lose, ask yourself whether
          you are paying extra for something you really want. If you are about to propose a Win,
          ask yourself whether the other player knows the value. A fair trade is one both sides
          would still agree to after checking the numbers.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What are the most common trading mistakes in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The most common mistakes are trading a stacked crop at plain price, multiplying
          mutations instead of adding them, ignoring weight, overpaying for a light pet, trusting a
          stranger&apos;s claimed value and using multipliers from before a patch. Each can cost
          millions of Sheckles on a high-value fruit.
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li><strong>Trading a stacked crop at plain price.</strong> One Rainbow + Fractured Mango equals 4,600 plain Mangoes of the same weight.</li>
          <li><strong>Multiplying instead of adding.</strong> Shocked and Frozen make ×109, not ×1,000.</li>
          <li><strong>Stacking variants.</strong> Golden and Rainbow can never be on the same fruit.</li>
          <li><strong>Ignoring weight.</strong> The curve is squared, so light fruit is worth much less than it looks.</li>
          <li><strong>Overpaying for a light pet.</strong> Compare weight and age, not just the name.</li>
          <li><strong>Trusting a claimed value.</strong> Check it yourself.</li>
          <li><strong>Using stale multipliers.</strong> Pollinated changed from ×11 to ×3.</li>
          <li><strong>Mixing games.</strong> GAG2 numbers do not belong in a Grow a Garden trade.</li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What should you do after a bad trade?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Assume the trade is final and do not chase it. Write down what each item was worth and
          what you got, work out where the mistake happened, and tighten your routine. If a player
          broke the game&apos;s rules, report them through Roblox&apos;s normal reporting tools
          rather than arguing in chat.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A bad trade hurts, especially when a mutated fruit you waited for through a thunderstorm
          or Aurora Borealis is gone. The most useful response is to learn from it. Was the weight
          wrong? Did you add instead of multiply? Were you rushed? Fix that one thing, and the next
          trade is safer.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          We cannot promise that a trade can be undone, so build the habit of checking before you
          confirm rather than hoping to reverse it afterwards.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which tools help you check a Grow a Garden trade?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Use the{" "}
          <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            crop value calculator
          </Link>{" "}
          for single fruit, the{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>{" "}
          to test stacks, the{" "}
          <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            pet calculator
          </Link>{" "}
          for pets and the{" "}
          <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            trade calculator
          </Link>{" "}
          for the Win, Fair or Lose verdict. The{" "}
          <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
            value list
          </Link>{" "}
          gives base numbers, and the{" "}
          <Link href="/reverse-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            reverse calculator
          </Link>{" "}
          works backward from a quoted price.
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
            — test a stack before you trade it.
          </li>
          <li>
            <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Pet calculator
            </Link>{" "}
            — estimate value from weight, age and ability for all 59 pets.
          </li>
          <li>
            <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Trade calculator
            </Link>{" "}
            — total both sides and see the verdict.
          </li>
          <li>
            <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
              Value list
            </Link>{" "}
            — base values for all 99 crops.
          </li>
          <li>
            <Link href="/reverse-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Reverse calculator
            </Link>{" "}
            — work backward from a price someone quotes you to the multiplier behind it.
          </li>
          <li>
            <Link href="/seed-profit" className="text-[var(--primary)] hover:underline font-semibold">
              Seed profit calculator
            </Link>{" "}
            and{" "}
            <Link href="/seed-combiner" className="text-[var(--primary)] hover:underline font-semibold">
              seed combiner
            </Link>{" "}
            — useful when deciding what to grow for future trades.
          </li>
          <li>
            <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Mutation guide
            </Link>{" "}
            and{" "}
            <Link href="/mutation-stacking-guide" className="text-[var(--primary)] hover:underline font-semibold">
              mutation stacking guide
            </Link>{" "}
            — deeper reference for the 173 tracked mutations and how they combine.
          </li>
          <li>
            <Link href="/beginners-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Beginners guide
            </Link>{" "}
            — a starting point if you are new to the game.
          </li>
          <li>
            <Link href="/best-mutations-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Best mutations guide
            </Link>{" "}
            — every mutation ranked by multiplier, from Goldsparkle ×500 to Rot ×8.
          </li>
        </ul>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          A grow a garden trade calculator is a fair trade checker, not an oracle. It is most
          useful when you enter exact stats and read the totals behind the verdict.
        </p>
      </div>

      <AdUnit slot="banner" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How were these trading numbers verified, and what are the limits?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Multipliers and the formula were checked against the Fandom wiki and cross-checked with
          other calculators. No official formula exists, so the wiki is the best available
          authority, not an official source. Values can change with any patch, so treat results as
          a baseline.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Methodology.</strong> We compared the formula and each multiplier here with the
          live Fandom wiki, then cross-checked the results against other community calculators.
          Where we could not verify a figure, we left it out. That is why this guide contains no
          seed prices, no XP thresholds, no drop rates, no event dates, no redeem codes and no
          price list beyond the worked examples.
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
