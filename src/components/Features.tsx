import { FEATURES } from "@/lib/constants";

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-[#2563EB] text-xs font-semibold uppercase tracking-widest mb-4">
            Fonctionnalités
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-4">
            Des outils puissants pour{" "}
            <span className="gradient-text">propulser votre entreprise</span>
          </h2>
          <p className="text-[#64748B] text-lg">
            Tout ce qu&apos;il vous faut pour accepter les paiements et développer votre activité à Madagascar.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className="card-hover group relative bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-6 overflow-hidden"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Top accent line */}
              <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl mb-4 shadow-sm`}>
                {feature.icon}
              </div>

              <h3 className="text-base font-bold text-[#0F172A] mb-2">{feature.title}</h3>
              <p className="text-sm text-[#64748B] leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
