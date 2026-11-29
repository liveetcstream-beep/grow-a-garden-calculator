import type { Metadata } from "next";
import Link from "next/link";

const guideTitle = "Grow a Garden Beginner's Guide: Start, Grow & Earn";
const guideDesc =
  "New to Grow a Garden? Learn how to plant, grow, mutate and sell crops for Sheckles, which pets help, and how to trade fairly. Fan-made guide.";
const guideUrl = "https://growagardencalcs.com/beginners-guide";

const guideFaqs = [
  {
    q: "How do I start playing Grow a Garden?",
    a: "Buy seeds from the seed shop, plant them in your garden plots, wait for them to grow, harvest the fruit, and sell it for Sheckles. Then spend those Sheckles on more seeds. The whole game is that loop — grow, sell, reinvest — and the calculators on this site help you decide what to grow and what a harvest is actually worth.",
  },
  {
    q: "How do I earn Sheckles fast as a beginner?",
    a: "Grow crops, harvest them heavy, and keep mutated fruit instead of selling it plain. A fruit's value grows with the square of its weight, so a heavy fruit is worth far more than a light one, and a single good mutation can multiply the value many times over. Check every harvest with the crop value calculator before you sell.",
  },
  {
    q: "What is the best crop for a beginner?",
    a: "There is no single best crop. Cheap seeds let you start the grow-sell-reinvest loop quickly, while high base-value crops like Mango (base 350) pay far more per fruit once you can afford them. Compare base values on the value list, then pick what fits your Sheckles — and remember weight matters more than the crop name alone.",
  },
  {
    q: "How do mutations work in Grow a Garden?",
    a: "Mutations come from weather events, mutation sprays, and pets. There are two kinds: growth variants (Silver x5, Golden x20, Rainbow x50) — only one can be on a fruit at a time — and environmental mutations (Shocked x100, Frozen x10, Aurora x90 and more), which add into a shared bracket. Shocked + Frozen gives x109, not x1,000.",
  },
  {
    q: "Can Golden and Rainbow stack on the same fruit?",
    a: "No. Golden and Rainbow are both growth variants, and a fruit can only carry one growth variant at a time. This is the most common beginner mistake — and the reason so many old guides show wrong numbers. The correct combo is one variant plus as many environmental mutations as you can get.",
  },
  {
    q: "How do I know if a trade is fair?",
    a: "Price both sides before you accept. Put each item into the trade calculator and it gives a Win, Fair or Lose verdict based on real values — including mutations and weight. A mutated crop is worth far more than a plain one, so a trade that looks even can be a big loss if the other side's fruit is stacked.",
  },
  {
    q: "Is this site affiliated with Roblox or Grow a Garden?",
    a: "No. This is an independent fan-made resource and is not affiliated with Roblox or the game developers. Values and multipliers are taken from the game's community wiki and cross-checked against other calculators, and every calculator on this site is free with no signup.",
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
          🌱 Grow a Garden Beginner&apos;s Guide
        </h1>
        <p className="text-sm max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
          Grow a Garden is a Roblox farming game with one simple loop: plant seeds, grow crops,
          harvest them, and sell them for Sheckles. But behind that simple loop sits a real economy
          — crop values that grow with weight, mutations that multiply a harvest many times over,
          pets that help your garden, and a player trading market where a bad deal can cost you a
          fortune. This guide explains the whole game from zero, with real numbers and no myths.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How the Game Works
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          You own a garden with plots. You buy seeds from the seed shop, plant them, and wait while
          they grow. When a crop is ready you harvest the fruit and sell it for Sheckles, the
          game&apos;s currency. Sheckles buy more seeds, better seeds, pets, and gear — so every
          Sheckle you earn goes back into making your garden bigger and more profitable.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          That is the whole game, but three things make it interesting. First, crops grow to
          different weights, and heavier fruit is worth much more. Second, weather events, sprays
          and pets can give your crops mutations, and a mutated fruit can be worth hundreds or
          thousands of times more than a plain one. Third, you can trade crops and pets with other
          players — and in trading, knowing the real value of what you hold is everything.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Your First Harvest, Step by Step
        </h2>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>
            <strong>Buy seeds.</strong> Start with whatever you can afford. Cheap seeds are fine —
            the point is to get the loop moving, not to buy the most expensive seed on day one.
          </li>
          <li>
            <strong>Plant them.</strong> Each seed goes into a garden plot. Different crops take
            different amounts of time to grow, so plant a mix and always have something growing.
          </li>
          <li>
            <strong>Wait for them to grow.</strong> Crops grow over time, and some keep producing
            fruit after the first harvest. A garden that is always growing is a garden that is
            always earning.
          </li>
          <li>
            <strong>Harvest and check the value.</strong> Before you sell, check what your harvest
            is worth with the{" "}
            <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              crop value calculator
            </Link>
            . Weight and mutations change the price enormously, so never sell blind.
          </li>
          <li>
            <strong>Sell, then reinvest.</strong> Spend your Sheckles on more and better seeds. The
            fastest growers are the players who reinvest everything in the early days instead of
            sitting on a pile of currency.
          </li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How Crop Value Works
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Every crop has a base value, defined at 1 kg. A Carrot is worth 10 at 1 kg; a Mango is
          worth 350 at 1 kg. But value does not grow in a straight line with weight — it grows with
          the square of the weight. A 2 kg fruit is worth about four times the 1 kg price, not
          twice. That is why two fruits of the same crop can sell for wildly different amounts, and
          why the heaviest fruit in your garden is often your most valuable one.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Base values differ hugely between crops. Cheap starter crops pay a little per fruit;
          high-value crops like Mango pay far more. The{" "}
          <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
            value list
          </Link>{" "}
          shows every crop&apos;s base value side by side, and the{" "}
          <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            crop value calculator
          </Link>{" "}
          prices any harvest by weight, mutations, quantity and friend boost. Use them before every
          big sale — guessing a price in this game is how players lose Sheckles.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          One more thing about weight: fruit keeps growing while it sits on the plant, so patience
          pays. Harvesting early gives you light fruit; letting a crop grow heavy before you pick
          it is one of the easiest ways to earn more without spending anything.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Mutations: Where the Real Money Is
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Mutations are the single biggest lever on crop value in Grow a Garden. They arrive
          through weather events — thunderstorms, Aurora Borealis, meteor showers — through
          mutation sprays, and through pet abilities. There are 173 mutations in the game, and they
          fall into two groups that work very differently.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          <strong>Growth variants</strong> — Silver (×5), Golden (×20) and Rainbow (×50) — change
          how the fruit grew. Only one variant can be on a fruit at a time. Golden and Rainbow can
          never be on the same fruit, full stop.{" "}
          <strong>Environmental mutations</strong> — Shocked (×100), Frozen (×10), Aurora (×90),
          Celestial (×120), Fractured (×92) and many more — add into a shared bracket: each one
          contributes its multiplier minus one. Shocked + Frozen is 1 + 99 + 9 = ×109, not ×1,000.
          The variant then multiplies the whole bracket.
        </p>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Worked example: a Mango (base 350) with Rainbow (×50) + Fractured (×92) has a combined
          multiplier of 50 × 92 = <strong>×4,600</strong>, so one Mango is worth{" "}
          <strong>350 × 4,600 = 1,610,000</strong>. Add Shocked (×100) and the bracket becomes 191,
          so Rainbow × 191 = <strong>×9,550</strong> — a single Mango worth 3,342,500. That is why
          players chase weather events and sprays: one good mutation can be worth more than a whole
          garden of plain crops.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          The full list of every mutation, its multiplier and how to get it is in the{" "}
          <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation guide
          </Link>
          , the stacking math is explained in the{" "}
          <Link href="/mutation-stacking-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation stacking guide
          </Link>
          , and you can price any combination instantly in the{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>
          .
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Pets: Helpers With a Price Tag
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Pets do more than follow you around — each one has an ability that helps your garden, and
          each pet has a value of its own that changes with its weight and age. A heavy, older pet
          is worth more than a light, young one of the same kind, and some pets are far more
          valuable than others. There are 59 pets tracked on this site, from common farm animals
          to rare event pets.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Before you buy, sell or trade a pet, check it in the{" "}
          <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            pet calculator
          </Link>
          . Enter the pet, its weight and its age and you get its real value — so you never sell a
          good pet cheap or overpay for a weak one.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Trading Fairly (and Not Getting Scammed)
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Trading is where beginners lose the most. A trade that looks even can be a disaster if
          one side&apos;s fruit is mutated and the other&apos;s is plain — a single Rainbow +
          Fractured Mango is worth 1,610,000, while a plain Mango is worth 350. The numbers are so
          far apart that eyeballing a trade is useless.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          The rule is simple: never accept a trade without pricing both sides. Put each item into
          the{" "}
          <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            trade calculator
          </Link>{" "}
          and it gives you a Win, Fair or Lose verdict based on real values, including mutations
          and weight. If the other player is rushing you, that is itself a reason to slow down and
          check.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Earning Sheckles Faster
        </h2>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>
            <strong>Let fruit grow heavy.</strong> Value scales with weight squared, so a little
            patience before harvesting pays off many times over.
          </li>
          <li>
            <strong>Never sell a mutated fruit at the plain price.</strong> Check every mutated
            harvest with the crop calculator first — a single mutation can be worth more than the
            rest of your garden combined.
          </li>
          <li>
            <strong>Play during weather events.</strong> Thunderstorms, Aurora Borealis and meteor
            showers are when mutations happen. Be in your garden when the sky changes.
          </li>
          <li>
            <strong>Reinvest early.</strong> Spend Sheckles on seeds, not on saving. The
            grow-sell-reinvest loop compounds: a bigger garden earns faster, which buys a bigger
            garden.
          </li>
          <li>
            <strong>Use the seed profit calculator.</strong> Before you spend on seeds, check which
            crop actually earns the most per plot with the{" "}
            <Link href="/seed-profit" className="text-[var(--primary)] hover:underline font-semibold">
              seed profit calculator
            </Link>
            .
          </li>
          <li>
            <strong>Keep up with updates.</strong> New events and crops arrive regularly — the{" "}
            <Link href="/changelog" className="text-[var(--primary)] hover:underline font-semibold">
              changelog
            </Link>{" "}
            tracks what changed on this site, and the event pages cover the big seasonal updates.
          </li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Common Beginner Mistakes
        </h2>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>
            <strong>Believing Golden + Rainbow stack.</strong> They don&apos;t — they are both
            growth variants, and only one applies. Any guide or calculator that multiplies them
            together (the old ×1,000 claim) is wrong.
          </li>
          <li>
            <strong>Multiplying environmental mutations together.</strong> Shocked (×100) +
            Frozen (×10) is ×109, not ×1,000. The mutations add above ×1 inside one bracket.
          </li>
          <li>
            <strong>Selling mutated fruit without checking.</strong> A mutated fruit can be worth
            thousands of times its plain price. Always price it first.
          </li>
          <li>
            <strong>Trading blind.</strong> If you don&apos;t know the value of what you&apos;re
            giving away, you are the one losing the trade. Check both sides every time.
          </li>
          <li>
            <strong>Harvesting too early.</strong> Light fruit sells cheap. Let crops grow heavy —
            weight squared is the quietest money-maker in the game.
          </li>
          <li>
            <strong>Trusting random value lists.</strong> Many sites still show the old wrong
            stacking math and stale multipliers. Cross-check against the wiki and against a
            calculator that uses the additive formula.
          </li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Tools to Use on This Site
        </h2>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>
            <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Crop value calculator
            </Link>{" "}
            — price any harvest by weight, mutations and quantity.
          </li>
          <li>
            <Link href="/pet-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Pet calculator
            </Link>{" "}
            — value any pet by weight, age and ability.
          </li>
          <li>
            <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Mutation calculator
            </Link>{" "}
            — stack any mutations and see the true combined multiplier.
          </li>
          <li>
            <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
              Trade calculator
            </Link>{" "}
            — Win, Fair or Lose verdict on any trade, both sides priced.
          </li>
          <li>
            <Link href="/value-list" className="text-[var(--primary)] hover:underline font-semibold">
              Value list
            </Link>{" "}
            — every crop and pet base value in one table.
          </li>
          <li>
            <Link href="/seed-profit" className="text-[var(--primary)] hover:underline font-semibold">
              Seed profit calculator
            </Link>{" "}
            — which seeds actually earn the most.
          </li>
          <li>
            <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
              Mutation guide
            </Link>{" "}
            — all 173 mutations, multipliers and how to get them.
          </li>
        </ul>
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
