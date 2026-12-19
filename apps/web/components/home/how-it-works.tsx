import Link from 'next/link';
import { FourPointStar } from './navbar';

const steps = [
  {
    step: '01',
    title: 'Connect Pinecone',
    description:
      'Sign in with Google and link your own Pinecone index. Your vector data stays in your infrastructure.',
  },
  {
    step: '02',
    title: 'Create UCL Chats',
    description:
      'Organize projects or topics into UCL chats. Each chat maps to an isolated Pinecone namespace.',
  },
  {
    step: '03',
    title: 'Generate MCP Connection',
    description:
      'Create a user-specific MCP endpoint and token from your dashboard in one click.',
  },
  {
    step: '04',
    title: 'Route with /UCL/<chat>',
    description:
      'Use /UCL/<chat> in any MCP-compatible AI client to read and write persistent context.',
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden border-t border-black/[0.08] bg-[#f4f4f4] py-28 text-[#111111] sm:py-36"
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

      <div className="relative z-10 w-full px-6 sm:px-8">
        {/* Section Label */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-black/80">
            <FourPointStar className="h-3 w-3 text-black" />
            <span>Workflow</span>
          </div>
        </div>

        {/* Header Row */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-normal leading-[1.24] tracking-[-0.025em] text-[#111111] sm:text-3xl lg:text-[40px]">
              From Pinecone to any AI in four steps.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-black/60 sm:text-base">
              One hosted MCP layer that routes every request to your own vector
              database.
            </p>
          </div>

          <Link
            href="/login"
            className="group inline-flex h-12 w-fit items-center justify-center gap-3.5 whitespace-nowrap bg-[#111111] px-6 text-sm font-medium text-white shadow-lg shadow-black/10 transition-all hover:bg-black/85"
          >
            <span>Start now</span>
            <FourPointStar className="h-3.5 w-3.5 rotate-45 text-white transition-transform duration-300 group-hover:rotate-90" />
          </Link>
        </div>

        {/* 4-Step Architectural Grid */}
        <div className="mt-16 grid grid-cols-1 border border-black/[0.08] bg-white/40 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-black/[0.08]">
          {steps.map((item) => (
            <div
              key={item.step}
              className="group flex flex-col justify-between border-b border-black/[0.08] p-8 transition-colors duration-300 hover:bg-white sm:border-b-0"
            >
              <div>
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-black/45">
                    {item.step}
                  </span>
                  <FourPointStar className="h-3.5 w-3.5 text-black/25 transition-transform duration-300 group-hover:rotate-90 group-hover:text-black" />
                </div>
                <h3 className="text-xl font-medium tracking-tight text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-black/60">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
