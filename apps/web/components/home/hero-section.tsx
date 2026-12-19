'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FourPointStar } from './navbar';

const MARQUEE_ITEMS = [
  'Pinecone',
  '// MCP Protocol',
  '/UCL/<chat>',
  'read_context',
  'write_context',
  'Namespace Isolation',
];

const CAPABILITIES = [
  'Pinecone Sync',
  'Namespace Isolation',
  'MCP Context Layer',
  '/UCL/<chat> Routing',
  'Zero Lock-In',
  'Google Auth',
];

export function HeroSection() {
  const [bgMode, setBgMode] = useState<'default' | 'changed'>('default');

  const activeVideoSrc =
    bgMode === 'default' ? '/assets/BG/default.mp4' : '/assets/BG/changed.mp4';
  const previewVideoSrc =
    bgMode === 'default' ? '/assets/BG/changed.mp4' : '/assets/BG/default.mp4';

  const toggleBackground = () => {
    setBgMode((prev) => (prev === 'default' ? 'changed' : 'default'));
  };

  return (
    <section
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-black text-white"
      style={{ fontFamily: 'Inter, sans-serif' }}
    >
      {/* Fullscreen Background Video */}
      <video
        key={activeVideoSrc}
        src={activeVideoSrc}
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      {/* Cinematic Shadows & Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 shadow-[inset_0_0_140px_rgba(0,0,0,0.75)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121212] via-black/25 to-black/45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#121212] via-[#121212]/70 to-transparent"
      />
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

      {/* Main Left-Aligned Hero Content (Upper-Left Quadrant) */}
      <div className="relative z-10 w-full px-6 pt-32 pb-12 sm:px-8 sm:pt-36">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-medium tracking-[-0.035em] text-white sm:text-[64px] lg:text-[76px] lg:leading-[1.02]">
            Your memory,
            <br />
            connected everywhere.
          </h1>

          <p className="mt-5 max-w-[420px] text-[15px] leading-[1.55] text-white/75 sm:text-base">
            Connect your Pinecone vector database, create isolated{' '}
            <code className="font-mono text-white/95">/UCL/&lt;chat&gt;</code>{' '}
            contexts, and expose persistent memory to any AI agent through MCP.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/login"
              className="group inline-flex h-12 items-center justify-center gap-3.5 bg-white px-6 text-sm font-medium text-black shadow-lg shadow-black/25 transition-all hover:bg-white/95"
            >
              <span>Get Started</span>
              <FourPointStar className="h-3.5 w-3.5 rotate-45 text-black transition-transform duration-300 group-hover:rotate-90" />
            </Link>

            <Link
              href="/docs"
              className="group inline-flex h-12 items-center justify-center gap-3.5 border border-white/25 bg-black/35 px-6 text-sm font-medium text-white shadow-lg shadow-black/20 backdrop-blur-sm transition-all hover:border-white/45 hover:bg-white/10"
            >
              <span>Read Docs</span>
              <FourPointStar className="h-3.5 w-3.5 rotate-45 text-white transition-transform duration-300 group-hover:rotate-90" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Horizontal Sliding Marquee (Left) + Vertical Sliding List (Center) + BG Switcher (Right) */}
      <div className="relative z-10 grid w-full grid-cols-1 items-end gap-8 px-6 pb-8 sm:px-8 md:grid-cols-12">
        {/* Bottom-Left: Horizontal Sliding Marquee (50% larger) */}
        <div className="md:col-span-4 w-full max-w-[510px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
          <div className="flex w-max animate-marquee-x items-center gap-10 whitespace-nowrap text-base font-semibold tracking-wide text-white/80 sm:text-lg">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center gap-2.5">
                <FourPointStar className="h-3.5 w-3.5 text-white/55" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Bottom-Center: Vertical Sliding Capability List (50% larger) */}
        <div className="md:col-span-4 flex md:justify-center">
          <div className="h-48 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
            <div className="flex flex-col gap-4 animate-marquee-y text-xl font-medium text-white/85 sm:text-[22px]">
              {[...CAPABILITIES, ...CAPABILITIES].map((cap, idx) => (
                <span key={`${cap}-${idx}`} className="whitespace-nowrap">
                  {cap}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom-Right: Interactive Background Video Switcher */}
        <div className="md:col-span-4 flex md:justify-end">
          <button
            type="button"
            onClick={toggleBackground}
            title="Switch background scene"
            aria-label="Switch background scene"
            className="group relative h-28 w-40 shrink-0 overflow-hidden border border-white/25 bg-black/50 shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-all hover:scale-[1.03] hover:border-white/60 sm:h-32 sm:w-48"
          >
            <video
              key={previewVideoSrc}
              src={previewVideoSrc}
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute bottom-1.5 right-1.5 bg-black/65 px-1.5 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-sm">
              {bgMode === 'default' ? 'Alt Scene' : 'Default'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
