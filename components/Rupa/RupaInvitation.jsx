"use client";

import { useState } from "react";

export default function RupaInvitation() {
  const [answer, setAnswer] = useState(null);
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#f7efe3] px-4 py-10 text-[#38291f] selection:bg-[#d9b66d]/40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-28 -top-32 h-80 w-80 rounded-full border border-[#d6b66f]/30" />
        <div className="absolute -left-20 -top-24 h-64 w-64 rounded-full border border-[#d6b66f]/25" />
        <div className="absolute -bottom-36 -right-24 h-[26rem] w-[26rem] rounded-full border border-[#d6b66f]/30" />
        <div className="absolute right-[12%] top-[13%] h-2 w-2 rounded-full bg-[#c6a15b]/70 shadow-[0_0_22px_5px_rgba(198,161,91,0.22)]" />
        <div className="absolute bottom-[18%] left-[12%] h-1.5 w-1.5 rounded-full bg-[#c6a15b]/70 shadow-[0_0_20px_5px_rgba(198,161,91,0.2)]" />
        <div className="absolute inset-0 opacity-[0.16]" style={{ backgroundImage: "radial-gradient(#9e7b45 0.6px, transparent 0.6px)", backgroundSize: "19px 19px" }} />
      </div>

      <section className="relative w-full max-w-[650px]">
        <div className="absolute -inset-[1px] rounded-[10px] bg-linear-to-br from-[#f7e7b7] via-[#b98c43] to-[#f2dfad] opacity-90" />
        <div className="relative overflow-hidden rounded-[9px] border border-[#fff8e9] bg-[#fffaf1] px-6 py-10 shadow-[0_24px_80px_rgba(93,67,35,0.13)] sm:px-12 sm:py-14">
          <div aria-hidden="true" className="absolute inset-[9px] rounded-[5px] border border-[#d9c18e]/55" />
          <div aria-hidden="true" className="absolute left-1/2 top-0 h-20 w-40 -translate-x-1/2 rounded-b-full bg-[#ead8b5]/25 blur-2xl" />

          <div className="relative mx-auto flex max-w-[490px] flex-col items-center text-center">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#c6a15b]/60 bg-[#f8efd9] text-[#a47b39]">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M12 20.2s-7.5-4.4-7.5-10.1A4.1 4.1 0 0 1 12 7.8a4.1 4.1 0 0 1 7.5 2.3c0 5.7-7.5 10.1-7.5 10.1Z" stroke="currentColor" strokeWidth="1.25" />
                <path d="M7.5 12h2.2l1.2-2.1 2.1 4.2 1.2-2.1h2.3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-[#a78348]">A little note, just for you</p>
            <p className="mt-4 font-serif text-4xl font-medium tracking-[-0.045em] text-[#493326] sm:text-5xl">Dear Rupa,</p>
            <div className="my-6 flex items-center gap-3 text-[#c2a064]" aria-hidden="true">
              <span className="h-px w-12 bg-[#d8c49b]" />
              <span className="text-sm">✦</span>
              <span className="h-px w-12 bg-[#d8c49b]" />
            </div>

            <p className="max-w-[420px] font-serif text-[21px] leading-[1.65] text-[#5b4636] sm:text-[24px]">
              Can I ask you for a little moment that I have been saving in my heart?
            </p>

            <p className="mt-5 max-w-[410px] text-[13px] leading-7 text-[#8b7865] sm:text-sm">
              Not a grand plan. Not a perfect movie scene. Just you, me, a quiet moment, and a kiss that says what words sometimes cannot.
            </p>

            <div className="my-8 w-full rounded-[6px] border border-[#e7d8b8] bg-[#fbf4e6] px-5 py-5">
              <p className="font-serif text-[22px] italic leading-relaxed text-[#8c6835] sm:text-[25px]">
                Will you share a liplock with me?
              </p>
              <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#a58b68]">Only if you want to, sweetheart</p>
            </div>

            {!answer ? (
              <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setAnswer("yes")}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-[#a47b39] bg-linear-to-r from-[#9b7134] to-[#c5a15e] px-6 text-[12px] font-semibold tracking-wide text-[#fffaf0] transition hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#c5a15e]/50 focus:ring-offset-2"
                >
                  <span aria-hidden="true">♡</span> Yes, I'd love that
                </button>
                <button
                  type="button"
                  onClick={() => setAnswer("later")}
                  className="inline-flex h-11 items-center justify-center rounded-[6px] border border-[#ddcfb5] bg-transparent px-6 text-[12px] font-medium text-[#806d58] transition hover:bg-[#f7efdf] focus:outline-none focus:ring-2 focus:ring-[#c5a15e]/40 focus:ring-offset-2"
                >
                  Maybe another time
                </button>
              </div>
            ) : (
              <div role="status" aria-live="polite" className="w-full rounded-[6px] border border-[#e5d5b3] bg-[#fbf4e6] px-5 py-5">
                {answer === "yes" ? (
                  <>
                    <p className="font-serif text-2xl text-[#8b6735]">You just made me smile. ♡</p>
                    <p className="mt-2 text-[12px] leading-6 text-[#806d58]">Then I'll be looking forward to that little moment with you. No rush — whenever it feels right for both of us.</p>
                  </>
                ) : (
                  <>
                    <p className="font-serif text-2xl text-[#8b6735]">That's completely okay. ♡</p>
                    <p className="mt-2 text-[12px] leading-6 text-[#806d58]">The question can wait. Your comfort will always matter more than the answer.</p>
                  </>
                )}
                <button type="button" onClick={() => setAnswer(null)} className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9b7134] underline decoration-[#cbb27f] underline-offset-4 hover:text-[#6f4e22]">
                  Change my answer
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setOpened((value) => !value)}
              className="mt-8 inline-flex items-center gap-2 text-[11px] font-medium text-[#9b8058] transition hover:text-[#76572c]"
              aria-expanded={opened}
            >
              <span aria-hidden="true">✧</span> {opened ? "Close my little note" : "There's one more little thing"}
            </button>

            {opened && (
              <div className="mt-3 max-w-[390px] border-t border-[#e7d8b8] pt-4">
                <p className="font-serif text-[17px] italic leading-7 text-[#72583d]">
                  If the whole world gets noisy, I hope we can still find a quiet little corner that belongs to us.
                </p>
              </div>
            )}

            <div className="mt-10 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.28em] text-[#b19a75]">
              <span className="h-px w-6 bg-[#dfcfad]" />
              Made with a little courage & a lot of affection
              <span className="h-px w-6 bg-[#dfcfad]" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
