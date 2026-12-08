import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      {/* Top SEBI Compliance Strip */}
      <div className="bg-slate-950 px-4 py-1.5 text-center text-[11px] font-medium tracking-wide text-slate-300 sm:text-xs">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            SEBI Registered Research Analyst
          </span>
          <span className="text-slate-600">·</span>
          <span>[REGISTERED NAME]</span>
          <span className="text-slate-600">·</span>
          <span className="font-mono text-slate-200">Reg. No. [INH000XXXXXX]</span>
          <span className="text-slate-600">·</span>
          <span className="font-mono text-slate-200">BSE Enlistment No. [XXXXX]</span>
        </span>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-lg font-extrabold tracking-tight text-slate-950"
        >
          <Image
            src="/logo.png"
            alt="Kenvora Capital logo"
            width={132}
            height={44}
            priority
            className="h-9 w-auto rounded-md object-cover shadow-xs sm:h-10"
          />
          <span className="hidden tracking-wide sm:inline">KENVORA CAPITAL</span>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-5">
          <a
            href="#plans"
            className="text-sm font-semibold text-slate-600 transition-colors hover:text-slate-950"
          >
            Premium Master
          </a>
          <a
            href="#join"
            className="inline-flex items-center justify-center rounded-lg bg-emerald-600 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            7-Day Trial at ₹99
          </a>
        </nav>
      </div>
    </header>
  );
}
