import { Metadata } from "next";
import { MUTATIONS } from "@/data/mutations";
import { CROPS } from "@/data/crops";
import { formatSourceDate, getDataUpdatedAt, getLatestSourceModifiedAt } from "@/lib/contentDates";
import Link from "next/link";
import AdUnit from "@/components/AdUnit";

const mutationDataUpdatedAt = getDataUpdatedAt("mutations");
const mutationPageUpdatedAt = getLatestSourceModifiedAt(["src/app/mutation/[slug]/page.tsx", "src/data/mutations.ts"]);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MUTATIONS.map(mut => ({
    slug: mut.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const mutation = MUTATIONS.find(m => m.id === slug);

  if (!mutation) {
    return { title: "Mutation Not Found" };
  }

  // CTR-optimized titles for high-impression zero-click mutations (strictly under 60 chars)
  const MUTATION_TITLE_OVERRIDES: Record<string, string> = {
    "shadow": "Shadow Mutation Grow A Garden – Multiplier & Guide (×70)",
    "rot": "Rotting Mutation Grow A Garden – Multiplier & Guide (×8)",
    "webbed": "Webbed Mutation Grow A Garden – Multiplier & Guide (×8)",
    "aurora": "Aurora Mutation Grow A Garden – Multiplier & Guide (×90)",
    "luminous": "Luminous Mutation Grow A Garden – Multiplier & Guide (×50)",
    "fractured": "Fractured Mutation Multiplier Grow A Garden – Guide (×92)",
  };
  let pageTitle = MUTATION_TITLE_OVERRIDES[mutation.id];
  if (!pageTitle) {
    pageTitle = `${mutation.name} Mutation – GAG Multiplier (×${mutation.multiplier})`;
    if (pageTitle.length >= 60) {
      pageTitle = `${mutation.name} Mutation – GAG (×${mutation.multiplier})`;
    }
  }
  const pageDesc = `${mutation.name}: ×${mutation.multiplier} is the multiplier listed in this Grow A Garden site's data. See calculation examples and try it in the free mutation calculator.`;
  const pageUrl = `https://growagardencalcs.com/mutation/${mutation.id}`;

  return {
    title: pageTitle,
    description: pageDesc,
    keywords: [`${mutation.name} mutation grow a garden`, `${mutation.name} mutation multiplier`, `grow a garden ${mutation.name} mutation`, `${mutation.name} mutation value`, `GAG mutation calculator`],
    alternates: {
      // Aurora has a dedicated standalone authority page — point canonical there to consolidate signals
      canonical: mutation.id === "aurora" ? `/aurora-mutation` : `/mutation/${mutation.id}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: pageUrl,
      siteName: "Grow A Garden Calculator",
      ...(mutationPageUpdatedAt ? { modifiedTime: mutationPageUpdatedAt.toISOString() } : {}),
      images: [
        {
          url: '/og-image.jpg',
          width: 1200,
          height: 630,
          alt: `${mutation.name} Mutation Guide`,
        }
      ],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDesc,
      images: ['/og-image.jpg'],
    },
  };
}

export default async function MutationPage({ params }: PageProps) {
  const { slug } = await params;
  const mutation = MUTATIONS.find(m => m.id === slug);

  if (!mutation) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--foreground)', fontFamily: 'var(--font-display)' }}>Mutation Not Found</h1>
        <p style={{ color: 'var(--muted)' }}>This mutation doesn&apos;t exist in our database.</p>
        <Link href="/mutation-calculator" className="btn-primary mt-6 inline-block">Go to Mutation Calculator</Link>
      </div>
    );
  }

  // Display name: use the first alias (e.g. "Rotting") when one exists, so the alias ranks too
  const displayName = mutation.aliases?.[0] ? `${mutation.aliases[0]} (${mutation.name})` : mutation.name;

  // Aurora has a dedicated standalone page — link there instead of /mutation/aurora
  const mutationHref = (id: string) => (id === "aurora" ? "/aurora-mutation" : `/mutation/${id}`);

  // Same category mutations
  const sameCat = MUTATIONS.filter(m => m.category === mutation.category && m.id !== mutation.id).slice(0, 8);

  // Example calculations with different crops
  const exampleCrops = CROPS.slice(0, 6);
  const exampleValues = exampleCrops.map(crop => ({
    crop,
    baseValue: crop.basePrice * 1, // weight = 1
    mutatedValue: crop.basePrice * 1 * mutation.multiplier,
  }));

  // Find combo mutations (mutations that combine with this one)
  const comboMutations = MUTATIONS.filter(m =>
    m.howToGet.toLowerCase().includes(mutation.name.toLowerCase()) ||
    mutation.howToGet.toLowerCase().includes(m.name.toLowerCase())
  ).filter(m => m.id !== mutation.id).slice(0, 6);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://growagardencalcs.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Mutations",
        "item": "https://growagardencalcs.com/mutation-calculator"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": mutation.name,
        "item": `https://growagardencalcs.com/mutation/${mutation.id}`
      }
    ]
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `How much does ${mutation.name} increase crop value in Grow A Garden?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `The ${mutation.name} mutation applies a ×${mutation.multiplier} multiplier to base crop value. For example, a 1,000 coin crop becomes worth ${(1000 * mutation.multiplier).toLocaleString()} coins.`
        }
      },
      {
        "@type": "Question",
        "name": `Does ${mutation.name} stack with other mutations?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": mutation.category === "Growth"
            ? `${mutation.name} is a growth variant — only one variant (Silver, Golden or Rainbow) can be active on a fruit at a time, so it cannot stack with Golden or Rainbow. It multiplies the environmental bracket instead: with Shocked (×100) alone it gives ${(mutation.multiplier * 100).toLocaleString()}×, and adding Frozen (×10) makes the bracket 109, so ${(mutation.multiplier * 109).toLocaleString()}× before weight scaling.`
            : `Yes! Environmental mutations add into a shared bracket. Combining ${mutation.name} (×${mutation.multiplier}) with Golden (×20) yields a total multiplier of ${(mutation.multiplier * 20).toLocaleString()}× before weight scaling — Golden is the variant and ${mutation.name} fills the bracket alone. Add a second environmental mutation and it adds (multiplier − 1) instead of multiplying.`
        }
      },
      ...(mutation.aliases?.[0] ? [
        {
          "@type": "Question",
          "name": `Is ${mutation.aliases[0]} the same as the ${mutation.name} mutation in Grow A Garden?`,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": `Yes — ${mutation.aliases[0]} is another name players use for the ${mutation.name} mutation (×${mutation.multiplier}).${mutation.aliases.length > 1 ? ` Players also search for it as ${mutation.aliases.slice(1).join(" or ")}.` : ""} This page covers ${mutation.aliases.length > 1 ? "all these names" : "both names"}.`
          }
        }
      ] : []),
    ]
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs mb-6" style={{ color: 'var(--muted)' }}>
        <Link href="/" className="hover:text-[var(--primary)] transition-colors">Home</Link>
        <span>/</span>
        <Link href="/mutation-calculator" className="hover:text-[var(--primary)] transition-colors">Mutations</Link>
        <span>/</span>
        <Link href="/mutation-guide" className="hover:text-[var(--primary)] transition-colors">Guide</Link>
        <span>/</span>
        <span style={{ color: mutation.color }}>{mutation.name}</span>
      </nav>

      {/* 1. Hero */}
      <div className="glass-card-static p-8 mb-8" style={{ borderColor: `${mutation.color}30` }}>
        <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: `${mutation.color}20`, border: `2px solid ${mutation.color}40` }}>
              <div className="w-8 h-8 rounded-full" style={{ background: mutation.color, boxShadow: `0 0 20px ${mutation.color}60` }} />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: mutation.color }}>
                🧬 Stored mutation data
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold" style={{ fontFamily: 'var(--font-display)', color: mutation.color }}>
                {displayName} Mutation Guide
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: `${mutation.color}15`, color: mutation.color }}>
                  {mutation.category}
                </span>
                <span className="text-2xl font-black" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
                  ×{mutation.multiplier} Multiplier
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full border" style={{ background: 'var(--surface-1)', borderColor: 'rgba(34,197,94,0.3)', color: 'var(--primary)' }}>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Mutation data last updated: {mutationDataUpdatedAt ? formatSourceDate(mutationDataUpdatedAt) : "Date unavailable"}</span>
          </div>
        </div>

        <div className="space-y-3 text-left">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--foreground)' }}>Description:</strong> {mutation.description}
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--foreground)' }}>How to Get (site record):</strong> {mutation.howToGet} Verify current game details before relying on this method.
          </p>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            <strong style={{ color: 'var(--foreground)' }}>Calculator example:</strong> The stored multiplier is <strong style={{ color: mutation.color }}>×{mutation.multiplier}</strong>. In this calculator&apos;s model, a 1,000-coin input becomes <strong style={{ color: 'var(--primary)' }}>{(1000 * mutation.multiplier).toLocaleString()} coins</strong> before other selected inputs.
          </p>
        </div>
      </div>

      {/* 2. Interactive Calculator Shortcut */}
      <div className="mb-8 p-4 rounded-2xl border flex flex-col sm:flex-row items-center justify-between gap-3 text-left" style={{ background: 'var(--surface-1)', borderColor: 'var(--glass-border)' }}>
        <div className="flex items-center gap-3">
          <span className="text-2xl">🧬</span>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--primary)]">Stack Multipliers Live</h3>
            <p className="text-xs text-[var(--muted)]">Try the stored {mutation.name} (×{mutation.multiplier}) multiplier with other selections in the site calculator.</p>
          </div>
        </div>
        <Link href="/mutation-calculator" className="btn-primary text-xs px-4 py-2 shrink-0">
          Open Stacking Engine →
        </Link>
      </div>

      {/* 3. Benchmark Mutation Comparison Box — Real Evidence */}
      <div className="glass-card-static p-6 mb-8 border-l-4" style={{ borderLeftColor: mutation.color }}>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <h3 className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--foreground)' }}>
            <span>⚡</span> {mutation.name} multiplier calculation example
          </h3>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold" style={{ background: 'rgba(34,197,94,0.15)', color: 'var(--primary)' }}>
            Calculated from stored mutation values
          </span>
        </div>
        <p className="text-xs leading-relaxed mb-3 text-left" style={{ color: 'var(--muted)' }}>
          Using the stored 100-coin Apple base value and a 10 kg input (100× weight factor), this calculator model applies <strong>{mutation.name} (×{mutation.multiplier})</strong> to produce{" "}
          <strong style={{ color: mutation.color }}>{(100 * 100 * mutation.multiplier).toLocaleString()} coins</strong>. 
          This is a formula illustration using the values stored on the site, not an in-game test or a trade-price ranking.
        </p>
        <div className="flex items-center gap-3 text-[11px] flex-wrap pt-2 border-t" style={{ borderColor: 'var(--glass-border)', color: 'var(--muted)' }}>
          <span>Multiplier data from the site&apos;s mutation table</span>
          <span>•</span>
          <span>📜 Formula used by this calculator</span>
        </div>
      </div>

      {/* 4. Value Examples Table */}
      <AdUnit slot={mutation.id.length % 2 ? "rectA" : "rectB"} />

      <div className="glass-card-static p-6 mb-8">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
          <h2 className="text-lg font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
            📊 {mutation.name} Value Examples (Weight = 1kg)
          </h2>
          <span className="text-xs font-bold px-2.5 py-1 rounded-md" style={{ background: 'rgba(59,130,246,0.15)', color: '#60a5fa', border: '1px solid rgba(59,130,246,0.3)' }}>
            Calculated using listed mutation multiplier
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <th className="text-left py-3 px-4 font-semibold" style={{ color: 'var(--muted)' }}>Crop</th>
                <th className="text-right py-3 px-4 font-semibold" style={{ color: 'var(--muted)' }}>Base Value</th>
                <th className="text-right py-3 px-4 font-semibold" style={{ color: mutation.color }}>With {mutation.name}</th>
                <th className="text-right py-3 px-4 font-semibold" style={{ color: 'var(--muted)' }}>Profit</th>
              </tr>
            </thead>
            <tbody>
              {exampleValues.map(ev => (
                <tr key={ev.crop.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <td className="py-3 px-4 font-medium" style={{ color: 'var(--foreground)' }}>
                    {ev.crop.emoji} {ev.crop.name}
                  </td>
                  <td className="py-3 px-4 text-right" style={{ color: 'var(--muted)' }}>
                    {ev.baseValue.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right font-bold" style={{ color: mutation.color }}>
                    {ev.mutatedValue.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right" style={{ color: 'var(--success)' }}>
                    +{((mutation.multiplier - 1) * 100).toFixed(0)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. How to Get & Mutation Mechanics */}
      <div className="glass-card-static p-6 sm:p-8 mb-8">
        <h2 className="text-xl font-bold mb-3 text-left" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          🔍 How the site describes {mutation.name}
        </h2>
        <p className="text-sm leading-relaxed text-left" style={{ color: 'var(--muted)' }}>
          The site&apos;s mutation record lists this method: <strong>{mutation.howToGet}</strong>. The record and multiplier may need checking against current in-game information. To see the site&apos;s calculated effect, enter the mutation in the <Link href="/mutation-calculator" className="text-[var(--primary)] hover:underline font-semibold">mutation calculator</Link>.
        </p>
      </div>

      {/* 6. Real Example / Case Study Box */}
      <div className="glass-card-static p-6 mb-8" style={{ background: 'rgba(34,197,94,0.03)', borderColor: 'rgba(34,197,94,0.2)' }}>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          <span>🧮</span> Worked calculation example: 10 kg with {mutation.name}
        </h2>
        <p className="text-xs leading-relaxed mb-4 text-left" style={{ color: 'var(--muted)' }}>
          This example applies the stored crop and mutation values in the site&apos;s calculator model; it is not a measured harvest:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
          <div className="p-3 rounded-xl border" style={{ background: 'var(--surface-1)', borderColor: 'var(--glass-border)' }}>
            <span className="text-[10px] uppercase font-bold text-[var(--muted)]">10kg Base Crop (e.g. Dragon Fruit)</span>
            <p className="text-sm font-bold font-mono text-[var(--foreground)] mt-1">500 × 10² = 50,000 coins</p>
          </div>
          <div className="p-3 rounded-xl border" style={{ background: 'var(--surface-1)', borderColor: 'var(--glass-border)' }}>
            <span className="text-[10px] uppercase font-bold" style={{ color: mutation.color }}>Apply {mutation.name} (×{mutation.multiplier})</span>
            <p className="text-sm font-bold font-mono mt-1" style={{ color: mutation.color }}>{(50000 * mutation.multiplier).toLocaleString()} coins</p>
          </div>
          <div className="p-3 rounded-xl border" style={{ background: 'var(--surface-1)', borderColor: 'var(--glass-border)' }}>
            <span className="text-[10px] uppercase font-bold text-[var(--primary)]">With 100% Friend Boost</span>
            <p className="text-sm font-black font-mono text-[var(--primary)] mt-1">{(50000 * mutation.multiplier * 2).toLocaleString()} coins</p>
          </div>
        </div>
      </div>

      {/* 7. Best Combination Strategy & Trading Advice */}
      <AdUnit slot="responsive" />

      <div className="glass-card-static p-6 mb-8">
        <h2 className="text-lg font-bold mb-4 text-left" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          💡 Try related calculators
        </h2>
        <div className="space-y-3 text-xs leading-relaxed text-left" style={{ color: 'var(--muted)' }}>
          <p>
            • In the site&apos;s model, selecting {mutation.name} (×{mutation.multiplier}) and Golden (×20) multiplies the two stored values to <strong>{(mutation.multiplier * 20).toLocaleString()}×</strong>. Whether a specific pair can occur together in game requires current game confirmation. Try inputs with <Link href="/crop/mango-value" className="text-[var(--primary)] font-semibold hover:underline">Mango</Link> or <Link href="/crop/dragon-fruit-value" className="text-[var(--primary)] font-semibold hover:underline">Dragon Fruit</Link> in the <Link href="/" className="text-[var(--primary)] font-semibold hover:underline">Grow A Garden Calculator</Link>.
          </p>
          <p>
            • A calculated value does not set a player-to-player trade price. You can compare the site&apos;s estimates with the <Link href="/trade-calculator" className="text-[var(--primary)] font-semibold hover:underline">GAG Trade Calculator</Link>, then consider current player offers separately.
          </p>
        </div>
      </div>

      {/* 7b. Stacking Math Explained (dynamic prose for topical depth) */}
      <div className="glass-card-static p-6 sm:p-8 mb-8">
        <h2 className="text-lg font-bold mb-4 text-left" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          📐 {mutation.name} Stacking Math, Explained
        </h2>
        <div className="space-y-3 text-xs leading-relaxed text-left" style={{ color: 'var(--muted)' }}>
          <p>
            A ×{mutation.multiplier} multiplier means every coin of base value becomes {mutation.multiplier} coins before
            weight scaling. On a 1&nbsp;kg Carrot (10 base), {mutation.name} alone pays {(10 * mutation.multiplier).toLocaleString()} coins;
            on a 1&nbsp;kg Diamond Fruit (10,000 base), it pays {(10000 * mutation.multiplier).toLocaleString()} coins. The
            mutation does not care which crop it lands on — the multiplier is identical, so it is always most profitable on
            your highest base-value harvest.
          </p>
          {mutation.category === "Growth" ? (
            <p>
              {mutation.name} is a growth variant — only one variant (Silver, Golden or Rainbow) can be active on a fruit
              at a time, so it can never pair with Golden or Rainbow. It multiplies the environmental bracket instead:
              with Shocked (×100) alone it gives <strong>{(mutation.multiplier * 100).toLocaleString()}×</strong> total —
              turning a 50,000-coin 10&nbsp;kg harvest into {(50000 * mutation.multiplier * 100).toLocaleString()} coins.
              Add Frozen (×10) and the bracket becomes 109, so <strong>{(mutation.multiplier * 109).toLocaleString()}×</strong>.
              Plan your stacks with our{" "}
              <Link href="/mutation-calculator" className="text-[var(--primary)] font-semibold hover:underline">mutation stacking calculator</Link>{" "}
              before committing seeds.
            </p>
          ) : (
            <p>
              Stacking is additive inside the bracket: {mutation.name} (×{mutation.multiplier}) paired with Rainbow (×50)
              reaches <strong>{(mutation.multiplier * 50).toLocaleString()}×</strong> total — Rainbow is the variant and{" "}
              {mutation.name} fills the bracket alone, turning a 50,000-coin 10&nbsp;kg harvest into{" "}
              {(50000 * mutation.multiplier * 50).toLocaleString()} coins. Add Shocked (×100) as well and the bracket
              becomes 1 + ({mutation.multiplier} − 1) + 99 = {(mutation.multiplier + 99).toLocaleString()} — it adds, it
              never multiplies the total. Plan your stacks with our{" "}
              <Link href="/mutation-calculator" className="text-[var(--primary)] font-semibold hover:underline">mutation stacking calculator</Link>{" "}
              before committing seeds.
            </p>
          )}
        </div>
      </div>

      {/* 8. Combo Mutations & Same Category (Contextual Internal Links) */}
      {comboMutations.length > 0 && (
        <div className="glass-card-static p-6 mb-8">
          <h2 className="text-lg font-bold mb-2 text-left" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
            🔗 Related Combo Mutations
          </h2>
          <p className="text-xs text-left mb-4" style={{ color: 'var(--muted)' }}>
            Mutations that synergize or share triggering soil conditions with {mutation.name}:
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {comboMutations.map(mut => (
              <Link
                key={mut.id}
                href={mutationHref(mut.id)}
                className="p-3 rounded-xl text-center transition-all hover:scale-105"
                style={{ background: `${mut.color}10`, border: `1px solid ${mut.color}25` }}
              >
                <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ background: mut.color }} />
                <p className="text-xs font-bold" style={{ color: mut.color }}>{mut.name}</p>
                <p className="text-lg font-extrabold" style={{ color: 'var(--foreground)', fontFamily: 'var(--font-display)' }}>×{mut.multiplier}</p>
                <p className="text-[10px] mt-1 truncate" style={{ color: 'var(--muted)' }}>{mut.howToGet}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Same Category */}
      <div className="glass-card-static p-6 mb-8">
        <h2 className="text-lg font-bold mb-2 text-left" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          🧬 More {mutation.category} Mutations
        </h2>
        <p className="text-xs text-left mb-4" style={{ color: 'var(--muted)' }}>
          Compare {mutation.name} (×{mutation.multiplier}) with other {mutation.category} modifiers, or test your harvest values in our <Link href="/" className="text-[var(--primary)] hover:underline font-semibold">GAG Calculator</Link>:
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {sameCat.map(mut => (
            <Link
              key={mut.id}
              href={mutationHref(mut.id)}
              className="p-3 rounded-xl flex items-center gap-3 transition-all hover:scale-[1.03]"
              style={{ background: 'var(--surface-1)', border: '1px solid var(--glass-border)' }}
            >
              <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: mut.color }} />
              <div className="min-w-0">
                <p className="text-xs font-bold truncate" style={{ color: 'var(--foreground)' }}>{mut.name}</p>
                <p className="text-xs" style={{ color: mut.color }}>×{mut.multiplier}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 9. FAQ Section (Unique Per Mutation) */}
      <AdUnit slot="banner" />

      <section className="glass-card-static p-6 sm:p-8 mb-8">
        <h2 className="text-xl font-bold mb-4 text-left" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>
          ❓ {mutation.name} Mutation — Frequently Asked Questions
        </h2>
        <div className="space-y-4 text-left">
          <div className="p-4 rounded-xl border" style={{ background: 'var(--surface-1)', borderColor: 'var(--glass-border)' }}>
            <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--foreground)' }}>
              How much does {mutation.name} increase crop value in Grow A Garden?
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
              The {mutation.name} mutation applies a <strong>×{mutation.multiplier} multiplier</strong> to base crop value. For example, a 1,000 coin crop becomes worth <strong>{(1000 * mutation.multiplier).toLocaleString()} coins</strong>.
            </p>
          </div>
          <div className="p-4 rounded-xl border" style={{ background: 'var(--surface-1)', borderColor: 'var(--glass-border)' }}>
            <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--foreground)' }}>
              Does {mutation.name} stack with Golden or Rainbow mutations?
            </h3>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
              {mutation.category === "Growth" ? (
                <>{mutation.name} is a growth variant — only one variant (Silver, Golden or Rainbow) can be active on a fruit at a time, so it cannot stack with Golden or Rainbow. It multiplies the environmental bracket instead: with Shocked (×100) alone it gives <strong>{(mutation.multiplier * 100).toLocaleString()}×</strong>, and adding Frozen (×10) makes the bracket 109, so <strong>{(mutation.multiplier * 109).toLocaleString()}×</strong> before weight scaling.</>
              ) : (
                <>Yes! Environmental mutations add into a shared bracket. Combining {mutation.name} (×{mutation.multiplier}) with Golden (×20) yields a total multiplier of <strong>{(mutation.multiplier * 20).toLocaleString()}×</strong> before weight scaling — Golden is the variant and {mutation.name} fills the bracket alone. Add a second environmental mutation and it adds (multiplier − 1) instead of multiplying.</>
              )}
            </p>
          </div>
          {mutation.aliases?.[0] && (
            <div className="p-4 rounded-xl border" style={{ background: 'var(--surface-1)', borderColor: 'var(--glass-border)' }}>
              <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--foreground)' }}>
                Is {mutation.aliases[0]} the same as the {mutation.name} mutation?
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
                Yes — {mutation.aliases[0]} is another name players use for the {mutation.name} mutation (×{mutation.multiplier}).{mutation.aliases.length > 1 ? ` Players also search for it as ${mutation.aliases.slice(1).join(" or ")}.` : ""} This page covers {mutation.aliases.length > 1 ? "all these names" : "both names"}.
              </p>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}
