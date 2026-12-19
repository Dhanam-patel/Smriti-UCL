import Link from 'next/link';

export function FourPointStar({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C12.6 7.4 16.6 11.4 24 12C16.6 12.6 12.6 16.6 12 24C11.4 16.6 7.4 12.6 0 12C7.4 11.4 11.4 7.4 12 0Z" />
    </svg>
  );
}

export function HomeNavbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/65 to-transparent backdrop-blur-[2px]">
      <div className="mx-auto flex h-24 w-full items-center justify-between px-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 text-white group">
          <FourPointStar className="h-5 w-5 text-white transition-transform duration-300 group-hover:rotate-45" />
          <span className="text-xl font-semibold tracking-tight">
            Smriti<sup className="ml-0.5 text-[10px] font-normal opacity-75">™</sup>
          </span>
        </Link>

        <div className="flex items-center gap-9">
          <nav className="hidden items-center gap-8 text-[15px] font-medium text-white/80 md:flex">
            <Link href="/" className="text-white transition-colors hover:text-white">
              Home
            </Link>
            <a href="#how-it-works" className="transition-colors hover:text-white">
              How it works
            </a>
            <a href="#features" className="transition-colors hover:text-white">
              Features
            </a>
            <Link href="/docs" className="transition-colors hover:text-white">
              Docs
            </Link>
          </nav>

          <Link
            href="/login"
            className="group inline-flex h-12 items-center justify-center gap-3.5 bg-white px-6 text-[15px] font-medium text-black shadow-lg shadow-black/20 transition-all hover:bg-white/95"
          >
            <span>Get started</span>
            <FourPointStar className="h-3.5 w-3.5 rotate-45 text-black transition-transform duration-300 group-hover:rotate-90" />
          </Link>
        </div>
      </div>
    </header>
  );
}
