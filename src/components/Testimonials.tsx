import Image from "next/image";
import { TESTIMONIALS } from "@/lib/constants";

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-50 text-[#7C3AED] text-xs font-semibold uppercase tracking-widest mb-4">
            Témoignages
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-4">
            Ce que disent{" "}
            <span className="gradient-text">nos clients</span>
          </h2>
          <p className="text-[#64748B] text-lg">
            Des entreprises à Madagascar font confiance à Efaina pour leurs solutions de paiement.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              className="card-hover group relative bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 flex flex-col"
            >
              {/* Quote icon */}
              <div className="text-4xl text-[#2563EB]/20 font-serif leading-none mb-4">&ldquo;</div>

              {/* Quote */}
              <p className="text-[#0F172A] leading-relaxed mb-6 flex-1 text-sm">
                {t.quote}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#E2E8F0]">
                <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#E2E8F0] shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0F172A]">{t.name}</div>
                  <div className="text-xs text-[#64748B]">{t.role}</div>
                </div>
                {/* Stars */}
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
