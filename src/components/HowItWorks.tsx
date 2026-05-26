import Link from "next/link";
import { HOW_IT_WORKS } from "@/lib/constants";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-[#F8FAFC] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#7C3AED]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#06B6D4]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-[#7C3AED] text-xs font-semibold uppercase tracking-widest mb-4">
            Comment ça fonctionne
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-4">
            Monétisez votre app en toute{" "}
            <span className="gradient-text">sécurité et simplicité</span>
          </h2>
          <p className="text-[#64748B] text-lg">
            Processus d&apos;intégration simple pour vous permettre de démarrer rapidement.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector lines (desktop) */}
          <div className="hidden md:block absolute top-10 left-1/3 right-1/3 h-px bg-gradient-to-r from-[#2563EB] to-[#7C3AED]" />

          {HOW_IT_WORKS.map((step, i) => (
            <div key={step.step} className="relative group">
              {/* Step number badge */}
              <div className="flex flex-col items-center md:items-start">
                <div className="relative mb-6">
                  <div className="w-20 h-20 rounded-2xl bg-white border-2 border-[#E2E8F0] group-hover:border-[#2563EB]/40 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:-translate-y-1">
                    <span className="font-mono text-2xl font-extrabold gradient-text">{step.step}</span>
                  </div>
                  {/* Glow dot */}
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#06B6D4] border-2 border-white shadow-sm group-hover:scale-125 transition-transform" />
                </div>

                <div className="text-center md:text-left">
                  <h3 className="text-lg font-bold text-[#0F172A] mb-2">{step.title}</h3>
                  <p className="text-[#64748B] leading-relaxed text-sm">{step.description}</p>
                </div>
              </div>

              {/* Arrow (mobile only) */}
              {i < HOW_IT_WORKS.length - 1 && (
                <div className="md:hidden flex justify-center my-6 text-[#E2E8F0]">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div className="mt-16 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-2xl p-8 lg:p-10 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 dots-bg opacity-10" />
          <div className="relative">
            <h3 className="text-2xl lg:text-3xl font-extrabold mb-3">
              Prêt à simplifier les paiements pour vos clients ?
            </h3>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              Rejoignez les entreprises qui transforment leur gestion des paiements avec Efaina à Madagascar.
            </p>
            <Link
              href="https://efaina.com/demand"
              className="btn-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-white text-[#2563EB] hover:bg-blue-50 transition-colors shadow-lg"
            >
              Demander votre accès sandbox gratuit
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
