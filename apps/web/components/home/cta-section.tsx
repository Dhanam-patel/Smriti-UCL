import Link from 'next/link';
import { FourPointStar } from './navbar';

export function CtaSection() {
  return (
    <section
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

      <div className="relative z-10 grid w-full grid-cols-1 gap-10 px-6 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <div className="inline-flex items-center gap-2.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-black/80">
            <FourPointStar className="h-3 w-3 text-black" />
            <span>Get Started</span>
          </div>
        </div>

        <div className="lg:col-span-9">
          <h2 className="max-w-3xl text-3xl font-normal leading-[1.2] tracking-[-0.025em] text-[#111111] sm:text-4xl lg:text-[46px]">
            Ready to connect your context?
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-black/60 sm:text-base">
            Sign in with Google, connect your Pinecone index, and start routing
            persistent AI memory with{' '}
            <code className="rounded bg-black/[0.06] px-1.5 py-0.5 font-mono text-xs text-black/85 sm:text-sm">
              /UCL/&lt;chat&gt;
            </code>
            .
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/login"
              className="group inline-flex h-12 items-center justify-center gap-3.5 bg-[#111111] px-6 text-sm font-medium text-white shadow-lg shadow-black/10 transition-all hover:bg-black/85"
            >
              <span>Get Started</span>
              <FourPointStar className="h-3.5 w-3.5 rotate-45 text-white transition-transform duration-300 group-hover:rotate-90" />
            </Link>

            <Link
              href="/docs"
              className="inline-flex h-12 items-center justify-center border border-black/15 bg-white/60 px-6 text-sm font-medium text-[#111111] transition-colors hover:bg-white"
            >
              Read Docs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
