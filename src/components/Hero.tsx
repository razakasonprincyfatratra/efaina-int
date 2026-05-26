import Link from "next/link";
import Image from "next/image";
import { HERO } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#F8FAFC]">
      {/* Dot grid background */}
      <div className="absolute inset-0 dots-bg opacity-60" />

      {/* Gradient orbs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-[#2563EB]/8 blur-3xl pointer-events-none" />
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#7C3AED]/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 w-[400px] h-[400px] rounded-full bg-[#06B6D4]/6 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left column */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="animate-fade-in-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#E2E8F0] bg-white shadow-sm text-sm font-medium text-[#2563EB]">
              <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
              {HERO.badge}
            </div>

            {/* Heading */}
            <h1 className="animate-fade-in-up delay-100 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-[#0F172A] tracking-tight">
              La seule{" "}
              <span className="gradient-text">API unifiée</span>
              {" "}pour tous les opérateurs Mobile Money{" "}
              <span className="gradient-text">à Madagascar.</span>
            </h1>

            {/* Description */}
            <p className="animate-fade-in-up delay-200 text-lg text-[#64748B] leading-relaxed max-w-xl">
              Offrez plus de choix à vos clients : intégrez{" "}
              <strong className="text-[#0F172A] font-semibold">Airtel Money, MVola, Orange Money</strong>{" "}
              en un seul point d&apos;accès, rapide et sécurisé. Profitez de notre{" "}
              <strong className="text-[#0F172A] font-semibold">sandbox gratuit</strong> pour démarrer immédiatement.
            </p>

            {/* CTA buttons */}
            <div className="animate-fade-in-up delay-300 flex flex-col sm:flex-row gap-3">
              <Link
                href={HERO.ctaPrimary.href}
                className="btn-shimmer inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] text-base"
              >
                {HERO.ctaPrimary.label}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href={HERO.ctaSecondary.href}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-[#2563EB] bg-white border border-[#E2E8F0] hover:border-[#2563EB]/30 hover:bg-blue-50 transition-all duration-200 text-base"
              >
                {HERO.ctaSecondary.label}
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
            </div>

            {/* Stats */}
            <div className="animate-fade-in-up delay-400 flex flex-wrap gap-6 pt-2">
              {HERO.stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl font-extrabold gradient-text">{stat.value}</div>
                  <div className="text-xs text-[#64748B] font-medium mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Trusted by */}
            <div className="animate-fade-in-up delay-500">
              <p className="text-xs font-semibold text-[#64748B] uppercase tracking-widest mb-4">
                De nombreuses entreprises nous font confiance
              </p>
              <div className="flex flex-wrap items-center gap-6">
                {HERO.trustedBy.map((company) => (
                  <a
                    key={company.name}
                    href={company.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-50 hover:opacity-80 transition-opacity grayscale hover:grayscale-0"
                    aria-label={company.name}
                  >
                    <Image
                      src={company.logo}
                      alt={company.name}
                      width={100}
                      height={32}
                      className="h-7 w-auto object-contain"
                      unoptimized
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right column — visual card */}
          <div className="animate-fade-in-up delay-300 lg:flex justify-center hidden">
            <div className="relative w-full max-w-md pb-8 pl-8">
              {/* Main card */}
              <div className="relative bg-white rounded-2xl shadow-2xl shadow-slate-200/80 border border-[#E2E8F0] p-6 animate-float">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-xs font-semibold text-[#64748B] uppercase tracking-widest mb-1">Tableau de bord</div>
                    <div className="text-lg font-bold text-[#0F172A]">Transactions aujourd&apos;hui</div>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/10 flex items-center justify-center text-[#2563EB]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                </div>

                {/* Chart bars */}
                <div className="flex items-end gap-1.5 h-24 mb-6">
                  {[40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100].map((h, i) => (
                    <div key={i} className="flex-1 rounded-sm transition-all" style={{
                      height: `${h}%`,
                      background: i === 11
                        ? "linear-gradient(180deg, #2563EB, #7C3AED)"
                        : i % 3 === 0 ? "#DBEAFE" : "#EDE9FE",
                    }} />
                  ))}
                </div>

                {/* Operators */}
                <div className="space-y-3">
                  {[
                    { name: "Airtel Money", pct: 38, color: "#2563EB" },
                    { name: "MVola", pct: 35, color: "#7C3AED" },
                    { name: "Orange Money", pct: 27, color: "#06B6D4" },
                  ].map((op) => (
                    <div key={op.name}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="font-medium text-[#0F172A]">{op.name}</span>
                        <span className="text-[#64748B]">{op.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#F1F5F9]">
                        <div className="h-full rounded-full transition-all" style={{ width: `${op.pct}%`, backgroundColor: op.color }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="mt-4 pt-4 border-t border-[#F1F5F9] flex justify-between items-center">
                  <span className="text-sm text-[#64748B]">Total traité</span>
                  <span className="text-lg font-extrabold gradient-text">4 850 000 MGA</span>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#7C3AED] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg animate-pulse-glow">
                ✓ 3 opérateurs actifs
              </div>


            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
