import Image from "next/image";
import { PROVIDERS } from "@/lib/constants";

export default function Providers() {
  return (
    <section id="providers" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-[#06B6D4] text-xs font-semibold uppercase tracking-widest mb-4">
            Fournisseurs pris en charge
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-4">
            Connecté aux{" "}
            <span className="gradient-text">3 grands opérateurs</span>
            {" "}de Madagascar
          </h2>
          <p className="text-[#64748B] text-lg">
            Touchez l&apos;ensemble du marché malgache avec une seule intégration.
          </p>
        </div>

        {/* Provider cards */}
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {PROVIDERS.map((provider) => (
            <div
              key={provider.name}
              className="card-hover group text-center bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-8 relative overflow-hidden"
            >
              {/* Background glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: `radial-gradient(circle at center, ${provider.color}08, transparent 70%)` }} />

              {/* Logo */}
              <div className="relative w-20 h-20 mx-auto mb-4 bg-white rounded-xl border border-[#E2E8F0] flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow overflow-hidden">
                <Image
                  src={provider.logo}
                  alt={provider.name}
                  fill
                  className="object-contain p-2"
                  unoptimized
                />
              </div>

              <h3 className="font-bold text-[#0F172A] mb-1">{provider.name}</h3>
              <p className="text-sm text-[#64748B]">{provider.description}</p>

              {/* Active badge */}
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Actif
              </div>
            </div>
          ))}
        </div>

        {/* Unified message */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-[#F8FAFC] border border-[#E2E8F0] rounded-full text-sm text-[#64748B]">
            <div className="flex -space-x-1">
              <div className="w-6 h-6 rounded-full bg-[#2563EB] border-2 border-white" />
              <div className="w-6 h-6 rounded-full bg-[#7C3AED] border-2 border-white" />
              <div className="w-6 h-6 rounded-full bg-[#06B6D4] border-2 border-white" />
            </div>
            <span>Un seul appel API pour les atteindre tous</span>
          </div>
        </div>
      </div>
    </section>
  );
}
