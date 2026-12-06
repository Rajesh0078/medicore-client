"use client";

import { useState } from "react";

const REASONS = [
  { title: "The way you smile", body: "Because even an ordinary moment feels a little brighter when that smile shows up." },
  { title: "Your little details", body: "The tiny things you say, the things you notice, and the little habits that make you unmistakably you." },
  { title: "Your kind heart", body: "You care in ways that may seem small to you, but they leave a big mark on the people lucky enough to know you." },
  { title: "Your strength", body: "Even on days when things feel heavy, you keep finding your way forward. I hope you give yourself credit for that." },
  { title: "Your laugh", body: "It is one of those sounds I wish I could save in a little bottle and keep close on a difficult day." },
  { title: "The comfort of you", body: "I don't need every moment to be grand. Sometimes just talking to you is enough to make a day feel complete." },
  { title: "Your wonderfully unique self", body: "You don't have to be anyone else, or do anything extra, to be someone worth appreciating. You already are." },
  { title: "And one more thing…", body: "I could keep listing reasons, but the truth is simpler: I am glad that you are you, Rupa. That's my favourite reason." },
];

export default function ThousandReasons() {
  const [index, setIndex] = useState(-1);
  const [answer, setAnswer] = useState("");

  const finished = index === REASONS.length - 1;
  const current = index >= 0 ? REASONS[index] : null;

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-4 py-12 text-[#f3e8d4] selection:bg-[#c9a96e]/30 sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-[#c9a96e]/15" />
        <div className="absolute -left-28 -top-28 h-[23rem] w-[23rem] rounded-full border border-[#c9a96e]/10" />
        <div className="absolute -bottom-48 -right-40 h-[34rem] w-[34rem] rounded-full border border-[#c9a96e]/15" />
        <div className="absolute inset-0 opacity-[0.09]" style={{ backgroundImage: "radial-gradient(#d2b77f 0.6px, transparent 0.6px)", backgroundSize: "24px 24px" }} />
        <span className="absolute right-[14%] top-[16%] h-1.5 w-1.5 rounded-full bg-[#e4c98f]" />
        <span className="absolute bottom-[18%] left-[12%] h-1 w-1 rounded-full bg-[#e4c98f]" />
      </div>

      <section className="relative w-full max-w-[760px]">
        <div className="absolute -inset-px rounded-[10px] bg-linear-to-br from-[#f0dfb8] via-[#9d7b45] to-[#e5cc98] opacity-90" />
        <div className="relative overflow-hidden rounded-[9px] border border-[#c9a96e]/30 bg-[#11100e] px-5 py-10 sm:px-12 sm:py-14">
          <div aria-hidden="true" className="absolute inset-[9px] rounded-[5px] border border-[#c9a96e]/15" />
          <div className="relative mx-auto max-w-[590px]">
            <header className="text-center">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#c9a96e]/45 bg-[#c9a96e]/[0.07] font-serif text-2xl text-[#dfc18a]">✧</div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-[#c9a96e]">A little appreciation note</p>
              <h1 className="mt-4 font-serif text-[42px] font-medium leading-tight tracking-[-0.04em] text-[#f4ead8] sm:text-[54px]">A thousand little reasons.</h1>
              <p className="mx-auto mt-5 max-w-[440px] text-[13px] leading-7 text-[#b8aa96] sm:text-sm">
                Rupa, this isn't a grand speech. Just a few little reminders of the things that make you, you. Take them one at a time.
              </p>
            </header>

            <div className="my-9 flex items-center justify-center gap-3 text-[#c9a96e]" aria-hidden="true">
              <span className="h-px w-14 bg-[#8e744b]" /><span className="text-xs">♡</span><span className="h-px w-14 bg-[#8e744b]" />
            </div>

            <div className="mb-5 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#9c896b]">
              <span>{index < 0 ? "Your little collection" : `Reason ${index + 1} of ${REASONS.length}`}</span>
              <span>{index < 0 ? "Made for Rupa" : `${Math.max(index + 1, 0)} / ${REASONS.length}`}</span>
            </div>
            <div className="mb-7 h-[3px] overflow-hidden bg-[#ffffff]/[0.08]" role="progressbar" aria-label="Reasons discovered" aria-valuemin={0} aria-valuemax={REASONS.length} aria-valuenow={index + 1}>
              <div className="h-full bg-[#c9a96e] transition-all duration-500" style={{ width: `${((index + 1) / REASONS.length) * 100}%` }} />
            </div>

            <article aria-live="polite" className="flex min-h-[230px] flex-col items-center justify-center border border-[#c9a96e]/30 bg-[#c9a96e]/[0.045] px-6 py-9 text-center sm:px-10">
              {current ? (
                <>
                  <span className="font-serif text-3xl text-[#d9bd86]" aria-hidden="true">{finished ? "♡" : "✦"}</span>
                  <p className="mt-4 text-[9px] font-semibold uppercase tracking-[0.32em] text-[#c9a96e]">Reason {index + 1}</p>
                  <h2 className="mt-3 font-serif text-[29px] leading-tight text-[#e2c58f] sm:text-[34px]">{current.title}</h2>
                  <p className="mt-5 max-w-[440px] font-serif text-[17px] leading-[1.9] text-[#e6dac5] sm:text-[19px]">{current.body}</p>
                </>
              ) : (
                <>
                  <span className="font-serif text-4xl text-[#d9bd86]" aria-hidden="true">♡</span>
                  <h2 className="mt-4 font-serif text-[29px] text-[#e2c58f]">Shall we begin?</h2>
                  <p className="mt-3 max-w-[390px] text-[13px] leading-7 text-[#b8aa96]">I have a few things I want you to know. Nothing complicated. Just little reasons why you are appreciated.</p>
                </>
              )}
            </article>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => { setIndex((value) => value < 0 ? 0 : value >= REASONS.length - 1 ? 0 : value + 1); setAnswer(""); }}
                className="flex-1 rounded-[6px] border border-[#d9bd86] bg-[#c9a96e]/[0.14] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f0dfb8] transition hover:bg-[#c9a96e]/[0.23] focus:outline-none focus:ring-2 focus:ring-[#d9bd86]/60 focus:ring-offset-2 focus:ring-offset-[#11100e]"
              >
                {index < 0 ? "Show me the first one" : finished ? "Read them again" : "One more reason →"}
              </button>
              {index >= 0 && (
                <button
                  type="button"
                  onClick={() => { setIndex(-1); setAnswer(""); }}
                  className="rounded-[6px] border border-[#6e6049]/70 px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#b8aa96] transition hover:border-[#c9a96e]/60 hover:text-[#f0dfb8] focus:outline-none focus:ring-2 focus:ring-[#d9bd86]/60"
                >
                  Start over
                </button>
              )}
            </div>

            {finished && (
              <section className="mt-8 border-t border-[#c9a96e]/25 pt-7 text-center">
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#c9a96e]">One tiny question</p>
                <h2 className="mt-3 font-serif text-[25px] leading-snug text-[#f0e3cc]">Did I manage to make you smile, even a little?</h2>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button type="button" onClick={() => setAnswer("That is all I wanted. Saving this smile in my heart. ♡")} className="rounded-[6px] border border-[#c9a96e]/70 bg-[#c9a96e]/[0.12] px-5 py-3 text-[11px] text-[#f0dfb8] hover:bg-[#c9a96e]/[0.2] focus:outline-none focus:ring-2 focus:ring-[#d9bd86]/60">A little bit ♡</button>
                  <button type="button" onClick={() => setAnswer("Then I owe you a better one. Until then, here's one more hug in words. ♡")} className="rounded-[6px] border border-[#6e6049]/70 px-5 py-3 text-[11px] text-[#c7b9a2] hover:border-[#c9a96e]/60 focus:outline-none focus:ring-2 focus:ring-[#d9bd86]/60">Not yet ☺</button>
                </div>
                {answer && <p aria-live="polite" className="mt-5 font-serif text-[18px] italic leading-8 text-[#e2c58f]">{answer}</p>}
              </section>
            )}

            <footer className="mt-10 flex items-center justify-center gap-2 text-[9px] font-medium uppercase tracking-[0.25em] text-[#8e7b5d]">
              <span className="h-px w-6 bg-[#8e744b]" />A thousand reasons, and still counting<span className="h-px w-6 bg-[#8e744b]" />
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}
