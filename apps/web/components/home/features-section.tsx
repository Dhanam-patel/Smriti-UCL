import { Database, Globe, Shield, Layers } from 'lucide-react';

const features = [
  {
    icon: Database,
    title: 'Bring Your Own Pinecone',
    description:
      'Your embeddings and context live in your own Pinecone index. Smriti never duplicates your vector store.',
  },
  {
    icon: Globe,
    title: 'Single Hosted MCP Service',
    description:
      'No per-user server deployments. Connect any MCP client using your personal endpoint and auth token.',
  },
  {
    icon: Shield,
    title: 'Strict User & Namespace Isolation',
    description:
      'Every request authenticates to your account and targets only the selected /UCL/<chat> namespace.',
  },
  {
    icon: Layers,
    title: 'Unified Dashboard & MCP',
    description:
      'Read, write, and inspect context from the web dashboard or via MCP tools (read_context, write_context).',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="border-t border-border/50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Built for clean, isolated AI memory
          </h2>
          <p className="mt-3 text-muted-foreground">
            Minimalist by design. No lock-in, no hidden context mixing.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="flex gap-4 rounded-2xl border border-border/70 bg-card p-6 transition-colors hover:border-primary/40"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-semibold">{feature.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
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
