import type { Metadata } from "next";
import Link from "next/link";
import { CROPS } from "@/data/crops";
import SeedCombinerTool from "./SeedCombinerTool";
import AdUnit from "@/components/AdUnit";

const seedCombinerTitle = "Seed Combiner Grow A Garden - Calculator & Fruit Mechanics";
const seedCombinerDesc = "The ultimate seed combiner grow a garden website tool. Calculate earnings for 18 watermelons, predict mutation algorithms, and master fruit mechanics.";
const seedCombinerUrl = "https://growagardencalcs.com/seed-combiner";

const seedCombinerFaqs = [
  {
    q: "What does the seed combiner do in Grow A Garden?",
    a: "The seed combiner fuses two seeds into a new seed, with a chance of producing a higher rarity tier than either input. Combining is the main way to obtain rare, epic and mythical seed strains without buying them directly.",
  },
  {
    q: "What are the seed combiner odds?",
    a: "Odds depend on the input tiers: fusing two Commons yields about 80% Common and 20% Uncommon, while two Rares can produce Epic or even Legendary results. Fusion catalysts (Silver, Golden, Rainbow) shift the odds upward by roughly 10% to 35%.",
  },
  {
    q: "Is it worth combining seeds or should I just buy better ones?",
    a: "It depends on the tier gap and catalyst cost. Combining duplicate low-tier seeds is usually worth it since the inputs are cheap, but chasing Legendary results without a catalyst burns through seeds fast. Run the profit math in our seed profit calculator before committing expensive inputs.",
  },
  {
    q: "Do combined seeds keep mutations?",
    a: "The seed produced by the combiner starts fresh — mutations apply to grown crops, not to seeds in your inventory. For maximum value, plant your best combined seeds during weather events and apply mutation sprays after they sprout.",
  },
];

const seedCombinerFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: seedCombinerFaqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export const metadata: Metadata = {
  title: seedCombinerTitle,
  description: seedCombinerDesc,
  keywords: ["seed combiner grow a garden website", "calculate earnings 18 watermelons", "grow a garden seed mechanics", "fruit mechanic calculator", "watermelon calculator"],
  alternates: { canonical: '/seed-combiner' },
  openGraph: {
    title: seedCombinerTitle,
    description: seedCombinerDesc,
    url: seedCombinerUrl,
    siteName: "Grow A Garden Calculator",
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: seedCombinerTitle,
      }
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: seedCombinerTitle,
    description: seedCombinerDesc,
    images: ['/og-image.png'],
  },
};

export default function SeedCombinerPage() {
  const highTierCrops = CROPS.filter(c => c.basePrice > 200).slice(0, 8);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(seedCombinerFaqSchema) }}
      />
      <div className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-black mb-4" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          🌱 Seed Combiner & <span style={{ background: 'var(--gradient-1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Fruit Mechanics</span>
        </h1>
        <p className="text-sm max-w-3xl mx-auto leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
          Welcome to the premier <strong>seed combiner grow a garden website</strong> hub. If you are looking to maximize your harvest yields, predict mutation algorithms, or specifically <strong>calculate earnings 18 watermelons</strong>, this is the interactive fruit mechanics engine you need. For general calculations, check out our main <Link href="/" className="text-[var(--primary)] hover:underline font-bold">Grow A Garden Calculator</Link>.
        </p>
        <p className="text-sm max-w-3xl mx-auto leading-relaxed" style={{ color: 'var(--muted)' }}>
          By merging base-level seed data with high-tier market economics, we can calculate exact profit margins. Use our interactive simulators below to test seed fusion probabilities, calculate <Link href="/crop/watermelon-value" className="text-[var(--primary)] hover:underline font-bold">Watermelon Value</Link> stack profit, check <Link href="/crop/mango-value" className="text-[var(--primary)] hover:underline font-bold">Mango Value</Link> calculations, and forecast mutation rates.
        </p>
      </div>

      {/* Interactive Tools Component */}
      <SeedCombinerTool />
      <AdUnit slot="responsive" />


      {/* Step-by-Step Guide: How does the seed combiner work? */}
      <div className="glass-card-static p-6 sm:p-8 mb-12 border" style={{ borderColor: 'var(--glass-border)' }}>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          <span>📖</span> How Does the Seed Combiner Work? (Step-by-Step)
        </h2>
        <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--muted)' }}>
          The seed combiner machine in Roblox <i>Grow A Garden</i> allows players to fuse lower-tier seeds into rare, epic, and mythical seed strains. Here is how the combination mechanics work in practice:
        </p>
        <ol className="space-y-4 text-sm mb-6" style={{ color: 'var(--muted)' }}>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: 'var(--primary)', color: 'black' }}>1</span>
            <div>
              <strong style={{ color: 'var(--foreground)' }}>Select Two Input Seeds:</strong> Place two seeds into the combiner slots. Fusing two seeds of the same tier yields a higher baseline probability for an upgraded tier.
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: 'var(--primary)', color: 'black' }}>2</span>
            <div>
              <strong style={{ color: 'var(--foreground)' }}>Apply Fusion Catalysts:</strong> Using catalysts (Silver, Golden, or Rainbow Catalyst) shifts outcome probabilities upward by 10% to 35%, significantly reducing Common tier fail rates.
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ background: 'var(--primary)', color: 'black' }}>3</span>
            <div>
              <strong style={{ color: 'var(--foreground)' }}>Harvest & Mutate:</strong> Once fused, plant your newly generated seed during favorable weather events (like Night Event or Solar Eclipse) with mutation sprays to maximize sell values.
            </div>
          </li>
        </ol>
      </div>

      <div className="grid sm:grid-cols-2 gap-8 mb-12">
        <div className="glass-card-static p-6">
          <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--foreground)' }}>Seed Combinations</h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
            The <strong>seed combiner mechanics</strong> in Grow A Garden rely on precise combinatorial rarity algorithms. Fusing two baseline seeds does not guarantee a linear progression; instead, the game computes the <strong>rarity tier differential</strong> to output the final crop seed.
          </p>
          <ul className="text-sm space-y-2" style={{ color: 'var(--muted)' }}>
            <li>• Common + Common = 80% Common, 20% Uncommon</li>
            <li>• Rare + Rare = 60% Rare, 35% Epic, 5% Legendary</li>
            <li>• Legendary + Epic = Requires high-tier catalyst</li>
          </ul>
        </div>
        <div className="glass-card-static p-6">
          <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--foreground)' }}>Fruit Mechanics</h3>
          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--muted)' }}>
            To calculate maximum <strong>fruit mechanics</strong> profit, players must factor in harvest time-decay and peak market prices. A high-yield fruit like Papaya or Dragon Fruit utilizes entirely different growth algorithms compared to early-game crops.
          </p>
          <Link href="/value-list" className="text-sm font-bold transition-colors hover:underline flex items-center gap-1" style={{ color: 'var(--primary)' }}>
            Check the Complete Value List <span>→</span>
          </Link>
        </div>
      </div>

      <div className="glass-card-static p-6">
        <h2 className="text-xl font-bold mb-6 text-center" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          Premium Fruits for Combination
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {highTierCrops.map(crop => (
            <Link 
              key={crop.id} 
              href={`/crop/${crop.id}-value`}
              className="p-4 rounded-xl text-center transition-all hover:scale-105"
              style={{ background: 'var(--surface-1)', border: '1px solid var(--glass-border)' }}
            >
              <div className="text-3xl mb-2">{crop.emoji}</div>
              <p className="text-xs font-bold truncate" style={{ color: 'var(--foreground)' }}>{crop.name}</p>
            </Link>
          ))}
        </div>
      </div>

      <AdUnit slot="rectB" />

      {/* FAQ */}
      <div className="glass-card-static p-6 sm:p-8 mt-12">
        <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          ❓ Seed Combiner — Frequently Asked Questions
        </h2>
        <div className="space-y-4 text-left">
          {seedCombinerFaqs.map((f) => (
            <div key={f.q} className="p-4 rounded-xl border" style={{ background: 'var(--surface-1)', borderColor: 'var(--glass-border)' }}>
              <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--foreground)' }}>
                {f.q}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                {f.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
