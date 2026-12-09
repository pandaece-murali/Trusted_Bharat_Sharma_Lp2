"use client";

export function WhatsAppFloat() {
  function scrollToJoin() {
    const joinEl = document.getElementById("join");
    if (joinEl) {
      joinEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-800/80 bg-slate-950/95 px-3 py-2.5 backdrop-blur-md sm:inset-x-auto sm:right-6 sm:bottom-5 sm:rounded-2xl sm:border sm:border-slate-700/80 sm:px-3.5 sm:py-2.5 sm:shadow-2xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2.5 sm:gap-3">
        <button
          type="button"
          onClick={scrollToJoin}
          className="btn-glow flex-1 cursor-pointer rounded-xl bg-emerald-600 px-4 py-2.5 text-center text-xs font-bold text-white shadow-sm hover:bg-emerald-500 sm:flex-none sm:px-5 sm:text-sm"
        >
          Start 7-Day Trial · ₹99 →
        </button>

        <a
          href="https://wa.me/668574716196"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp +66 85747 16196"
          className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-slate-800 active:scale-[0.98] sm:text-sm"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
          </span>
          <span className="sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">+66 85747 16196</span>
        </a>
      </div>
    </div>
  );
}
