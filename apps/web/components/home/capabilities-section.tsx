import { Database, Layers, Globe, ShieldCheck } from 'lucide-react';
import { FourPointStar } from './navbar';

const CAPABILITIES = [
  {
    icon: Database,
    title: 'Bring Your Own Pinecone',
    description:
      'Connect your existing Pinecone index directly. Your embeddings and context never leave your infrastructure.',
  },
  {
    icon: Layers,
    title: 'Namespace Isolation',
    description:
      'Every /UCL/<chat> maps to a dedicated Pinecone namespace, keeping project memory strictly separated.',
  },
  {
    icon: Globe,
    title: 'Single Hosted MCP',
    description:
      'One MCP service authenticates your token and exposes read_context and write_context to any AI client.',
  },
  {
    icon: ShieldCheck,
    title: 'Unified Dashboard',
    description:
      'Inspect, search, and write context from the Smriti web dashboard using the exact same underlying service.',
  },
];

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-[#121212] pt-28 text-white sm:pt-36"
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

      {/* Top Row: Label + Editorial Statement */}
      <div className="relative z-10 grid w-full grid-cols-1 gap-10 px-6 pb-24 sm:px-8 sm:pb-28 md:grid-cols-12">
        <div className="md:col-span-3">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-white/80">
            <FourPointStar className="h-3 w-3 text-white" />
            <span>Capabilities</span>
          </div>
        </div>

        <div className="md:col-span-8 md:col-start-4">
          <h2 className="max-w-4xl text-2xl font-normal leading-[1.26] tracking-[-0.02em] text-white sm:text-3xl lg:text-[36px]">
            From isolated Pinecone namespaces to universal MCP routing, Smriti
            equips your AI agents with the memory layer needed to recall,
            persist, and reason across every tool.
          </h2>
        </div>
      </div>

      {/* Bottom 4-Column Capability Blocks */}
      <div className="relative z-10 border-t border-b border-white/[0.08]">
        <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col justify-between border-b border-white/[0.08] px-6 py-20 sm:px-8 sm:py-24 lg:border-b-0"
              >
                <div className="mb-28">
                  <Icon className="h-9 w-9 stroke-[1.35] text-white/90" />
                </div>
                <div>
                  <h3 className="text-xl font-medium tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
