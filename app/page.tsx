export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">

      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          API Monitoring
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Detect Oversized API Responses<br />
          <span className="text-[#58a6ff]">Costing You Money</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Connect your APIs and instantly surface bloated payloads. Get real-time alerts, cost impact analysis, and actionable optimization strategies — before your cloud bill surprises you.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Optimizing — $9/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required to explore. Cancel anytime.</p>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#21262d] rounded-xl bg-[#161b22] p-6">
          <div>
            <div className="text-2xl font-bold text-white">83%</div>
            <div className="text-xs text-[#8b949e] mt-1">of APIs return unused fields</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">4×</div>
            <div className="text-xs text-[#8b949e] mt-1">avg payload reduction possible</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">$0</div>
            <div className="text-xs text-[#8b949e] mt-1">wasted bandwidth after tuning</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl bg-[#161b22] p-8 text-center shadow-lg">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Unlimited API endpoints</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Real-time payload alerts</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Cost impact analysis</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Optimization recommendations</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> SDK + webhook integration</li>
            <li className="flex items-center gap-2"><span className="text-[#58a6ff] font-bold">✓</span> Email & Slack notifications</li>
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="border border-[#21262d] rounded-lg bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">How does the integration work?</h3>
            <p className="text-sm text-[#8b949e]">Drop our lightweight SDK into your backend or point a webhook at our endpoint. We capture response metadata — size, headers, timing — without storing sensitive payload data.</p>
          </div>
          <div className="border border-[#21262d] rounded-lg bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">What kind of optimizations do you suggest?</h3>
            <p className="text-sm text-[#8b949e]">We detect unused fields, redundant nesting, missing compression, and over-fetching patterns. Each alert includes a concrete fix with an estimated bandwidth and cost saving.</p>
          </div>
          <div className="border border-[#21262d] rounded-lg bg-[#161b22] p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel from your billing dashboard at any time. You keep access until the end of your billing period with no questions asked.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} API Response Size Optimizer. All rights reserved.
      </footer>
    </main>
  )
}
