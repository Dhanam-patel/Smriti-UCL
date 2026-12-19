import Link from 'next/link';
import { FourPointStar } from './navbar';

const FOOTER_COLUMNS = [
  {
    heading: 'NAVIGATION',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '#about' },
      { label: 'Solutions', href: '#solutions' },
      { label: 'Workflow', href: '#how-it-works' },
      { label: 'Capabilities', href: '#capabilities' },
    ],
  },
  {
    heading: 'RESOURCES',
    links: [
      { label: 'Documentation', href: '/docs' },
      { label: 'Security', href: '#security' },
      { label: 'FAQ', href: '#faq' },
      { label: 'Sign in', href: '/login' },
    ],
  },
  {
    heading: 'ARCHITECTURE',
    links: [
      { label: 'Pinecone BYO', href: '#capabilities' },
      { label: 'Namespace Isolation', href: '#solutions' },
      { label: 'read_context', href: '/docs' },
      { label: 'write_context', href: '/docs' },
    ],
  },
  {
    heading: 'CONNECT',
    links: [
      { label: 'Get Started', href: '/login' },
      { label: 'Docs', href: '/docs' },
      { label: 'X / Twitter', href: 'https://x.com' },
      { label: 'GitHub', href: 'https://github.com' },
    ],
  },
];

export function HomeFooter() {
  return (
    <footer
      className="relative overflow-hidden bg-[#121212] text-white"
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

      {/* Top 4-Column Links */}
      <div className="relative z-10 grid w-full grid-cols-2 gap-y-12 px-6 pt-16 pb-28 sm:px-8 sm:pt-20 sm:pb-36 lg:grid-cols-4">
        {FOOTER_COLUMNS.map((col, idx) => (
          <div key={col.heading} className={idx > 0 ? 'lg:pl-6' : ''}>
            <h3 className="mb-7 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white/45">
              {col.heading}
            </h3>
            <ul className="space-y-4 text-sm text-white/85">
              {col.links.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith('http') ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Brand & Copyright */}
      <div className="relative z-10 border-t border-white/[0.08]">
        <div className="flex w-full flex-col items-start justify-between gap-6 px-6 py-10 sm:flex-row sm:items-end sm:px-8 sm:py-12">
          <Link href="/" className="flex items-center gap-5 text-white">
            <FourPointStar className="h-14 w-14 text-white sm:h-20 sm:w-20" />
            <span className="text-5xl font-medium tracking-tight sm:text-[64px] sm:leading-none">
              Smriti<sup className="ml-0.5 text-lg font-normal opacity-80">™</sup>
            </span>
          </Link>

          <p className="pb-1 text-sm text-white/60">
            Copyright &copy; Smriti&trade; 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
