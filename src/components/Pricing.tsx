import Link from "next/link";
import { PRICING_PLANS } from "@/lib/constants";

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-b from-[#2563EB]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-xs font-semibold uppercase tracking-widest mb-4">
            Tarification
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-4">
            Tarification{" "}
            <span className="gradient-text">simple et transparente</span>
          </h2>
          <p className="text-[#64748B] text-lg">
            Payez uniquement selon votre utilisation, en toute simplicité. Aucun frais caché.
          </p>
        </div>

        {/* Plans */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 flex flex-col ${
                plan.popular
                  ? "bg-gradient-to-b from-[#2563EB] to-[#1D4ED8] text-white shadow-2xl shadow-blue-500/30 scale-[1.02]"
                  : "bg-white border border-[#E2E8F0] text-[#0F172A] card-hover"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#06B6D4] text-white text-xs font-bold rounded-full shadow-lg uppercase tracking-wide">
                  Populaire
                </div>
              )}

              {/* Plan name */}
              <div className="mb-4">
                <h3 className={`text-sm font-bold uppercase tracking-widest mb-3 ${plan.popular ? "text-blue-200" : "text-[#64748B]"}`}>
                  {plan.name}
                </h3>
                <div className={`text-4xl font-extrabold ${plan.popular ? "text-white" : "gradient-text"}`}>
                  {plan.rate}
                </div>
                <div className={`text-sm mt-1 ${plan.popular ? "text-blue-200" : "text-[#64748B]"}`}>
                  {plan.rateLabel}
                </div>
              </div>

              {/* Divider */}
              <div className={`h-px mb-4 ${plan.popular ? "bg-white/20" : "bg-[#E2E8F0]"}`} />

              {/* Features */}
              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm">
                    <svg className={`w-4 h-4 mt-0.5 shrink-0 ${plan.popular ? "text-[#06B6D4]" : "text-[#2563EB]"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={plan.popular ? "text-blue-100" : "text-[#64748B]"}>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={plan.cta.href}
                className={`btn-shimmer block text-center px-5 py-3 rounded-xl font-semibold transition-all duration-200 text-sm ${
                  plan.popular
                    ? "bg-white text-[#2563EB] hover:bg-blue-50 shadow-lg"
                    : "bg-[#2563EB] text-white hover:bg-[#1D4ED8] shadow-md shadow-blue-500/20"
                }`}
              >
                {plan.cta.label}
              </Link>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-[#64748B] mt-8">
          Tous les prix sont indiqués en MGA. Les frais sont prélevés sur les transactions réussies uniquement.
        </p>
      </div>
    </section>
  );
}
