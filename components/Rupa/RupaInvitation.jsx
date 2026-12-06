"use client";

import { useState } from "react";

export default function RupaInvitation() {
  const [answer, setAnswer] = useState(null);
  const [opened, setOpened] = useState(false);

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#090909] px-4 py-10 text-[#f4ead8] selection:bg-[#c9a96e]/30">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-36 h-[27rem] w-[27rem] rounded-full border border-[#c9a96e]/15" />
        <div className="absolute -left-24 -top-28 h-[22rem] w-[22rem] rounded-full border border-[#c9a96e]/10" />
        <div className="absolute -bottom-48 -right-36 h-[34rem] w-[34rem] rounded-full border border-[#c9a96e]/15" />
        <div className="absolute right-[13%] top-[15%] h-1.5 w-1.5 rounded-full bg-[#e4c98f] shadow-[0_0_24px_7px_rgba(201,169,110,0.28)]" />
        <div className="absolute bottom-[17%] left-[12%] h-1 w-1 rounded-full bg-[#e4c98f] shadow-[0_0_20px_6px_rgba(201,169,110,0.22)]" />
        <div className="absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#d2b77f 0.6px, transparent 0.6px)", backgroundSize: "22px 22px" }} />
      </div>

      <section className="relative w-full max-w-[660px]">
        <div className="absolute -inset-px rounded-[10px] bg-linear-to-br from-[#f0dfb8] via-[#9d7b45] to-[#e5cc98] opacity-90" />
        <div className="relative overflow-hidden rounded-[9px] border border-[#c9a96e]/35 bg-[#11100e] px-6 py-10 shadow-[0_28px_100px_rgba(0,0,0,0.55)] sm:px-14 sm:py-14">
          <div aria-hidden="true" className="absolute inset-[9px] rounded-[5px] border border-[#c9a96e]/20" />
          <div aria-hidden="true" className="absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-b-full bg-[#c9a96e]/[0.07] blur-3xl" />

          <div className="relative mx-auto flex max-w-[500px] flex-col items-center text-center">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#c9a96e]/50 bg-[#c9a96e]/[0.08] text-[#dfc18a]">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M12 20.2s-7.5-4.4-7.5-10.1A4.1 4.1 0 0 1 12 7.8a4.1 4.1 0 0 1 7.5 2.3c0 5.7-7.5 10.1-7.5 10.1Z" stroke="currentColor" strokeWidth="1.25" />
                <path d="M7.5 12h2.2l1.2-2.1 2.1 4.2 1.2-2.1h2.3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-[#c9a96e]">A little wish, straight from my heart</p>
            <h1 className="mt-4 font-serif text-[42px] font-medium tracking-[-0.045em] text-[#f4ead8] sm:text-[52px]">Rupa, may I steal a kiss?</h1>
            <div className="my-6 flex items-center gap-3 text-[#c9a96e]" aria-hidden="true">
              <span className="h-px w-12 bg-[#8e744b]" />
              <span className="text-sm">✦</span>
              <span className="h-px w-12 bg-[#8e744b]" />
            </div>

            <p className="max-w-[430px] font-serif text-[22px] leading-[1.65] text-[#eadcc3] sm:text-[25px]">
              If I were right beside you, I'd pull you into the softest hug, look into your eyes, and forget what I was about to say.
            </p>

            <p className="mt-5 max-w-[420px] text-[13px] leading-7 text-[#b8aa96] sm:text-sm">
              I'd brush your hair back, smile at you, move a little closer… and hope you can hear everything my heart is trying to say.
            </p>

            <div className="my-8 w-full border-y border-[#c9a96e]/30 px-4 py-7">
              <p className="font-serif text-[25px] italic leading-relaxed text-[#e2c58f] sm:text-[30px]">
                Can I have one slow, tender liplock with you, Rupa?
              </p>
              <p className="mx-auto mt-3 max-w-[350px] text-[12px] leading-6 text-[#b8aa96]">
                Just your arms around me, my arms around you, and a kiss that makes the whole world go quiet for a little while.
              </p>
            </div>

            <p className="max-w-[400px] text-[12px] leading-6 text-[#998d7b]">
              Would you like that too, love? Only if your heart says yes. I want that kiss to be something we both wish for.
            </p>

            {!answer ? (
              <div className="mt-7 flex w-full flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setAnswer("yes")}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-[6px] border border-[#d9bd86] bg-linear-to-r from-[#b18d53] to-[#e0c58e] px-7 text-[12px] font-semibold tracking-wide text-[#17130d] transition hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-[#e0c58e]/50 focus:ring-offset-2 focus:ring-offset-[#11100e]"
                >
                  <span aria-hidden="true">♡</span> Come closer… yes ♡
                </button>
                <button
                  type="button"
                  onClick={() => setAnswer("later")}
                  className="inline-flex h-11 items-center justify-center rounded-[6px] border border-[#6e6049] bg-transparent px-6 text-[12px] font-medium text-[#d0c2aa] transition hover:border-[#c9a96e] hover:bg-[#c9a96e]/[0.07] focus:outline-none focus:ring-2 focus:ring-[#c9a96e]/40 focus:ring-offset-2 focus:ring-offset-[#11100e]"
                >
                  Let’s save it for later
                </button>
              </div>
            ) : (
              <div role="status" aria-live="polite" className="mt-7 w-full border border-[#c9a96e]/35 bg-[#c9a96e]/[0.07] px-5 py-5">
                {answer === "yes" ? (
                  <>
                    <p className="font-serif text-2xl text-[#e2c58f]">Then I'm wishing I could hold you close right now. ♡</p>
                    <p className="mt-2 text-[12px] leading-6 text-[#c7b9a2]">One hug, one lingering look, and the sweetest kiss — whenever we're together and both want it.</p>
                  </>
                ) : (
                  <>
                    <p className="font-serif text-2xl text-[#e2c58f]">Of course, my love. ♡</p>
                    <p className="mt-2 text-[12px] leading-6 text-[#c7b9a2]">I'll keep that little wish tucked away until the moment feels right for you. Your smile comes first, always.</p>
                  </>
                )}
                <button type="button" onClick={() => setAnswer(null)} className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#d2b77f] underline decoration-[#8e744b] underline-offset-4 hover:text-[#f0dfb8]">
                  Change my answer
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setOpened((value) => !value)}
              className="mt-8 inline-flex items-center gap-2 text-[11px] font-medium text-[#c9a96e] transition hover:text-[#f0dfb8]"
              aria-expanded={opened}
            >
              <span aria-hidden="true">✧</span> {opened ? "Close this little secret" : "P.S. there's a little secret"}
            </button>

            {opened && (
              <div className="mt-3 max-w-[390px] border-t border-[#c9a96e]/25 pt-4">
                <p className="font-serif text-[18px] italic leading-8 text-[#e0cfb2]">
                  If I could pause time, I'd choose the moment just before our lips meet — that tiny smile, those butterflies, and knowing we're both right there.
                </p>
              </div>
            )}

            <div className="mt-10 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.25em] text-[#8e7b5d]">
              <span className="h-px w-6 bg-[#8e744b]" />
              Yours, with all my affection
              <span className="h-px w-6 bg-[#8e744b]" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
