import type { Metadata } from "next";
import Link from "next/link";
import AdUnit from "@/components/AdUnit";

const stackTitle = "Grow a Garden Mutation Stacking Formula Guide";
const stackDesc =
  "The complete Grow a Garden formula guide: crop value, variants, mutations, pets and trading — verified numbers and worked examples.";
const stackUrl = "https://growagardencalcs.com/mutation-stacking-guide";

const stackFaqs = [
  {
    q: "Can Golden and Rainbow mutations stack on the same fruit?",
    a: "No. A fruit carries only one growth variant at a time, so Golden (×20) and Rainbow (×50) can never share a fruit. If you see a ×1,000 total built from Golden times Rainbow, it is a myth. Silver, Golden and Rainbow are alternatives, and mutations add into a separate bracket.",
  },
  {
    q: "Do mutation multipliers multiply together or add?",
    a: "Environmental mutation multipliers add, not multiply. Subtract one from each multiplier, sum those bonuses, add one, and use that bracket. Shocked ×100 plus Frozen ×10 gives 1 + 99 + 9 = ×109, not ×1,000. Growth variants then multiply that bracket, which is where big totals like ×2,180 come from.",
  },
  {
    q: "What is the strongest mutation in Grow a Garden?",
    a: "Goldsparkle is the strongest single mutation in the site's data at ×500. Next come Astral ×365, Cosmic ×240, Disco ×125 and Celestial ×120. Remember that mutations add inside a bracket and a growth variant multiplies on top, so the best real-world result depends on the whole combination, not one number.",
  },
  {
    q: "How much is a Rainbow Fractured Mango worth?",
    a: "At the site's 1 kg base, a Mango has base value 350. Rainbow ×50 times Fractured ×92 gives ×4,600, so one fruit is 350 × 4,600 = 1,610,000 Sheckles. Five such Mangoes total 8,050,000. Heavier fruit is worth much more because weight is squared.",
  },
  {
    q: "Is there an official Grow a Garden value formula?",
    a: "No. Roblox and the Grow a Garden developers have never published one. The formula here comes from the Fandom wiki, which is the best available community reference but not an official source, and it was cross-checked against other calculators. Treat results as accurate estimates that can change when the game updates.",
  },
  {
    q: "Did the Pollinated mutation change?",
    a: "Yes. The May 2, 2026 Bizzy Bee update patched Pollinated from ×11 down to ×3. Older guides and calculators that still show ×11 are out of date. This is a good example of why you should check the last-updated date on any multiplier list before pricing a trade.",
  },
  {
    q: "Does Grow a Garden 2 use the same multipliers?",
    a: "Not necessarily. Grow a Garden 2 (GAG2) is a separate game, so its mutation numbers must never be mixed with the original game's. Everything in this guide applies to the original Grow a Garden only. For GAG2, use the dedicated Grow a Garden 2 pages on this site instead.",
  },
  {
    q: "Is a heavier fruit always worth more?",
    a: "With the same variant and mutations, yes. Weight is squared in the multiplier, so a 3 kg Carrot with base value 10 is worth 90 before variants and mutations, while three 1 kg Carrots (same total weight) are worth 30 in total. One heavy fruit usually beats several light ones, which is why light fruit sells cheap.",
  },
  {
    q: "How do I know if a trade is fair?",
    a: "Total each side with the right calculator: crops through the crop or mutation calculator, pets through the pet calculator. Then compare the totals. The trade calculator automates this with a Win, Fair or Lose verdict. Remember formula value is a baseline, and players may agree on different prices based on demand.",
  },
  {
    q: "Why did my mutated fruit sell for less than expected?",
    a: "Check four things: its actual weight, because value rises with weight squared; whether you stacked mutations by adding bonuses rather than multiplying; whether the multipliers you used predate a patch; and whether the fruit carries one growth variant. Most surprises come from multiplying instead of adding, or from outdated multiplier lists.",
  },
];

const stackFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: stackFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const metadata: Metadata = {
  title: stackTitle,
  description: stackDesc,
  keywords: [
    "grow a garden mutation stacking formula",
    "grow a garden formula",
    "mutation stacking guide",
    "grow a garden crop value",
    "gag calculator",
    "grow a garden trading values",
  ],
  alternates: { canonical: "/mutation-stacking-guide" },
  openGraph: {
    title: stackTitle,
    description: stackDesc,
    url: stackUrl,
    siteName: "Grow A Garden Calculator",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: stackTitle,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: stackTitle,
    description: stackDesc,
    images: ["/og-image.png"],
  },
};

export default function MutationStackingGuidePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(stackFaqSchema) }}
      />
      <div className="text-center mb-10">
        <h1
          className="text-3xl sm:text-4xl font-extrabold mb-3"
          style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}
        >
          🧬 Grow a Garden Mutation Stacking Formula
        </h1>
        <p className="text-sm mb-2" style={{ color: "var(--muted)" }}>
          By the GrowAGardenCalcs editorial team · Last updated: 29 November 2026
        </p>
        <p className="text-sm max-w-3xl mx-auto leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Quick answer:</strong> Total Price = round(Base Value × Weight Multiplier ×
          Variant Multiplier × Mutation Multiplier). Environmental mutations are added together
          inside one bracket, and growth variants multiply on top of that bracket. Shocked plus
          Frozen is ×109, not ×1,000.
        </p>
        <p className="text-sm max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
          Every Grow a Garden player has felt it. You harvest a glowing, heavily mutated fruit, and
          then you have no idea what it is worth. Someone in the server says that is a ×1,000
          fruit, another says it is worth ten times more, and a trade offer lands in your inbox
          that looks suspiciously cheap. This guide explains how crop value really works in Grow a
          Garden, from weight and growth variants to environmental mutations, pets, trading and
          Sheckles. Everything here applies to the original Grow a Garden only. Grow a Garden 2
          (GAG2) is a separate game with its own numbers, and its figures should never be mixed
          with these. This is a fan-made guide. growagardencalcs.com is not affiliated with Roblox
          or the developers of Grow a Garden.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What is the Grow a Garden crop value formula?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The Grow a Garden crop value formula is Total Price = round(Base Value × Weight
          Multiplier × Variant Multiplier × Mutation Multiplier). The weight multiplier is the
          weight ratio squared, growth variants multiply the price directly, and environmental
          mutations are summed into one bracket before multiplying. The result is paid in Sheckles.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Each part of that formula does a different job. <strong>Base Value</strong> is the
          crop&apos;s starting price. On this site, base values are defined at 1 kg. A Carrot sits
          at 10 Sheckles and a Mango at 350. <strong>Weight Multiplier</strong> is max(Weight ÷
          Base Weight, 0.95) squared in the wiki version. Because this site defines every base
          value at 1 kg, the calculator simplifies this to weight squared.{" "}
          <strong>Variant Multiplier</strong> comes from the growth variant: Normal, Silver,
          Golden or Rainbow. <strong>Mutation Multiplier</strong> is the environmental bracket:
          max(1, 1 + the sum of each mutation&apos;s multiplier minus one).
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          The site&apos;s crop value calculator also lets you set a friend boost and a quantity,
          because the final payout for a stack of identical fruit is the single-fruit price times
          the number you sell. Is this an official formula? No. Roblox and the developers have
          never published one. The formula here is the one documented on the Fandom wiki, which is
          the best community reference available but not an official source.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you calculate a crop&apos;s value step by step?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Multiply four things in order: the crop&apos;s base value, the weight multiplier (weight
          squared on this site, since base values are set at 1 kg), the growth variant multiplier,
          and the mutation bracket. Then round, and multiply by quantity if you are selling several
          identical fruits. Apply the friend boost if one is active. The mutation bracket is the
          step people skip, so do it explicitly: take each environmental mutation&apos;s multiplier,
          subtract one, add those bonuses together, then add one back. That single number is the
          bracket.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Combination</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Calculation</th>
                <th className="text-right py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Total multiplier</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Shocked + Frozen (no variant)</td>
                <td className="py-3 px-3">1 + 99 + 9</td>
                <td className="py-3 px-3 text-right"><strong>×109</strong></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Golden + Shocked + Frozen</td>
                <td className="py-3 px-3">20 × 109</td>
                <td className="py-3 px-3 text-right"><strong>×2,180</strong></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Rainbow + Fractured</td>
                <td className="py-3 px-3">50 × 92</td>
                <td className="py-3 px-3 text-right"><strong>×4,600</strong></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Rainbow + Shocked + Fractured</td>
                <td className="py-3 px-3">bracket 1 + 99 + 91 = 191, then 50 × 191</td>
                <td className="py-3 px-3 text-right"><strong>×9,550</strong></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Rot + Pollinated (no variant)</td>
                <td className="py-3 px-3">1 + 7 + 2</td>
                <td className="py-3 px-3 text-right"><strong>×10</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Mango (base value 350 at 1 kg):</strong> Rainbow + Fractured Mango: 350 × 4,600
          = <strong>1,610,000 Sheckles</strong>. Five of them: 5 × 1,610,000 ={" "}
          <strong>8,050,000 Sheckles</strong>. Rainbow + Shocked + Fractured Mango: 350 × 9,550 ={" "}
          <strong>3,342,500 Sheckles</strong>.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Carrot (base value 10 at 1 kg):</strong> Shocked + Frozen Carrot: 10 × 109 ={" "}
          <strong>1,090 Sheckles</strong>. Golden + Shocked + Frozen Carrot: 10 × 2,180 ={" "}
          <strong>21,800 Sheckles</strong>.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Weight changes everything. The same Rainbow + Fractured Mango at 3 kg is worth 350 × 9 ×
          4,600 = <strong>14,490,000 Sheckles</strong>, which is nine times the 1 kg price.
        </p>
      </div>

      <AdUnit slot="responsive" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What are growth variants in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Growth variants are the growth tiers a fruit can have: Normal ×1, Silver ×5, Golden ×20
          and Rainbow ×50. A fruit carries only one variant at a time, so Golden and Rainbow can
          never share the same fruit. Variants multiply the price directly, outside the
          environmental bracket.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Growth variant</th>
                <th className="text-right py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Multiplier</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Key detail</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Normal</td>
                <td className="py-3 px-3 text-right">×1</td>
                <td className="py-3 px-3">The default; no bonus</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Silver</td>
                <td className="py-3 px-3 text-right">×5</td>
                <td className="py-3 px-3">One variant per fruit</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Golden</td>
                <td className="py-3 px-3 text-right">×20</td>
                <td className="py-3 px-3">Never together with Rainbow</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Rainbow</td>
                <td className="py-3 px-3 text-right">×50</td>
                <td className="py-3 px-3">Never together with Golden</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          A variant can come from a mutation spray (such as the Golden Spray or the Rainbow Spray)
          or from the way the fruit grew. Whichever way it arrives, the rule is the same: one
          variant, no stacking between variants. This is the single most common point of confusion.
          If a trade partner claims their fruit is &quot;Golden and Rainbow,&quot; something is
          wrong. Either they are mistaken or the fruit is not what they say it is.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What are environmental mutations, and how do they stack?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Environmental mutations are the special effects a fruit picks up from weather, sprays,
          pets or combination chains. They do not multiply each other. The verified formula adds
          each mutation&apos;s bonus (multiplier minus one) to a base of 1, with a floor of 1, and
          that single bracket is what multiplies your price. The site tracks 173 mutations in
          total. These are the ones you will meet most often.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Mutation</th>
                <th className="text-right py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Multiplier</th>
                <th className="text-right py-3 px-3 font-semibold hidden sm:table-cell" style={{ color: "var(--muted)" }}>Bonus in bracket</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Note</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Goldsparkle</td>
                <td className="py-3 px-3 text-right">×500</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">499</td>
                <td className="py-3 px-3">Strongest single mutation</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Astral</td>
                <td className="py-3 px-3 text-right">×365</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">364</td>
                <td className="py-3 px-3"></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Cosmic</td>
                <td className="py-3 px-3 text-right">×240</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">239</td>
                <td className="py-3 px-3">Aurora + Celestial chain</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Disco</td>
                <td className="py-3 px-3 text-right">×125</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">124</td>
                <td className="py-3 px-3"></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Celestial</td>
                <td className="py-3 px-3 text-right">×120</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">119</td>
                <td className="py-3 px-3"></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Shocked</td>
                <td className="py-3 px-3 text-right">×100</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">99</td>
                <td className="py-3 px-3"></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Fractured</td>
                <td className="py-3 px-3 text-right">×92</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">91</td>
                <td className="py-3 px-3">Glitched + Plasma chain</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Aurora</td>
                <td className="py-3 px-3 text-right">×90</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">89</td>
                <td className="py-3 px-3"></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Frozen</td>
                <td className="py-3 px-3 text-right">×10</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">9</td>
                <td className="py-3 px-3">Wet + Chilled chain</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Rot</td>
                <td className="py-3 px-3 text-right">×8</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">7</td>
                <td className="py-3 px-3"></td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Haunted</td>
                <td className="py-3 px-3 text-right">×4</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">3</td>
                <td className="py-3 px-3">Crop mutation; Haunted Sprinkler, Halloween event</td>
              </tr>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <td className="py-3 px-3">Pollinated</td>
                <td className="py-3 px-3 text-right">×3</td>
                <td className="py-3 px-3 text-right hidden sm:table-cell">2</td>
                <td className="py-3 px-3">Patched from ×11 on 2 May 2026</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          On its own, Goldsparkle&apos;s ×500 is more than four times a Shocked + Frozen stack at
          ×109. But no single number tells you the best result. The right question is always the
          whole combination: variant, bracket and weight together.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          The ×1,000 myth
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The ×1,000 figure usually comes from two mistakes: multiplying instead of adding — Shocked
          ×100 times Frozen ×10 gives 1,000, but the correct bracket is 1 + 99 + 9 = 109 — and
          stacking variants — Golden ×20 times Rainbow ×50 also gives 1,000, but those two can
          never be on the same fruit.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          A ×1,000 total can mislead you into overpricing a fruit by nearly ten times. Overpriced
          fruit does not sell in trades, and underpriced fruit gets taken.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you get mutations in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Mutations arrive four ways: weather events such as thunderstorms, Aurora Borealis and
          meteor showers; mutation sprays like the Golden Spray and Rainbow Spray; pet abilities;
          and combination chains, where two mutations merge into a stronger one. Timing matters, so
          keep the crops you want mutated in your plots when an event starts.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Weather systems.</strong> Thunderstorms, Aurora Borealis and meteor showers are
          the main natural sources. Thunderstorms are linked to Shocked, Aurora Borealis to Aurora,
          and meteor showers to Celestial. Events come and go, so we do not publish schedules;
          watch the in-game announcements.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Mutation sprays and sprinklers.</strong> The Golden Spray and Rainbow Spray
          target growth variants. Some sprinklers apply specific mutations too, such as the Haunted
          Sprinkler, which gives the ×4 Haunted mutation to crops during the Halloween event.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Pet abilities.</strong> Some pets can apply mutations. This is one of two ways
          pets matter for crop value: as mutation sources and as tradable assets of their own.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <strong>Combination chains.</strong> Three chains are verified: Wet + Chilled → Frozen,
          Aurora + Celestial → Cosmic, Glitched + Plasma → Fractured. Chains turn two mutations
          into one stronger mutation. When you plan a chain, use the{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>{" "}
          to see the result before you commit, because the final bracket is not the same as the two
          parts added up.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How is pet value calculated in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Pet value depends on three things: weight, age and ability. The site&apos;s pet
          calculator covers all 59 pets and estimates value from those inputs. Because ability and
          player demand also shape what a pet is worth in trades, treat any result as a starting
          estimate and compare it against current trading demand.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Crop pricing follows a formula you can run by hand. Pet pricing is fuzzier, so we
          deliberately avoid claiming specifics about individual pet abilities. A heavier, older pet
          with a sought-after ability is worth more than a light, young one, but how much more
          depends on the pet and on what players want right now. In practice, price a pet the same
          way you price a crop: write down the inputs, run the{" "}
          <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            pet calculator
          </Link>
          , then sanity-check against what similar pets are actually trading for.
        </p>
      </div>

      <AdUnit slot="rectB" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How does crop weight affect value?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Weight is squared, so value grows faster than size. Doubling a crop&apos;s weight
          multiplies its base-and-weight value by four, and tripling it multiplies by nine. This
          site sets crop base values at 1 kg, so a 3 kg Carrot with base 10 is worth 10 × 9 = 90
          before variants and mutations. The site tracks 99 crops, each with a base value defined
          at 1 kg. You can browse them all on the{" "}
          <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
            value list
          </Link>
          . Because of the squared curve, one heavy fruit usually beats several light ones of the
          same total weight. A single 3 kg Carrot is worth 90, while three 1 kg Carrots are worth
          only 30 combined. That is why light fruit sells cheap.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          One honest note on the formula. The wiki formula divides by each crop&apos;s own base
          weight and floors the ratio at 0.95, so it never drops below 0.95² = 0.9025 times base.
          This site normalizes base values to 1 kg and uses weight squared, which is slightly
          different for fruit under its base weight. For heavy fruit, where the big money is, the
          two agree.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you price a trade fairly in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Price both sides with the same method: calculate each crop with the full formula, estimate
          each pet from weight, age and ability, then total each side. The{" "}
          <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            trade calculator
          </Link>{" "}
          compares totals and returns Win, Fair or Lose. Formula value is a baseline; player demand
          can push real trade prices above or below it. The danger is mispricing a mutated fruit as
          a plain one. A Rainbow + Fractured Mango is worth 4,600 times a plain Mango of the same
          weight. Accepting &quot;five Mangoes&quot; for that fruit would be a catastrophic trade,
          yet it happens because the mutated fruit looks like any other Mango at a glance.
        </p>
        <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--muted)" }}>
          A simple routine for any trade:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>Write down the base value, weight, variant and mutations of every crop on both sides.</li>
          <li>Run each crop through the crop value calculator or mutation calculator.</li>
          <li>Run each pet through the pet calculator.</li>
          <li>Add up each side and compare. The trade calculator shows Win, Fair or Lose.</li>
          <li>Decide whether demand justifies going above or below the formula value.</li>
        </ul>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          Formula value is a fair starting point, not a law. If a mutation is popular in your
          server, it may sell for more than the number says.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you earn more Sheckles in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Grow heavy fruit, aim for high-multiplier mutations, and avoid selling mutated crops
          casually. Because value rises with weight squared and mutations add into a bracket, a few
          heavy, well-mutated fruits out-earn many light plain ones. Use the{" "}
          <Link href="/seed-profit" className="text-[var(--primary)] hover:underline font-semibold">
            seed profit calculator
          </Link>{" "}
          to compare crops before you buy seeds.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>The core loop.</strong> Sheckles are Grow a Garden&apos;s in-game currency. You
          buy seeds, plant them in your garden plots, let them grow, harvest the fruit and sell it
          for more Sheckles. Each fruit has its own weight, growth variant and mutations, and those
          set its price. You then reinvest in better seeds, sprays, sprinklers and pets.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Items that matter.</strong> Seeds decide which of the 99 crops you grow. We do
          not quote seed prices, because they change. Mutation sprays target growth variants and
          can be worth far more than the plain fruit. Sprinklers can apply or boost mutations; the
          Haunted Sprinkler is an event example. Pets (59 in total) can help with mutations and are
          tradable assets.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Friend boost.</strong> A friend boost adds an extra multiplier to sale value. The
          site&apos;s crop calculator has a field for it so your estimate matches your server.
          Check the in-game number yourself, because we do not publish boost percentages.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <strong>A practical habit.</strong> Before selling any fruit that looks unusual, run it
          through the calculator. Once a fruit is sold, it is gone, and you cannot undo a mispriced
          sale.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which updates and events changed Grow a Garden values?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The best-documented change here is Pollinated: the May 2, 2026 Bizzy Bee update patched
          it from ×11 to ×3. Other updates, including the Fairy update and the Ghoul Garden
          Halloween event, added or changed content too. Because patches can shift multipliers,
          always check a calculator&apos;s last-updated date. Older guides and calculators may
          still show ×11 for Pollinated. If a source lists it at that number, it predates the
          Bizzy Bee update and its other numbers deserve a second look.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Events and seasons.</strong> The Fairy update and the Ghoul Garden Halloween
          event are part of the game&apos;s history, and events can bring their own mutations and
          sprinklers, such as Haunted at ×4. We do not publish event dates, because they change and
          we cannot verify them in advance.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <strong>Are there Grow a Garden codes?</strong> Redeem codes exist in many Roblox games
          and tend to change often, so any list goes stale quickly. This guide deliberately lists
          none. Check the site&apos;s wiki codes page for what is currently being tracked, and
          treat any code you find on random sites with caution until you confirm it in-game. Codes
          for GAG2 belong to a different game.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What are the most common mutation and value mistakes?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The big ones: multiplying mutations together instead of adding them, believing Golden and
          Rainbow can stack, trading a mutated fruit at plain-fruit prices, selling light fruit
          without checking weight, and trusting multipliers from before the latest patch. Each
          mistake can cost you millions of Sheckles on a high-value fruit.
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li><strong>Multiplying environmental mutations.</strong> Shocked and Frozen make ×109, not ×1,000.</li>
          <li><strong>Stacking Golden and Rainbow.</strong> They can never be on the same fruit.</li>
          <li><strong>Trading mutated fruit at plain prices.</strong> A Rainbow + Fractured Mango equals 4,600 plain Mangoes at the same weight.</li>
          <li><strong>Ignoring weight.</strong> The squared curve punishes light fruit and rewards heavy fruit.</li>
          <li><strong>Trusting stale multipliers.</strong> Pollinated was ×11 before it became ×3.</li>
          <li><strong>Forgetting quantity and friend boost.</strong> Five Rainbow + Fractured Mangoes total 8,050,000 Sheckles, not 1,610,000.</li>
          <li><strong>Treating a community calculator as official.</strong> None of them, including this one, is an official tool.</li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which calculators and guides should you use?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Use the crop value calculator for single fruits, the mutation calculator to test stacks,
          the pet calculator for pets, and the trade calculator for Win/Fair/Lose verdicts. The
          value list gives quick base numbers, and the reverse calculator works backward from a
          final price to the multiplier behind it.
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
            — test stacks before you commit to a chain.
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
            — compares crops before you spend Sheckles on seeds.
          </li>
          <li>
            <Link href="/reverse-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Reverse calculator
            </Link>{" "}
            — works backward from a price you were quoted.
          </li>
          <li>
            <Link href="/seed-combiner" className="text-[var(--primary)] hover:underline font-semibold">
              Seed combiner
            </Link>{" "}
            — for planning seed combinations.
          </li>
          <li>
            <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Mutation guide
            </Link>{" "}
            and{" "}
            <Link href="/beginners-guide" className="text-[var(--primary)] hover:underline font-semibold">
              beginners guide
            </Link>{" "}
            — deeper reference for the 173 tracked mutations and the first steps if you are new to
            the game.
          </li>
          <li>
            <Link href="/trading-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Fair trading guide
            </Link>{" "}
            — how to price both sides of any trade, spot bad deals and use the Win, Fair or Lose
            verdict.
          </li>
          <li>
            <Link href="/best-mutations-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Best mutations guide
            </Link>{" "}
            — every mutation ranked by multiplier, from Goldsparkle ×500 to Rot ×8.
          </li>
        </ul>
      </div>

      <AdUnit slot="banner" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How were these numbers verified, and what are the limits?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Multipliers and the formula were checked against the Fandom wiki and cross-checked with
          other community calculators. No official formula exists because Roblox and the developers
          never published one, so the wiki is the best available authority, not an official source.
          Values can change with any patch.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Methodology.</strong> We compared the formula and each multiplier in this guide
          with the live Fandom wiki. We then cross-checked results against other calculators to
          catch disagreements. Where a figure could not be verified, we left it out. That is why
          this guide has no seed prices, no XP thresholds, no drop rates and no event dates.
        </p>
        <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--muted)" }}>
          <strong>Limits you should know about.</strong>
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>The game can change at any time, and a patch can invalidate a multiplier. Pollinated is the proof.</li>
          <li>Pet value includes ability and demand, which no formula fully captures.</li>
          <li>This site simplifies weight to weight squared because base values are set at 1 kg.</li>
          <li>The calculators estimate formula value, not what another player is willing to pay.</li>
        </ul>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          If you spot a number that no longer matches the game, treat the live game as the authority
          and tell us.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {stackFaqs.map((f) => (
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
