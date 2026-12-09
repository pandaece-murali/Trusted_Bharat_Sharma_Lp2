import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      {/* Main Navigation */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-lg font-extrabold tracking-tight text-slate-950"
        >
          <Image
            src="/logo.png"
            alt="Phd Option Trade logo"
            width={132}
            height={44}
            priority
            className="h-9 w-auto rounded-md object-cover shadow-xs sm:h-10"
          />
          <span className="text-sm font-extrabold tracking-wide text-slate-950 sm:text-base">
            Phd Option Trade
          </span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5">
          <a
            href="https://wa.me/668574716196"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 text-sm font-semibold text-emerald-700 transition-colors hover:text-emerald-800 md:inline-flex"
          >
            WhatsApp: +66 85747 16196
          </a>
          <a
            href="#plans"
            className="hidden text-sm font-semibold text-slate-600 transition-colors hover:text-slate-950 sm:inline-flex"
          >
            Premium Phd Option Trader
          </a>
          <a
            href="#join"
            className="btn-glow inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            7-Day Trial at ₹99
          </a>
        </nav>
      </div>
    </header>
  );
}
