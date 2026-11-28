import type { Metadata } from "next";
import Link from "next/link";

const stackTitle = "Grow A Garden Mutation Multiplier: Stacking Guide";
const stackDesc =
  "Learn how mutation stacking works in Grow A Garden: only one growth variant applies, and environmental mutations add — Shocked ×100 + Frozen ×10 = ×109. Plus best combos.";
const stackUrl = "https://growagardencalcs.com/mutation-stacking-guide";

const stackFaqs = [
  {
    q: "Do mutations stack in Grow A Garden?",
    a: "Yes — but not by multiplying everything. Environmental mutations add above ×1: each one contributes (its multiplier − 1) to a shared bracket. Only one growth variant (Silver ×5, Golden ×20 or Rainbow ×50) can be active on a fruit at a time, and the variant multiplies the bracket.",
  },
  {
    q: "Do mutation multipliers add or multiply?",
    a: "Both — in different places. Environmental mutations add: Shocked (×100) + Frozen (×10) = 1 + 99 + 9 = ×109, not ×1,000. The growth variant multiplies the bracket: Golden (×20) with Shocked + Frozen gives 20 × 109 = ×2,180. Golden (×20) and Rainbow (×50) can never be on the same fruit — they are both growth variants.",
  },
  {
    q: "What is the best mutation stacking combo?",
    a: "The most accessible top combo is Rainbow (×50) + Fractured (×92) = 50 × 92 = ×4,600. Add Shocked (×100) and the bracket becomes 1 + 91 + 99 = 191, so Rainbow × 191 = ×9,550. The strongest single mutation is Goldsparkle (×500).",
  },
  {
    q: "How much is a Rainbow + Fractured Mango worth?",
    a: "Take a Mango with a base value of 350. With Rainbow (×50) + Fractured (×92), the multiplier is 50 × 92 = ×4,600, so one Mango is worth 350 × 4,600 = 1,610,000. Five are worth 8,050,000 — same crop, same garden, just the right mutations.",
  },
  {
    q: "Does Fractured stack with other mutations?",
    a: "Yes. Fractured (×92), made by combining Glitched + Plasma, adds into the environmental bracket with every other active mutation. With Rainbow (×50) it gives 50 × 92 = ×4,600; add Shocked (×100) as well and the bracket becomes 1 + 91 + 99 = 191.",
  },
  {
    q: "How do I calculate my stacked crop value?",
    a: "Use our mutation calculator to stack any combination and see the true multiplier, or the crop value calculator for a single harvest with weight, mutations, quantity and friend boost applied.",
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
    "grow a garden mutation multiplier",
    "mutation multiplier grow a garden",
    "grow a garden mutation stacking",
    "mutation stacking guide",
    "how to stack mutations grow a garden",
    "GAG mutation calculator",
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
          🧬 Grow A Garden Mutation Stacking Guide
        </h1>
        <p className="text-sm max-w-3xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
          Mutation stacking is the single biggest lever on crop value in Grow A Garden — and most
          players do the math completely wrong. Environmental mutations add above ×1 — they don&apos;t
          multiply each other. Only one growth variant applies, and it multiplies the bracket. This
          guide shows the exact formula, the best combos, and worked examples with real numbers.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          The Stacking Formula
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Final Value = Base Value × Weight² × Variant Multiplier × Environmental Bracket × (1 + Friend Boost) × Quantity.
          The environmental bracket is 1 + the sum of (each environmental mutation&apos;s multiplier − 1).
          Only one variant (Normal ×1, Silver ×5, Golden ×20 or Rainbow ×50) can be active at a time.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          That is why a stacked fruit is worth far more than a plain one — but the math is additive
          inside the bracket, not multiplicative: two strong environmental mutations on one crop add
          (Shocked + Frozen = ×109), they don&apos;t multiply into ×1,000. The classic textbook
          example is Golden (×20) with Shocked (×100) + Frozen (×10): 20 × 109 = ×2,180.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Worked Example: Mango
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          A Mango has a base value of 350. Give it Rainbow (×50) + Fractured (×92) and the
          combined multiplier is 50 × 92 = <strong>×4,600</strong>. One Mango is worth{" "}
          <strong>350 × 4,600 = 1,610,000</strong>. Five Mangoes are worth{" "}
          <strong>8,050,000</strong>.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Add Shocked (×100) to the same Mango and the bracket becomes 1 + 91 + 99 ={" "}
          <strong>191</strong> — Rainbow × 191 = <strong>×9,550</strong>, a single Mango worth{" "}
          <strong>350 × 9,550 = 3,342,500</strong>. Stack two or three top-tier mutations and the
          combined multiplier reaches the thousands, exactly as our{" "}
          <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            mutation calculator
          </Link>{" "}
          shows.
        </p>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          Best Stacking Combos
        </h2>
        <ul className="text-sm leading-relaxed space-y-2 list-disc pl-5" style={{ color: "var(--muted)" }}>
          <li>
            <strong>Rainbow (×50) + Fractured (×92) = ×4,600</strong> — Fractured comes from
            combining Glitched + Plasma.
          </li>
          <li>
            <strong>Rainbow + Shocked (×100) + Fractured = 50 × 191 = ×9,550</strong> — the bracket
            is 1 + 99 + 91 = 191.
          </li>
          <li>
            <strong>Golden (×20) + Shocked (×100) + Frozen (×10) = 20 × 109 = ×2,180</strong> — the
            textbook example.
          </li>
          <li>
            <strong>Goldsparkle (×500)</strong> — the strongest single mutation, from the Goldfinch
            mutation.
          </li>
          <li>
            <strong>High-tier singles:</strong> Extraterrestrial (×130), Celestial (×120),
            Shocked (×100), Aurora (×90, Aurora Borealis weather).
          </li>
        </ul>
      </div>

      <div className="glass-card-static p-6 sm:p-8 rounded-2xl border mb-8" style={{ borderColor: "var(--glass-border)" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ fontFamily: "var(--font-display)", color: "var(--foreground)" }}>
          How To Get Stackable Mutations
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Mutations arrive through weather events (Aurora, Meteor Shower, thunder), pet passive
          abilities, mutation sprays (Golden Spray, Rainbow Spray and more), and combination chains
          where two lower mutations merge into a higher-tier one.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Before you trade a stacked crop, run both sides through our{" "}
          <Link href="/trade-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            trade calculator
          </Link>{" "}
          for an instant Win / Fair / Lose verdict — a stacked crop is worth far more than a plain
          one, and most bad trades happen because the stack was never counted. See every multiplier
          in the{" "}
          <Link href="/mutation-guide" className="text-[var(--primary)] hover:underline font-semibold">
            mutation guide
          </Link>
          , or price a single harvest with the{" "}
          <Link href="/crop-calculator" className="text-[var(--primary)] hover:underline font-semibold">
            crop value calculator
          </Link>
          .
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
