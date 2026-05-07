export default function Page() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Payment Processor Health
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Monitor payment processor health<br />
          <span className="text-[#58a6ff]">before account suspension</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Real-time Stripe account health dashboard. Track risk signals, dispute rates, and transaction patterns — get alerted before Stripe pulls the plug.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Monitoring — $39/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">Cancel anytime. No contracts.</p>
        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[
            ["Dispute Rate", "Live tracking"],
            ["Risk Score", "AI-powered"],
            ["Webhook Events", "Real-time alerts"],
          ].map(([label, sub]) => (
            <div key={label} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-bold text-lg">{label}</div>
              <div className="text-xs text-[#8b949e] mt-1">{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$39</div>
          <div className="text-[#8b949e] text-sm mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Live Stripe account health dashboard",
              "Dispute & chargeback rate monitoring",
              "Risk score tracking & trend analysis",
              "Webhook event log & anomaly alerts",
              "Email alerts before thresholds breach",
              "Transaction pattern analysis",
            ].map((f) => (
              <li key={f} className="flex items-start gap-2">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              "How does it connect to my Stripe account?",
              "You provide a restricted Stripe API key with read-only access. We never store card data or initiate transactions — only read account health metrics.",
            ],
            [
              "What signals indicate account suspension risk?",
              "High dispute rates (>1%), elevated refund volumes, sudden transaction spikes, unusual geographic patterns, and policy violation flags are the primary indicators we track.",
            ],
            [
              "How quickly will I be alerted?",
              "Webhook events are processed in real-time. Email alerts fire within minutes of detecting a threshold breach, giving you time to act before Stripe does.",
            ],
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Stripe Health Monitor. Not affiliated with Stripe, Inc.
      </footer>
    </main>
  )
}
