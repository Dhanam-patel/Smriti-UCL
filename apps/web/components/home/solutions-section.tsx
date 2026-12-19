'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FourPointStar } from './navbar';

const MARQUEE_WORDS = ['Solutions', 'Solutions', 'Solutions', 'Solutions'];

const PROBLEMS = [
  {
    num: '01',
    problem: 'AI agents forget everything between sessions',
    solution:
      'Smriti connects your Pinecone vector database to any MCP-compatible AI client so context persists across every conversation.',
  },
  {
    num: '02',
    problem: 'Contexts bleed across unrelated projects',
    solution:
      'Every /UCL/<chat> maps to an isolated Pinecone namespace, keeping project memory strictly separated.',
  },
  {
    num: '03',
    problem: 'Per-user MCP servers are hard to manage',
    solution:
      'One hosted UCL MCP service authenticates each user token and resolves their own Pinecone index automatically.',
  },
  {
    num: '04',
    problem: 'Dashboard and agents drift out of sync',
    solution:
      'Both the Smriti dashboard and MCP tools (read_context, write_context) operate on the exact same Pinecone namespace.',
  },
  {
    num: '05',
    problem: 'Vendor lock-in traps your vector embeddings',
    solution:
      'Bring your own Pinecone index. Smriti manages routing and access without ever duplicating or locking away your data.',
  },
  {
    num: '06',
    problem: 'Credentials and user data risk exposure',
    solution:
      'Every request authenticates to your UCL account first—Pinecone API keys stay server-side and are never exposed to the browser.',
  },
];

function ProblemGeometry({ index }: { index: number }) {
  const shapes = [
    // 01: Overlapping circles (persistent memory)
    <svg key="0" viewBox="0 0 200 200" fill="none" className="h-[80%] w-[80%] text-[#111111]" aria-hidden="true">
      <circle cx="100" cy="78" r="48" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="122" r="48" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="78" cy="100" r="48" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="122" cy="100" r="48" stroke="currentColor" strokeWidth="1.5" />
    </svg>,
    // 02: Nested isolated squares (namespace isolation)
    <svg key="1" viewBox="0 0 200 200" fill="none" className="h-[80%] w-[80%] text-[#111111]" aria-hidden="true">
      <rect x="36" y="36" width="128" height="128" stroke="currentColor" strokeWidth="1.5" />
      <rect x="58" y="58" width="84" height="84" stroke="currentColor" strokeWidth="1.5" />
      <rect x="80" y="80" width="40" height="40" stroke="currentColor" strokeWidth="1.5" />
    </svg>,
    // 03: Hub & spoke nodes (single hosted MCP layer)
    <svg key="2" viewBox="0 0 200 200" fill="none" className="h-[80%] w-[80%] text-[#111111]" aria-hidden="true">
      <circle cx="100" cy="100" r="22" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="40" r="12" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="160" r="12" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="40" cy="100" r="12" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="160" cy="100" r="12" stroke="currentColor" strokeWidth="1.5" />
      <line x1="100" y1="52" x2="100" y2="78" stroke="currentColor" strokeWidth="1.5" />
      <line x1="100" y1="122" x2="100" y2="148" stroke="currentColor" strokeWidth="1.5" />
      <line x1="52" y1="100" x2="78" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="122" y1="100" x2="148" y2="100" stroke="currentColor" strokeWidth="1.5" />
    </svg>,
    // 04: Interlocking diamonds (dashboard & MCP in sync)
    <svg key="3" viewBox="0 0 200 200" fill="none" className="h-[80%] w-[80%] text-[#111111]" aria-hidden="true">
      <polygon points="100,32 152,84 100,136 48,84" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="100,64 152,116 100,168 48,116" stroke="currentColor" strokeWidth="1.5" />
    </svg>,
    // 05: Stacked isometric planes (BYO Pinecone, zero lock-in)
    <svg key="4" viewBox="0 0 200 200" fill="none" className="h-[80%] w-[80%] text-[#111111]" aria-hidden="true">
      <polygon points="100,36 164,68 100,100 36,68" stroke="currentColor" strokeWidth="1.5" />
      <polyline points="36,100 100,132 164,100" stroke="currentColor" strokeWidth="1.5" />
      <polyline points="36,132 100,164 164,132" stroke="currentColor" strokeWidth="1.5" />
    </svg>,
    // 06: Protected 4-quadrant grid (server-side credential isolation)
    <svg key="5" viewBox="0 0 200 200" fill="none" className="h-[80%] w-[80%] text-[#111111]" aria-hidden="true">
      <circle cx="100" cy="100" r="64" stroke="currentColor" strokeWidth="1.5" />
      <line x1="100" y1="36" x2="100" y2="164" stroke="currentColor" strokeWidth="1.5" />
      <line x1="36" y1="100" x2="164" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="16" fill="#eaeaea" stroke="currentColor" strokeWidth="1.5" />
    </svg>,
  ];

  return (
    <div className="relative flex aspect-square w-full items-center justify-center bg-[#eaeaea] p-8">
      {shapes.map((shape, i) => (
        <div
          key={i}
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
            i === index ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          {shape}
        </div>
      ))}
    </div>
  );
}

export function SolutionsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-[#f4f4f4] pt-28 text-[#111111] sm:pt-36"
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

      {/* Main Content: Label + 60% Text/CTA + 40% Code Demo */}
      <div className="relative z-10 w-full px-6 pb-24 sm:px-8 sm:pb-28">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-black/80">
            <FourPointStar className="h-3 w-3 text-black" />
            <span>Solutions</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left 60% (7 of 12 cols): Text + Button */}
          <div className="lg:col-span-7">
            <h2 className="max-w-3xl text-2xl font-normal leading-[1.24] tracking-[-0.025em] text-[#111111] sm:text-3xl lg:text-[36px]">
              Smriti turns your Pinecone index into a universal memory layer
              that every AI agent can read from and write to—with zero context
              mixing.
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-relaxed text-black/60 sm:text-base">
              Route any prompt with{' '}
              <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-xs text-black/85 sm:text-sm">
                /UCL/&lt;chat&gt;
              </code>{' '}
              to target an isolated Pinecone namespace. One hosted MCP
              endpoint, two clean tools, complete user isolation.
            </p>

            <div className="mt-8">
              <Link
                href="/login"
                className="group inline-flex h-12 items-center justify-center gap-3.5 bg-[#111111] px-6 text-sm font-medium text-white shadow-lg shadow-black/10 transition-all hover:bg-black/85"
              >
                <span>Get Started</span>
                <FourPointStar className="h-3.5 w-3.5 rotate-45 text-white transition-transform duration-300 group-hover:rotate-90" />
              </Link>
            </div>
          </div>

          {/* Right 40% (5 of 12 cols): Code Demo Card */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-black/10 bg-[#111111] text-white shadow-2xl shadow-black/10">
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <span className="font-mono text-[11px] text-white/50">
                  mcp-client.json
                </span>
              </div>

              <div className="p-5 font-mono text-xs leading-relaxed text-white/80">
                <p className="text-white/40">{`// 1. Agent routes /UCL/biodegradable`}</p>
                <pre className="mt-2 overflow-x-auto text-emerald-400">
{`{
  "tool": "read_context",
  "arguments": {
    "chat": "biodegradable",
    "query": "PLA composting specs"
  }
}`}
                </pre>

                <div className="my-4 border-t border-white/10" />

                <p className="text-white/40">{`// 2. Pinecone namespace response`}</p>
                <pre className="mt-2 overflow-x-auto text-white/75">
{`{
  "namespace": "biodegradable",
  "matches": [
    "58°C industrial composting, 180d target"
  ]
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Large Repeating Marquee */}
      <div className="relative z-10 overflow-hidden border-t border-black/[0.08] py-10 sm:py-12">
        <div className="flex w-max animate-marquee-x">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center gap-20 pr-20 whitespace-nowrap text-5xl font-medium tracking-tight text-[#111111] sm:text-6xl lg:text-7xl"
            >
              {MARQUEE_WORDS.map((word, idx) => (
                <span key={`${dup}-${idx}`} className="flex items-center gap-20">
                  <span>{word}</span>
                  <FourPointStar className="h-14 w-14 rotate-45 text-[#111111] sm:h-16 sm:w-16" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Solutions Continuation: Geometric Graphic (Left) + Hover-Expand Problems (Center) + CTA (Right) */}
      <div className="relative z-10 w-full border-t border-black/[0.08] px-6 py-20 sm:px-8 sm:py-24">
        <div className="flex w-full flex-col items-start gap-10 lg:flex-row lg:gap-12">
          {/* Left: Geometric Shape Card (changes per hovered problem) */}
          <div className="w-full shrink-0 lg:w-[24%]">
            <ProblemGeometry index={activeIndex} />
          </div>

          {/* Center: Numbered Problems that Expand on Hover */}
          <div className="w-full lg:w-[52%]">
            <div className="divide-y divide-black/[0.08]">
              {PROBLEMS.map((item, idx) => (
                <div
                  key={item.num}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="group cursor-pointer py-6 first:pt-0 last:pb-0"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs font-medium text-black/40">
                        {item.num}
                      </span>
                      <h3 className="text-lg font-medium tracking-tight text-[#111111] sm:text-xl">
                        {item.problem}
                      </h3>
                    </div>

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-black/10 bg-black/[0.02] text-sm text-black/70 transition-colors group-hover:border-black/25 group-hover:text-black">
                      <span className="inline-block transition-transform duration-300 group-hover:rotate-45">
                        +
                      </span>
                    </span>
                  </div>

                  <div className="grid grid-rows-[0fr] transition-all duration-300 ease-out group-hover:grid-rows-[1fr]">
                    <div className="overflow-hidden">
                      <p className="pt-3 pl-8 text-sm leading-relaxed text-black/60">
                        {item.solution}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Explore Docs CTA */}
          <div className="flex w-full shrink-0 items-start lg:w-[24%] lg:justify-end">
            <Link
              href="/docs"
              className="group inline-flex h-12 items-center justify-center gap-3.5 whitespace-nowrap bg-[#111111] px-6 text-sm font-medium text-white shadow-lg shadow-black/10 transition-all hover:bg-black/85"
            >
              <span>Explore docs</span>
              <FourPointStar className="h-3.5 w-3.5 rotate-45 text-white transition-transform duration-300 group-hover:rotate-90" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
