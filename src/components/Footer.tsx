import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer-gradient mt-20 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4 group hover:opacity-90 transition-opacity">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background: 'var(--gradient-1)' }}>
                🌱
              </div>
              <div>
                <h3 className="font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--foreground)' }}>GAG Calculator</h3>
                <p className="text-xs" style={{ color: 'var(--muted)' }}>Grow A Garden Tools</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
              Free fan-made calculators and reference pages for Roblox Grow A Garden players, based on the data stored on this site.
            </p>
          </div>

          {/* Calculators */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: 'var(--foreground)' }}>Calculators</h4>
            <ul className="space-y-2">
              {[
                { href: "/crop-calculator", label: "🌾 Crop Value Calculator" },
                { href: "/mutation-calculator", label: "🧬 Mutation Calculator" },
                { href: "/pet-calculator", label: "🐾 Pet Calculator" },
                { href: "/elephant-calculator", label: "🐘 Elephant Calculator" },
                { href: "/trade-calculator", label: "🤝 Trade Calculator" },
                { href: "/seed-profit", label: "🌱 Seed Profit" },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: 'var(--foreground)' }}>Resources</h4>
            <ul className="space-y-2">
              {[
                { href: "/crop/carrot-value", label: "Crop Values" },
                { href: "/mutation/golden", label: "Mutation Guide" },
                { href: "/aurora-mutation", label: "🌌 Aurora Mutation Guide" },
                { href: "/pet/phoenix-stats", label: "Pet Stats" },
                { href: "/beginners-guide", label: "📖 Beginner's Guide" },
                { href: "/trading-guide", label: "🤝 Fair Trading Guide" },
                { href: "/mutation-stacking-guide", label: "📐 Mutation Stacking Guide" },
                { href: "/best-mutations-guide", label: "⭐ Best Mutations Guide" },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Community */}
          <div>
            <h4 className="font-semibold text-sm mb-4" style={{ color: 'var(--foreground)' }}>Company & Community</h4>
            <ul className="space-y-2">
              {[
                { href: "/about", label: "🏢 About Us" },
                { href: "/contact", label: "📧 Contact Us" },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a href="https://discord.gg/growagarden" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold transition-colors hover:underline text-[var(--primary)] flex items-center gap-1">
                  <span>💬 Join the Grow A Garden community on Discord →</span>
                </a>
              </li>
              <li className="pt-1">
                <a href="https://www.roblox.com/games/126884695634066/Grow-A-Garden" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>
                  🎯 Play on Roblox
                </a>
              </li>
              <li>
                <a href="https://www.pinterest.com/growagardencals/" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>
                  📌 Pinterest
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/growagardencalc/" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>
                  👥 Facebook
                </a>
              </li>
              <li>
                <a href="https://www.youtube.com/@GrowAGardenCalcs" target="_blank" rel="noopener noreferrer" className="text-sm transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>
                  ▶️ YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-xs" style={{ color: 'var(--muted)' }}>
            © 2026 GAG Calculator. Not affiliated with Roblox Corporation.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/about" className="text-xs transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>About Us</Link>
            <Link href="/contact" className="text-xs transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>Contact</Link>
            <Link href="/privacy" className="text-xs transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>Privacy Policy</Link>
            <Link href="/terms" className="text-xs transition-colors hover:text-[var(--primary)]" style={{ color: 'var(--muted)' }}>Terms of Service</Link>
          </div>
        </div>

        {/* Featured on badges */}
        <div className="mt-8 pt-6 flex flex-wrap items-center justify-center gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <a href="https://twelve.tools" target="_blank" rel="noopener noreferrer" title="Featured on Twelve Tools">
            <img src="https://twelve.tools/badge0-dark.svg" alt="Featured on Twelve Tools" width="200" height="54" loading="lazy" />
          </a>
          <a href="https://saaslineup.com/product/grow-a-garden-calculator?ref=badge" rel="dofollow">
            <img src="https://saaslineup.com/badge/grow-a-garden-calculator.svg" alt="Featured on SaaSLineup" width="182" height="46" loading="lazy" />
          </a>
        </div>
      </div>
    </footer>
  );
}
