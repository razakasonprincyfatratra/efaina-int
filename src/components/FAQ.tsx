"use client";
import { useState } from "react";
import Link from "next/link";
import { FAQ_ITEMS } from "@/lib/constants";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 text-[#06B6D4] text-xs font-semibold uppercase tracking-widest mb-4">
            FAQ
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] leading-tight mb-4">
            Questions{" "}
            <span className="gradient-text">fréquemment posées</span>
          </h2>
          <p className="text-[#64748B] text-lg">
            Tout ce que vous devez savoir sur Efaina.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={i}
                className={`bg-white rounded-xl border transition-all duration-200 overflow-hidden ${
                  isOpen ? "border-[#2563EB]/30 shadow-md shadow-blue-500/5" : "border-[#E2E8F0] hover:border-[#2563EB]/20"
                }`}
              >
                <button
                  className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-semibold text-[#0F172A] text-sm"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                >
                  <span>{item.question}</span>
                  <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200 ${
                    isOpen ? "bg-[#2563EB] text-white rotate-45" : "bg-[#F1F5F9] text-[#64748B]"
                  }`}>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 pb-4 text-sm text-[#64748B] leading-relaxed border-t border-[#F1F5F9] pt-3">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center p-8 bg-white border border-[#E2E8F0] rounded-2xl">
          <p className="font-semibold text-[#0F172A] mb-2">Vous avez encore des questions ?</p>
          <p className="text-sm text-[#64748B] mb-4">Notre équipe est disponible pour vous accompagner.</p>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] transition-colors text-sm"
          >
            Contactez notre équipe
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
