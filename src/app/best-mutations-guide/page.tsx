import type { Metadata } from "next";
import Link from "next/link";
import AdUnit from "@/components/AdUnit";

const guideTitle = "Best Mutations in Grow a Garden: Ranked by Multiplier";
const guideDesc =
  "Every Grow a Garden mutation ranked by multiplier, from Goldsparkle ×500 to Rot ×8, with how to get the verified ones and what to chase first.";
const guideUrl = "https://growagardencalcs.com/best-mutations-guide";

const guideFaqs = [
  {
    q: "What is the best mutation in Grow a Garden?",
    a: "By verified multiplier, Goldsparkle is the strongest single mutation at ×500, followed by Astral ×365 and Cosmic ×240. The best real result also depends on the crop’s base value, weight, growth variant and the rest of the bracket, and player demand can change what a mutation is worth in trades.",
  },
  {
    q: "Is Celestial better than Shocked plus Frozen?",
    a: "Yes, by the formula. Celestial alone is ×120, while Shocked plus Frozen is 1 + 99 + 9 = ×109. A single strong mutation can beat a weaker pair. Stacks win only when the combined bonuses exceed the single multiplier, so always add the bonuses before assuming a combo is better.",
  },
  {
    q: "Can a stack beat the strongest single mutations?",
    a: "Sometimes. Shocked plus Fractured gives 1 + 99 + 91 = ×191, which beats Celestial ×120 and Disco ×125 but not Cosmic ×240, Astral ×365 or Goldsparkle ×500. Whether a stack wins depends on which mutations the fruit carries, so test combinations in the mutation calculator.",
  },
  {
    q: "Is Rainbow better than a mutation?",
    a: "Rainbow ×50 is a growth variant that multiplies the whole bracket, so it combines with mutations rather than competing with them. Rainbow on a Frozen fruit is 50 × 10 = ×500, equal to Goldsparkle alone. The best fruits pair a strong variant with a strong bracket.",
  },
  {
    q: "Can Golden and Rainbow stack?",
    a: "No. A fruit carries only one growth variant at a time, so Golden ×20 and Rainbow ×50 can never share a fruit. Anyone claiming a Golden Rainbow fruit, or a ×1,000 total built from the two, is mistaken or trying to mislead you. Silver, Golden and Rainbow are alternatives.",
  },
  {
    q: "How do I get Goldsparkle, Astral or Disco?",
    a: "We have not verified how these are obtained, so we do not state a method. Check the mutation guide on this site, then confirm in the game or on the Fandom wiki. We would rather leave the gap than send you after a method that does not work or has changed with a patch.",
  },
  {
    q: "Is Pollinated worth chasing?",
    a: "Not for value. Pollinated is ×3 since the May 2, 2026 Bizzy Bee update patched it down from ×11. Older guides that rank it highly are out of date. Its bonus to the bracket is only 2, far below the top mutations, so spend effort on stronger options.",
  },
  {
    q: "Does weight matter more than mutation?",
    a: "Sometimes. Weight is squared, so a 2 kg Shocked Mango is worth 350 × 4 × 100 = 140,000 Sheckles, more than a 1 kg Cosmic Mango at 84,000. Base value also matters. Check weight, crop and mutation together instead of ranking mutations alone.",
  },
  {
    q: "Do Grow a Garden 2 mutations use the same numbers?",
    a: "No. Grow a Garden 2 (GAG2) is a separate game, so its multipliers must never be mixed with the original game’s. Everything in this guide applies to the original Grow a Garden only. Use the dedicated GAG2 pages on this site for that game.",
  },
  {
    q: "Is this ranking official?",
    a: "No. Roblox and the developers never published a formula or an official mutation ranking. This list uses verified multipliers from the Fandom wiki, the best available community reference, cross-checked against other calculators. Treat it as a reliable baseline that can change with patches, and confirm in the game.",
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
    "best mutations grow a garden",
    "grow a garden mutations ranked",
    "strongest mutation grow a garden",
    "goldsparkle mutation",
    "grow a garden mutation list",
    "gag best mutations",
  ],
  alternates: { canonical: "/best-mutations-guide" },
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

const top10Rows: [string, string, string, string, string][] = [
  ["1", "Goldsparkle", "×500", "499", "Not verified here; check the mutation guide, game and wiki"],
  ["2", "Astral", "×365", "364", "Not verified here; check the mutation guide, game and wiki"],
  ["3", "Cosmic", "×240", "239", "Combination chain: Aurora + Celestial"],
  ["4", "Disco", "×125", "124", "Not verified here; check the mutation guide, game and wiki"],
  ["5", "Celestial", "×120", "119", "Meteor showers"],
  ["6", "Shocked", "×100", "99", "Thunderstorms"],
  ["7", "Fractured", "×92", "91", "Combination chain: Glitched + Plasma"],
  ["8", "Aurora", "×90", "89", "Aurora Borealis weather"],
  ["9", "Frozen", "×10", "9", "Combination chain: Wet + Chilled"],
  ["10", "Rot", "×8", "7", "Not verified here; check the mutation guide, game and wiki"],
];

const mangoValueRows: [string, string, string][] = [
  ["Goldsparkle", "350 × 500", "175,000"],
  ["Astral", "350 × 365", "127,750"],
  ["Cosmic", "350 × 240", "84,000"],
  ["Disco", "350 × 125", "43,750"],
  ["Celestial", "350 × 120", "42,000"],
  ["Shocked", "350 × 100", "35,000"],
  ["Fractured", "350 × 92", "32,200"],
  ["Aurora", "350 × 90", "31,500"],
  ["Frozen", "350 × 10", "3,500"],
  ["Rot", "350 × 8", "2,800"],
];

const variantRows: [string, string, string, string][] = [
  ["1", "Rainbow", "×50", "Rainbow Spray exists; other methods not covered here"],
  ["2", "Golden", "×20", "Golden Spray exists; other methods not covered here"],
  ["3", "Silver", "×5", "Not verified here"],
  ["4", "Normal", "×1", "The default"],
];

const workedExampleRows: [string, string, string, string][] = [
  ["Carrot, 1 kg, plain", "10 × 1", "×1", "10"],
  ["Carrot, 3 kg, plain", "10 × 9", "×1", "90"],
  ["Shocked + Frozen Carrot, 1 kg", "10 × 109", "×109", "1,090"],
  ["Golden + Shocked + Frozen Carrot, 1 kg", "10 × 20 × 109", "×2,180", "21,800"],
  ["Rainbow + Fractured Mango, 1 kg", "350 × 50 × 92", "×4,600", "1,610,000"],
  ["Five Rainbow + Fractured Mangoes, 1 kg each", "5 × 1,610,000", "×4,600 each", "8,050,000"],
  ["Rainbow + Shocked + Fractured Mango, 1 kg", "350 × 50 × 191", "×9,550", "3,342,500"],
];

export default function BestMutationsGuidePage() {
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
          ⭐ Best Mutations in Grow a Garden: Ranked by Multiplier, With How to Get Them and What
          to Chase First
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
            <strong>Quick answer:</strong> The strongest single mutation in our data is
            Goldsparkle at ×500, followed by Astral ×365, Cosmic ×240, Disco ×125 and Celestial
            ×120. But the best result depends on the whole fruit: base value, weight, growth
            variant and how the mutation bracket adds up. Rank by multiplier, then check demand.
          </p>
        </div>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Ask ten Grow a Garden players for the best mutation and you will hear ten answers. One
          swears by Shocked because thunderstorms are easy to farm. Another points at Cosmic, and
          another insists a ×1,000 stack is the real prize. Most of these arguments fall apart the
          moment you do the arithmetic.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          This guide ranks the strongest mutations in Grow a Garden by their verified multipliers,
          shows what each one is actually worth on a real fruit, and explains how the stacking
          maths can change the ranking. It also covers how to get them, but only where we have
          verified the method. For several of the biggest names we have not, and we say so plainly
          instead of guessing.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          It is the last companion to our{" "}
          <Link href="/mutation-stacking-guide" className="text-[var(--primary)] hover:underline font-semibold">
            formula pillar
          </Link>
          ,{" "}
          <Link href="/trading-guide" className="text-[var(--primary)] hover:underline font-semibold">
            fair trading guide
          </Link>{" "}
          and{" "}
          <Link href="/beginners-guide" className="text-[var(--primary)] hover:underline font-semibold">
            beginners guide
          </Link>
          . It applies to the original Grow a Garden only. Grow a Garden 2 (GAG2) is a separate
          game, and its numbers must never be mixed with these.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What makes a mutation the &ldquo;best&rdquo; in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A mutation&apos;s rank starts with its multiplier. After that, three things change its
          real value: the crop&apos;s base value, the fruit&apos;s weight (squared in the price),
          and how it combines with a growth variant and other mutations. Player demand and how easy
          a mutation is to obtain also matter, and no formula captures them.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          In this guide, &ldquo;best&rdquo; means one thing: highest verified multiplier. We chose
          that because it is the only part of the ranking that is checkable. Roblox and the
          developers never published an official formula, so the multipliers come from the Fandom
          wiki, the best available community reference but not an official source.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Here is what the ranking leaves out, and why you should still keep it in mind:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li><strong>Rarity and effort.</strong> A strong mutation that you cannot realistically obtain is not strong for you.</li>
          <li><strong>Demand.</strong> Trading prices follow what players want, which can differ from the formula.</li>
          <li><strong>Patches.</strong> Multipliers can change. Pollinated was ×11 before the May 2, 2026 Bizzy Bee update and is ×3 now.</li>
        </ul>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          So treat the ranking below as a baseline, then adjust with judgement.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which are the strongest mutations in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The strongest environmental mutations by verified multiplier are Goldsparkle ×500, Astral
          ×365, Cosmic ×240, Disco ×125, Celestial ×120, Shocked ×100, Fractured ×92, Aurora ×90,
          Frozen ×10 and Rot ×8. Goldsparkle is the strongest single mutation. The site tracks 173
          mutations in total.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          The ranked top 10
        </h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Rank</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Mutation</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Multiplier</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Bonus added to the bracket</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>How to get it (verified only)</th>
              </tr>
            </thead>
            <tbody>
              {top10Rows.map((row) => (
                <tr key={row[1]} style={{ borderBottom: "1px solid var(--glass-border)" }}>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[0]}</td>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[1]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[2]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[3]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The &ldquo;bonus&rdquo; column is the multiplier minus one. That is the number that
          actually gets added into the bracket, and the next-but-one section explains why it
          matters.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Two mutations outside the top 10
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Haunted ×4.</strong> A crop mutation that comes from the Haunted Sprinkler
          during the Halloween event. It is modest on its own, and it depends on an event being
          active.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          <strong>Pollinated ×3.</strong> The Bizzy Bee update on May 2, 2026 patched it from ×11
          to ×3. Any guide still ranking it highly is out of date. How it is obtained is not
          covered by our verified data.
        </p>
      </div>

      <AdUnit slot="responsive" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What is each top mutation actually worth on a real fruit?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          On a plain 1 kg Mango (base value 350), a single mutation is worth 350 times its
          multiplier. Goldsparkle gives 175,000 Sheckles, Astral 127,750, Cosmic 84,000, Disco
          43,750, Celestial 42,000, Shocked 35,000, Fractured 32,200, Aurora 31,500, Frozen 3,500
          and Rot 2,800.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          These are formula results, not market prices, and they assume a plain growth variant and
          1 kg weight:
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Mutation (alone, plain Mango, 1 kg)</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Calculation</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Value in Sheckles</th>
              </tr>
            </thead>
            <tbody>
              {mangoValueRows.map((row) => (
                <tr key={row[0]} style={{ borderBottom: "1px solid var(--glass-border)" }}>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[0]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[1]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Notice the cliff between Aurora at ×90 and Frozen at ×10. The top eight are in a
          different league from the bottom two. A plain Mango is worth 350, so even Rot at ×8 is a
          real upgrade, but it sits far below the rest.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which growth variant is best?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Rainbow is the strongest growth variant at ×50, then Golden at ×20, Silver at ×5 and
          Normal at ×1. A fruit carries only one variant at a time, so Golden and Rainbow can
          never share a fruit. Variants multiply the price directly, outside the environmental
          bracket.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Rank</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Growth variant</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Multiplier</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Verified method</th>
              </tr>
            </thead>
            <tbody>
              {variantRows.map((row) => (
                <tr key={row[1]} style={{ borderBottom: "1px solid var(--glass-border)" }}>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[0]}</td>
                  <td className="py-2 px-3 font-semibold" style={{ color: "var(--foreground)" }}>{row[1]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[2]}</td>
                  <td className="py-2 px-3" style={{ color: "var(--muted)" }}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Does a variant or a mutation matter more?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Both multiply, so together they matter most. A variant multiplies the whole environmental
          bracket. Rainbow ×50 on a Frozen fruit is 50 × 10 = ×500, which equals Goldsparkle
          alone. A Golden Shocked fruit is 20 × 100 = ×2,000, so variants can easily outweigh a
          mutation.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          This is why growth variants deserve a place in any &ldquo;best mutations&rdquo;
          conversation, even though they are technically a separate system. The two combine as a
          pair: a good variant plus a strong bracket.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How does the bracket math change the ranking?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Environmental mutations add, not multiply. You subtract one from each multiplier, sum
          those bonuses, add one, and use that bracket. This means a stack can beat a single
          mutation, but not always. Shocked + Frozen is ×109, which is still below Celestial ×120
          on its own.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The full formula is:
        </p>
        <p className="text-sm leading-relaxed mb-4 font-semibold" style={{ color: "var(--foreground)" }}>
          Total Price = round(Base Value × Weight Multiplier × Variant Multiplier × Mutation
          Multiplier)
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          where Mutation Multiplier = max(1, 1 + SUM of (each mutation multiplier − 1)).
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          On this site base values are defined at 1 kg, so the weight multiplier is weight squared.
        </p>
        <h3 className="text-lg font-bold mb-3 mt-4" style={{ color: "var(--foreground)" }}>
          Does stacking two mutations always beat one?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          No. Shocked ×100 plus Frozen ×10 gives 1 + 99 + 9 = ×109, which is lower than Celestial
          ×120 alone. Stacking beats a single mutation only when the added bonuses are large
          enough. Two strong mutations, such as Shocked and Fractured, give 1 + 99 + 91 = ×191.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          That ×191 beats Celestial ×120, Disco ×125 and even Cosmic ×240? No: 191 is below 240.
          It beats Celestial and Disco but loses to Cosmic, Astral and Goldsparkle. So the ranking
          depends on which mutations the fruit actually carries.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          The ×1,000 myth
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Many players believe Shocked and Frozen make ×1,000. They do not. The ×1,000 figure
          comes from multiplying ×100 by ×10, which the verified formula does not do. The correct
          bracket is ×109. A growth variant can then multiply that bracket, which is where
          genuinely large totals come from.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Worked examples
        </h3>
        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid var(--glass-border)" }}>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Fruit</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Calculation</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Total multiplier</th>
                <th className="text-left py-3 px-3 font-semibold" style={{ color: "var(--muted)" }}>Value in Sheckles</th>
              </tr>
            </thead>
            <tbody>
              {workedExampleRows.map((row) => (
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
          In the last row, the bracket is 1 + 99 + 91 = 191, and 50 × 191 = ×9,550. Adding Shocked
          to a Rainbow + Fractured Mango roughly doubles its value, from 1,610,000 to 3,342,500.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Remember that these totals assume a fruit can carry each mutation shown. Which pairs can
          actually appear together depends on how they are obtained, so test a stack in the{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>{" "}
          and check the{" "}
          <Link href="/mutation-stacking-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation stacking guide
          </Link>{" "}
          before you plan around it.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Can weight beat a better mutation?
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Yes, because weight is squared. A 2 kg Shocked Mango is worth 350 × 4 × 100 = 140,000
          Sheckles, which beats a 1 kg Cosmic Mango at 350 × 240 = 84,000. Base value matters too:
          a 1 kg Shocked Mango at 35,000 beats a 1 kg Goldsparkle Carrot at 10 × 500 = 5,000.
        </p>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          Both comparisons show why &ldquo;best mutation&rdquo; is only half the question. A
          mid-tier mutation on a heavy, high-value crop can outrun a top-tier mutation on a light,
          cheap one.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How do you get the best mutations in Grow a Garden?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Verified methods are weather events, mutation sprays, pet abilities, combination chains
          and the Haunted Sprinkler. Thunderstorms give Shocked, Aurora Borealis gives Aurora, and
          meteor showers give Celestial. For Goldsparkle, Astral, Disco and Rot, we have not
          verified how they are obtained, so check the{" "}
          <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation guide
          </Link>
          , the game and the wiki.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          We deliberately publish no drop rates, event schedules or spray prices. We cannot verify
          them, and they change.
        </p>
        <h3 className="text-lg font-bold mb-3 mt-4" style={{ color: "var(--foreground)" }}>
          Which weather events give mutations?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Three weather systems are verified: thunderstorms apply Shocked ×100, Aurora Borealis
          applies Aurora ×90, and meteor showers apply Celestial ×120. Keep the crops you want
          mutated in your garden plots while the event runs. We do not publish event schedules.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          What do mutation sprays do?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Mutation sprays target growth variants. The Golden Spray relates to Golden ×20 and the
          Rainbow Spray to Rainbow ×50. They are worth knowing about because variants multiply the
          whole bracket. We do not publish spray prices, and we have not verified how sprays
          interact with other mutations beyond that.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Can pets give mutations?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Yes. Some pet abilities can apply mutations, which is one of the ways pets matter for
          crop value. We do not publish specific ability details, because we cannot verify them
          and they can change with patches. The site tracks 59 pets, and the{" "}
          <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            pet calculator
          </Link>{" "}
          estimates value from weight, age and ability.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          What are combination chains?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Combination chains turn two mutations into one stronger mutation. Three are verified:
          Wet + Chilled gives Frozen, Aurora + Celestial gives Cosmic, and Glitched + Plasma gives
          Fractured. Plan a chain in the{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>{" "}
          first, because the final bracket is not the same as the two parts added up.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Cosmic at ×240 is the standout: it comes from two weather-based mutations, Aurora and
          Celestial, both of which we have verified methods for.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          Which mutations have unverified methods?
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Goldsparkle ×500, Astral ×365, Disco ×125 and Rot ×8 are tracked in our data, but their
          acquisition methods are not verified here. Pollinated and the Silver growth variant are
          in the same position. For all of these, check the{" "}
          <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation guide
          </Link>
          , then confirm in the game or on the Fandom wiki.
        </p>
        <p className="text-sm leading-relaxed mt-4" style={{ color: "var(--muted)" }}>
          We would rather leave a gap than send you chasing something that does not work.
        </p>
      </div>

      <AdUnit slot="vertical" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which mutations should you chase first?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Beginners should focus on mutations with verified, repeatable sources: Shocked from
          thunderstorms, Aurora from Aurora Borealis and Celestial from meteor showers, on
          high-base-value crops. Experienced players can plan combination chains such as Cosmic and
          Fractured and use sprays for Golden or Rainbow variants. Always price with a calculator
          first.
        </p>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          What should a beginner chase first?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A beginner should chase the verified weather mutations (Shocked ×100, Aurora ×90,
          Celestial ×120) on a valuable crop. These have known sources and strong multipliers. Add
          a Golden Spray or Rainbow Spray variant once you can afford it, and price everything
          before selling.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A simple beginner order:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5 mb-4" style={{ color: "var(--muted)" }}>
          <li><strong>Learn the three weather mutations.</strong> Shocked, Aurora and Celestial are strong and tied to events you can watch for.</li>
          <li><strong>Put them on valuable crops.</strong> A mutation on a Mango (350) goes much further than the same mutation on a Carrot (10).</li>
          <li><strong>Favour weight.</strong> A heavy fruit with a good mutation beats a light fruit with a great one.</li>
          <li><strong>Price before you sell.</strong> Run every mutated fruit through the crop value calculator.</li>
        </ul>
        <h3 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
          What should an experienced player chase first?
        </h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Experienced players should plan the verified chains, Cosmic (Aurora + Celestial) and
          Fractured (Glitched + Plasma), and pair them with a Rainbow or Golden variant. Use the{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>{" "}
          to test stacks before committing, and check demand in trading, because formula value is
          only a baseline.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A sensible advanced order:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li><strong>Build chains deliberately.</strong> Cosmic ×240 and Fractured ×92 both come from combinations, so they reward planning.</li>
          <li><strong>Add a variant.</strong> Rainbow + Fractured is ×4,600. Without the variant it would be ×92.</li>
          <li><strong>Read the bracket.</strong> Look for the strongest bonuses you can realistically stack.</li>
          <li><strong>Research the unverified names.</strong> For Goldsparkle, Astral and Disco, confirm methods on the wiki before spending resources.</li>
          <li><strong>Track patches.</strong> A multiplier you planned around may have changed.</li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          What mistakes do players make when chasing mutations?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The most common mistakes are chasing a weak mutation, overvaluing Pollinated at its old
          ×11, selling a Goldsparkle fruit at plain price, believing the ×1,000 myth, stacking
          Golden with Rainbow, ignoring weight and not checking which crop carries the mutation.
          Each can waste hours or cost millions of Sheckles.
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li><strong>Chasing a mutation that is not strong.</strong> Frozen ×10 and Rot ×8 are real upgrades but sit far below the top tier.</li>
          <li><strong>Overvaluing Pollinated.</strong> It was ×11 before the May 2, 2026 Bizzy Bee update. It is ×3 now.</li>
          <li><strong>Selling a Goldsparkle fruit at plain price.</strong> At ×500, a Goldsparkle fruit is worth 500 times its plain price. Check before every sale.</li>
          <li><strong>Believing the ×1,000 myth.</strong> Shocked plus Frozen is ×109.</li>
          <li><strong>Stacking Golden and Rainbow.</strong> They can never share a fruit.</li>
          <li><strong>Ignoring weight.</strong> A 2 kg Shocked Mango beats a 1 kg Cosmic Mango.</li>
          <li><strong>Mutating a cheap crop.</strong> Base value still scales everything.</li>
          <li><strong>Using stale numbers.</strong> Check a guide&apos;s last-updated date.</li>
          <li><strong>Mixing games.</strong> GAG2 numbers do not belong here.</li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Which tools help you rank and plan mutations?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Use the{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>{" "}
          to test stacks, the{" "}
          <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            crop value calculator
          </Link>{" "}
          for a single fruit, the{" "}
          <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            trade calculator
          </Link>{" "}
          for Win, Fair or Lose verdicts, and the{" "}
          <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation guide
          </Link>{" "}
          for all 173 tracked mutations. The{" "}
          <Link href="/mutation-stacking-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation stacking guide
          </Link>
          ,{" "}
          <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
            value list
          </Link>{" "}
          and{" "}
          <Link href="/reverse-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            reverse calculator
          </Link>{" "}
          round out the toolkit.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          The full toolkit on growagardencalcs.com:
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>
            <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Mutation calculator
            </Link>{" "}
            — test a stack of mutations before you commit.
          </li>
          <li>
            <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Crop value calculator
            </Link>{" "}
            — base value, weight, variant, mutations, friend boost and quantity.
          </li>
          <li>
            <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Mutation guide
            </Link>{" "}
            and{" "}
            <Link href="/mutation-stacking-guide" className="text-[var(--primary)] hover:underline font-semibold">
              mutation stacking guide
            </Link>{" "}
            — the grow a garden mutations list and how the bracket works.
          </li>
          <li>
            <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Trade calculator
            </Link>{" "}
            — compare both sides of a trade and see Win, Fair or Lose.
          </li>
          <li>
            <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Pet calculator
            </Link>{" "}
            — estimate pet value from weight, age and ability for all 59 pets.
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
            and{" "}
            <Link href="/seed-combiner" className="text-[var(--primary)] hover:underline font-semibold">
              seed combiner
            </Link>{" "}
            — plan what to grow.
          </li>
          <li>
            <Link href="/reverse-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Reverse calculator
            </Link>{" "}
            — work backward from a quoted price to the multiplier behind it.
          </li>
          <li>
            <Link href="/beginners-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Beginners guide
            </Link>{" "}
            and{" "}
            <Link href="/trading-guide" className="text-[var(--primary)] hover:underline font-semibold">
              trading guide
            </Link>{" "}
            — the companion guides in this series.
          </li>
        </ul>
      </div>

      <AdUnit slot="banner" />

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How were these rankings verified, and what are the limits?
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Multipliers and the formula were checked against the Fandom wiki and cross-checked with
          other community calculators. No official formula exists, so the wiki is the best
          available authority, not an official source. Values can change with any patch, and
          acquisition details appear only where we verified them.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Methodology.</strong> We compared the formula and each multiplier with the live
          Fandom wiki, then cross-checked results against other calculators. Where we could not
          verify a figure or method, we left it out. That is why this guide contains no drop
          rates, no event schedules, no spray prices, no seed prices, no XP thresholds and no
          redeem codes.
        </p>
        <p className="text-sm leading-relaxed mb-2" style={{ color: "var(--muted)" }}>
          Limits you should know about.
        </p>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>The game can change at any time, and a patch can invalidate a multiplier. Pollinated is the proof.</li>
          <li>The ranking is by multiplier only. Demand, rarity and effort are not included.</li>
          <li>Acquisition methods for Goldsparkle, Astral, Disco and Rot are not verified here.</li>
          <li>This site simplifies weight to weight squared because base values are set at 1 kg.</li>
          <li>Per-fruit values in this guide are formula results, not market prices.</li>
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
