import { FourPointStar } from './navbar';

export function SecuritySection() {
  return (
    <section
      id="security"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[#121212] py-32 text-white sm:py-44"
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

      <div className="relative z-10 grid w-full grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12">
        {/* Left: Label + Headline + MVP Capabilities */}
        <div className="lg:col-span-6">
          <div className="mb-10 inline-flex items-center gap-3 font-mono text-sm font-medium uppercase tracking-[0.14em] text-white/80">
            <FourPointStar className="h-3.5 w-3.5 text-white" />
            <span>Security &amp; Isolation</span>
          </div>

          <h2 className="max-w-2xl text-3xl font-normal leading-[1.2] tracking-[-0.025em] text-white sm:text-4xl lg:text-[46px]">
            Built with strict user isolation and server-side security from day
            one.
          </h2>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg">
            MVP Stage &bull; Google OAuth &bull; RLS Isolation &bull; Pinecone
            Namespace Isolation &bull; Server-Side Credentials
          </p>
        </div>

        {/* Right: Circular Badge + Shield Badge */}
        <div className="flex flex-wrap items-center gap-10 lg:col-span-6 lg:justify-center lg:gap-14">
          {/* Circular Badge */}
          <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-white/15 bg-[#1a1a1a] shadow-2xl shadow-black/50 sm:h-64 sm:w-64">
            <div className="flex h-[84%] w-[84%] flex-col items-center justify-center rounded-full border border-white/10 bg-[#121212] text-center">
              <span className="text-2xl font-medium tracking-wide text-white sm:text-[26px]">
                UCL
              </span>
              <span className="text-2xl font-semibold tracking-wide text-white sm:text-[26px]">
                MVP v1
              </span>
              <span className="mt-1.5 font-mono text-xs text-white/45">
                pinecone.isolated
              </span>
            </div>
          </div>

          {/* Shield Badge */}
          <div className="relative flex h-60 w-52 items-center justify-center sm:h-68 sm:w-56">
            <svg
              viewBox="0 0 180 210"
              fill="none"
              className="h-full w-full drop-shadow-[0_20px_35px_rgba(0,0,0,0.6)]"
              aria-hidden="true"
            >
              <path
                d="M90 8L168 38V102C168 150 135 186 90 202C45 186 12 150 12 102V38L90 8Z"
                fill="#1a1a1a"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="2"
              />
              <path
                d="M90 20L156 46V102C156 143 128 174 90 188C52 174 24 143 24 102V46L90 20Z"
                fill="#121212"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1.5"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-semibold tracking-wide text-white sm:text-[26px]">
                GOOGLE
              </span>
              <span className="text-2xl font-medium tracking-wide text-white sm:text-[26px]">
                OAUTH
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
