"use client";

import { useState } from "react";

export default function OneMoreKiss() {
  const [revealed, setRevealed] = useState(false);

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-5 py-12 text-[#f3e8d4] selection:bg-[#c9a96e]/30">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-36 -top-36 h-[26rem] w-[26rem] rounded-full border border-[#c9a96e]/15" />
        <div className="absolute -right-40 -bottom-40 h-[32rem] w-[32rem] rounded-full border border-[#c9a96e]/15" />
        <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(#d2b77f 0.6px, transparent 0.6px)", backgroundSize: "24px 24px" }} />
      </div>

      <section className="relative w-full max-w-[760px]">
        <div className="absolute -inset-px rounded-[10px] bg-linear-to-br from-[#f0dfb8] via-[#9d7b45] to-[#e5cc98] opacity-90" />
        <div className="relative overflow-hidden rounded-[9px] border border-[#c9a96e]/30 bg-[#11100e] px-6 py-16 text-center sm:px-14 sm:py-24">
          <div aria-hidden="true" className="absolute inset-[9px] rounded-[5px] border border-[#c9a96e]/15" />
          <div className="relative mx-auto max-w-[590px]">
            <div className="mx-auto mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-[#c9a96e]/45 bg-[#c9a96e]/[0.07] font-serif text-2xl text-[#dfc18a]">♡</div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-[#c9a96e]">One last thing, Rupa</p>
            <p className="mt-7 font-serif text-[20px] italic text-[#b8aa96] sm:text-[22px]">I think I've said enough sweet things for today…</p>

            <div className="my-9 flex items-center justify-center gap-3 text-[#c9a96e]" aria-hidden="true">
              <span className="h-px w-14 bg-[#8e744b]" /><span className="text-xs">✦</span><span className="h-px w-14 bg-[#8e744b]" />
            </div>

            <h1 className="font-serif text-[38px] font-medium leading-[1.35] tracking-[-0.035em] text-[#f4ead8] sm:text-[54px]">
              <span className="block">Inkha yenni</span>
              <span className="block">cheppaley neeku</span>
              <span className="mt-2 inline-block bg-linear-to-r from-[#f0dfb8] via-[#d9bd86] to-[#b58b50] bg-clip-text px-2 pb-2 text-transparent underline decoration-[#c9a96e] decoration-2 underline-offset-[10px]">
                kiss pettey inkha
              </span>
            </h1>

            <p className="mx-auto mt-10 max-w-[390px] text-[13px] leading-7 text-[#a99b85]">
              Some feelings are better said softly… and only if you want that kiss too. ♡
            </p>

            <button
              type="button"
              onClick={() => setRevealed((value) => !value)}
              aria-expanded={revealed}
              className="mt-9 rounded-[6px] border border-[#d9bd86]/80 bg-[#c9a96e]/[0.12] px-7 py-3.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#f0dfb8] transition hover:bg-[#c9a96e]/[0.22] focus:outline-none focus:ring-2 focus:ring-[#d9bd86]/60 focus:ring-offset-2 focus:ring-offset-[#11100e]"
            >
              {revealed ? "Hide my little secret" : "There's a little secret"}
            </button>

            {revealed && (
              <p aria-live="polite" className="mx-auto mt-6 max-w-[430px] font-serif text-[19px] italic leading-9 text-[#e2c58f]">
                No big speech. Just one warm hug, a little eye contact, and a kiss—if you say yes. ♡
              </p>
            )}

            <footer className="mt-14 flex items-center justify-center gap-2 text-[9px] font-medium uppercase tracking-[0.25em] text-[#8e7b5d]">
              <span className="h-px w-6 bg-[#8e744b]" />Only for Rupa<span className="h-px w-6 bg-[#8e744b]" />
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}
