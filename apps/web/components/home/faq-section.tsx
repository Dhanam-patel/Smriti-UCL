'use client';

import { useState } from 'react';
import { FourPointStar } from './navbar';

const MARQUEE_WORDS = ['FAQ', 'FAQ', 'FAQ', 'FAQ', 'FAQ'];

const FAQS = [
  {
    question: 'What does Smriti actually do?',
    answer:
      'Smriti is a Universal Context Layer (UCL) that connects your own Pinecone vector database to any MCP-compatible AI agent, giving your tools persistent, isolated memory.',
  },
  {
    question: 'How does /UCL/<chat> context routing work?',
    answer:
      'Each UCL chat maps to a dedicated Pinecone namespace. When your AI client routes /UCL/<chat>, Smriti scopes read_context and write_context strictly to that namespace.',
  },
  {
    question: 'Do you store or duplicate my vector data?',
    answer:
      'No. Your embeddings and context live in your own Pinecone index. Smriti only stores control-plane metadata like your account, chats, and MCP connection.',
  },
  {
    question: 'Is my Pinecone API key or context exposed to others?',
    answer:
      'Never. Every request authenticates to your Google-linked UCL account with RLS isolation, and Pinecone credentials remain strictly server-side.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-t border-black/[0.08] bg-[#f4f4f4] pt-20 text-[#111111] sm:pt-28"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Subtle Film Grain */}
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none absolute inset-0 opacity-[0.03] mix-blend-multiply"
      />

      {/* Subtle Vertical Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid w-full grid-cols-4 px-6 sm:px-8"
      >
        <div className="border-r border-black/[0.06]" />
        <div className="border-r border-black/[0.06]" />
        <div className="border-r border-black/[0.06]" />
        <div />
      </div>

      {/* Top Large Repeating FAQ Marquee */}
      <div className="relative z-10 overflow-hidden border-t border-b border-black/[0.08] py-10 sm:py-12">
        <div className="flex w-max animate-marquee-x">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center gap-20 pr-20 whitespace-nowrap text-5xl font-medium tracking-tight text-[#111111] sm:text-6xl lg:text-7xl"
            >
              {MARQUEE_WORDS.map((word, idx) => (
                <span key={`${dup}-${idx}`} className="flex items-center gap-20">
                  <FourPointStar className="h-14 w-14 rotate-45 text-[#111111] sm:h-16 sm:w-16" />
                  <span>{word}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Accordion Rows (Columns 2–4) */}
      <div className="relative z-10 grid w-full grid-cols-1 px-6 pb-20 sm:px-8 sm:pb-28 lg:grid-cols-4">
        <div className="hidden lg:block" />

        <div className="divide-y divide-black/[0.08] border-b border-black/[0.08] lg:col-span-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className="group">
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-stretch text-left transition-colors hover:bg-black/[0.015]"
                >
                  {/* Left Number Cell */}
                  <div className="flex w-20 shrink-0 items-center justify-center border-r border-black/[0.08] py-8 sm:w-24">
                    <span className="font-mono text-sm font-medium text-black/45">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Question & Answer */}
                  <div className="flex flex-1 flex-col justify-center px-6 py-8 sm:px-10">
                    <h3 className="text-base font-medium tracking-tight text-[#111111] sm:text-lg">
                      {item.question}
                    </h3>

                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pt-3 max-w-2xl text-sm leading-relaxed text-black/60">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right + / × Button */}
                  <div className="flex items-center pr-2 sm:pr-4">
                    <span className="flex h-8 w-8 items-center justify-center border border-black/10 bg-black/[0.02] text-sm text-black/70">
                      <span
                        className={`inline-block transition-transform duration-300 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      >
                        +
                      </span>
                    </span>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
