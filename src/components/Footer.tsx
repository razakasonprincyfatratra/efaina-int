import Link from "next/link";
import Image from "next/image";
import { CONTACT, NAV_LINKS } from "@/lib/constants";

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0F172A] text-white">
      {/* Contact section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Left: contact info */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#06B6D4] text-xs font-semibold uppercase tracking-widest mb-6">
                Contactez-nous
              </div>
              <h2 className="text-3xl font-extrabold mb-4 leading-tight">
                Parlons de votre{" "}
                <span className="gradient-text">intégration</span>
              </h2>
              <p className="text-slate-400 mb-8">
                Notre équipe est disponible aux heures ouvrables pour vous accompagner.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-300">
                  <div className="w-9 h-9 rounded-lg bg-[#2563EB]/20 flex items-center justify-center text-[#2563EB] shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <a href={`mailto:${CONTACT.email}`} className="hover:text-[#06B6D4] transition-colors text-sm">
                    {CONTACT.email}
                  </a>
                </div>

                <div className="flex items-start gap-3 text-slate-300">
                  <div className="w-9 h-9 rounded-lg bg-[#7C3AED]/20 flex items-center justify-center text-[#7C3AED] shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="text-sm space-y-0.5">
                    {CONTACT.phones.map((p) => (
                      <a key={p} href={`tel:${p.replace(/\s/g, "")}`} className="block hover:text-[#06B6D4] transition-colors">
                        {p}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-300">
                  <div className="w-9 h-9 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center text-[#06B6D4] shrink-0">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span className="text-sm leading-relaxed">{CONTACT.address}</span>
                </div>
              </div>
            </div>

            {/* Right: contact form */}
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
              <h3 className="font-bold mb-4 text-sm text-slate-300 uppercase tracking-wide">Envoyez-nous un message</h3>
              <div className="space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Votre nom"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2563EB]/60 transition-colors"
                  />
                  <input
                    type="email"
                    placeholder="Adresse e-mail"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2563EB]/60 transition-colors"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Sujet"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2563EB]/60 transition-colors"
                />
                <textarea
                  rows={4}
                  placeholder="Message"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#2563EB]/60 transition-colors resize-none"
                />
                <button className="btn-shimmer w-full py-3 rounded-lg font-semibold text-sm text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors">
                  Envoyer le message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & tagline */}
          <div className="flex items-center gap-3">
            <Image
              src="https://efaina.com/img/logo-removed.png"
              alt="Efaina"
              width={28}
              height={28}
              className="object-contain brightness-0 invert"
              unoptimized
            />
            <div>
              <span className="font-bold text-white">Efaina</span>
              <span className="text-slate-500 text-xs ml-2">by Gestion Invest</span>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-4 text-xs text-slate-500">
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
            <Link href="https://efaina.com/privacy" className="hover:text-white transition-colors">
              Confidentialité
            </Link>
            <Link href="https://efaina.com/cgu" className="hover:text-white transition-colors">
              CGU
            </Link>
          </div>

          {/* Social + copyright */}
          <div className="flex items-center gap-3">
            <a
              href={CONTACT.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 hover:border-[#2563EB]/40 hover:bg-[#2563EB]/20 flex items-center justify-center transition-all"
              aria-label="Facebook"
            >
              <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-white/5 text-center text-xs text-slate-600">
          © 2026 Efaina. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
