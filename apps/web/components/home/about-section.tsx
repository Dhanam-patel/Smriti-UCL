'use client';

import { useEffect, useState } from 'react';
import { FourPointStar } from './navbar';

const MESSAGES = [
  '/UCL/biodegradable Context synced to Pinecone namespace.',
  '/UCL/llm Retrieved 4 relevant vectors via read_context.',
  '/UCL/ucl-architecture Saved architecture decision via write_context.',
];

const STATS = [
  { value: '2', label: 'Core MCP tools' },
  { value: '100%', label: 'Namespace isolation' },
  { value: '1', label: 'Hosted MCP layer' },
  { value: '0', label: 'Context lock-in' },
];

export function AboutSection() {
  const [messageIndex, setMessageIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const currentMessage = MESSAGES[messageIndex];

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && charCount < currentMessage.length) {
      timeout = setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, 38);
    } else if (!isDeleting && charCount === currentMessage.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1800);
    } else if (isDeleting && charCount > 0) {
      timeout = setTimeout(() => {
        setCharCount((prev) => prev - 1);
      }, 22);
    } else if (isDeleting && charCount === 0) {
      setIsDeleting(false);
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length);
    }

    return () => clearTimeout(timeout);
  }, [charCount, isDeleting, currentMessage.length]);

  const displayedText = currentMessage.slice(0, charCount);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#121212] py-28 text-white sm:py-36"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Subtle Film Grain */}
      <div
        aria-hidden="true"
        className="bg-grain pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay"
      />

      {/* Subtle Vertical Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid w-full grid-cols-4 px-6 sm:px-8"
      >
        <div className="border-r border-white/[0.06]" />
        <div className="border-r border-white/[0.06]" />
        <div className="border-r border-white/[0.06]" />
        <div />
      </div>

      <div className="relative z-10 grid w-full grid-cols-1 gap-10 px-6 sm:px-8 md:grid-cols-12">
        {/* Left Label */}
        <div className="md:col-span-3">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-white/80">
            <FourPointStar className="h-3 w-3 text-white" />
            <span>About Us</span>
          </div>
        </div>

        {/* Right Content */}
        <div className="md:col-span-9 md:col-start-4">
          <h2 className="max-w-4xl text-2xl font-normal leading-[1.26] tracking-[-0.02em] text-white sm:text-3xl lg:text-[38px]">
            Smriti transforms disconnected AI sessions into persistent memory
            systems that store, isolate, and retrieve context—giving your agents
            the power to remember across every tool.
          </h2>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/60 sm:text-base">
            AI agents lose context between every conversation. Smriti connects
            directly to your Pinecone index, maps each{' '}
            <code className="font-mono text-white/80">/UCL/&lt;chat&gt;</code> to
            an isolated namespace, and exposes{' '}
            <code className="font-mono text-white/80">read_context</code> and{' '}
            <code className="font-mono text-white/80">write_context</code>{' '}
            through a single hosted MCP layer.
          </p>

          {/* Thinking / Prompt Box */}
          <div className="mt-12 max-w-4xl border border-white/[0.08] bg-white/[0.02] p-6">
            <div className="mb-4 animate-[pulse_2.8s_ease-in-out_infinite] text-xs font-medium text-white/45">
              Thinking
            </div>

            <div className="border border-white/[0.08] bg-[#0b0b0b] p-5">
              <p className="min-h-[24px] text-xs text-white/75 sm:text-sm">
                <span>{displayedText}</span>
                <span className="ml-0.5 inline-block h-4 w-[1.5px] animate-pulse bg-emerald-400 align-middle" />
              </p>

              <div className="mt-10 flex items-center justify-between">
                <span className="flex h-7 w-7 items-center justify-center border border-white/10 bg-white/[0.02] text-xs text-white/50">
                  +
                </span>
                <span className="flex h-7 w-7 items-center justify-center border border-white/10 bg-white/[0.02] text-xs text-white/50">
                  →
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Stats Block */}
      <div className="relative z-10 mt-32 border-t border-white/[0.06] py-20 sm:mt-40 sm:py-24">
        <div className="grid w-full grid-cols-2 gap-y-10 px-6 sm:px-8 md:grid-cols-4 md:pl-[15%]">
          {STATS.map((stat) => (
            <div key={stat.label} className="pr-6">
              <div className="text-4xl font-medium tracking-tight text-white sm:text-5xl">
                {stat.value}
              </div>
              <div className="mt-2 text-xs text-white/55 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Horizontal Divider + 3rd-Column Summary */}
      <div className="relative z-10 border-t border-white/[0.06]">
        <div className="grid w-full grid-cols-1 px-6 pt-12 sm:px-8 md:grid-cols-4">
          <div className="md:col-start-3 md:col-span-2">
            <p className="max-w-md text-lg leading-relaxed text-white/75 sm:text-[20px]">
              Smriti eliminates fragmented AI memory by connecting your Pinecone
              index, namespaces, and agents into one universal context layer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
