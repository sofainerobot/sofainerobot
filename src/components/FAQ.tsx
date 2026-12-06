"use client";

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "Is the bot free?",
    answer:
      "Yes. SOFAINE ROBOT is free to use for basic features. Advanced tools, exclusive exploits, and premium AI models require a paid tier.",
  },
  {
    question: "How do I use the bot?",
    answer:
      "Open the bot via Telegram using the \"Open Bot\" button on the landing page, then follow the on-screen commands to start exploring.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. All communications are end-to-end encrypted and we never store or log your personal data on our servers.",
  },
  {
    question: "Which platforms are supported?",
    answer:
      "The bot works on Telegram (mobile and desktop), the web, and any device that can run a Telegram client.",
  },
  {
    question: "How do I report a bug or get support?",
    answer:
      "Reach out to us directly via our Telegram support channel linked on the landing page. We respond as fast as possible.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full max-w-2xl mt-16 mb-12 px-4">
      <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-1 shadow-[0_0_40px_rgba(0,0,0,0.6)] overflow-hidden group">
        {/* Decorative gradient glow on hover */}
        <div
          className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-purple-500/10 to-pink-500/10 blur-[60px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none"
        />
        <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10 tracking-widest font-[family-name:var(--font-orbitron)] uppercase">
          Frequently Asked Questions
        </h2>
        <div className="space-y-2.5 px-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-white/10 rounded-xl bg-white/5 transition-all duration-300 group/item hover:border-purple-500/40 hover:bg-white/10"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                className="w-full flex items-center justify-between px-6 py-4 text-left text-sm font-medium text-gray-200 hover:text-white transition-colors focus:outline-none"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`w-4 h-4 text-gray-500 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180 text-purple-400' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed border-t border-white/5">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-gray-500 uppercase tracking-wider">
        Have more questions? Reach out via Telegram.
      </p>
    </section>
  );
}
