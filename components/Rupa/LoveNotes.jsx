"use client";

import { useState } from "react";

const NOTES = [
  {
    id: "miss",
    icon: "♡",
    title: "When you miss me",
    subtitle: "For the moments when I'm not right beside you",
    note: "Close your eyes for a second, love. Imagine my arms around you, my cheek resting against yours, and a quiet little kiss on your forehead. Distance can keep us apart for a moment, but it cannot make you any less loved.",
    signoff: "If I were there, I wouldn't let go so soon. ♡",
  },
  {
    id: "smile",
    icon: "✧",
    title: "When you need a smile",
    subtitle: "A tiny reminder from your favourite person",
    note: "Hey, pretty girl. Yes, you. I hope you know that your smile has a ridiculous amount of power over my day. So here's your official reminder to take a breath, lift those lovely cheeks, and give the world that smile I adore.",
    signoff: "There. That's my favourite view. ♡",
  },
  {
    id: "hard",
    icon: "☾",
    title: "After a long day",
    subtitle: "You don't have to be strong every minute",
    note: "You can put everything down for a while. You don't need to explain every feeling or pretend that today was easy. I wish I could make you a cup of something warm, sit beside you, listen to everything—or nothing—and remind you that you deserve softness too.",
    signoff: "Rest, love. I'm cheering for you, always.",
  },
  {
    id: "sleep",
    icon: "☁",
    title: "When you can't sleep",
    subtitle: "A little quiet before the day ends",
    note: "Let the day go, one thought at a time. Unclench your shoulders, take a slow breath, and imagine the gentlest hug. I hope tomorrow is kinder, your dreams are sweet, and you wake up remembering how precious you are to me.",
    signoff: "Goodnight, my almost-dream. ♡",
  },
];

export default function LoveNotes() {
  const [selected, setSelected] = useState(null);
  const [promiseOpen, setPromiseOpen] = useState(false);
  const note = NOTES.find((item) => item.id === selected);

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-4 py-12 text-[#f3e8d4] selection:bg-[#c9a96e]/30 sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-[28rem] w-[28rem] rounded-full border border-[#c9a96e]/15" />
        <div className="absolute -left-28 -top-28 h-[23rem] w-[23rem] rounded-full border border-[#c9a96e]/10" />
        <div className="absolute -bottom-48 -right-40 h-[34rem] w-[34rem] rounded-full border border-[#c9a96e]/15" />
        <div className="absolute inset-0 opacity-[0.10]" style={{ backgroundImage: "radial-gradient(#d2b77f 0.6px, transparent 0.6px)", backgroundSize: "24px 24px" }} />
        <span className="absolute right-[14%] top-[16%] h-1.5 w-1.5 rounded-full bg-[#e4c98f] shadow-[0_0_22px_6px_rgba(201,169,110,0.25)]" />
        <span className="absolute bottom-[18%] left-[12%] h-1 w-1 rounded-full bg-[#e4c98f] shadow-[0_0_18px_5px_rgba(201,169,110,0.2)]" />
      </div>

      <section className="relative w-full max-w-[760px]">
        <div className="absolute -inset-px rounded-[10px] bg-linear-to-br from-[#f0dfb8] via-[#9d7b45] to-[#e5cc98] opacity-90" />
        <div className="relative overflow-hidden rounded-[9px] border border-[#c9a96e]/30 bg-[#11100e] px-5 py-10 sm:px-12 sm:py-14">
          <div aria-hidden="true" className="absolute inset-[9px] rounded-[5px] border border-[#c9a96e]/15" />
          <div className="relative mx-auto max-w-[590px]">
            <header className="text-center">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[#c9a96e]/45 bg-[#c9a96e]/[0.07] font-serif text-2xl text-[#dfc18a]">♡</div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.38em] text-[#c9a96e]">A little place, just for you</p>
              <h1 className="mt-4 font-serif text-[42px] font-medium leading-tight tracking-[-0.04em] text-[#f4ead8] sm:text-[54px]">Whenever you need me, Rupa.</h1>
              <p className="mx-auto mt-5 max-w-[430px] text-[13px] leading-7 text-[#b8aa96] sm:text-sm">
                I can't always be next to you, but I can leave a little piece of my heart here. Pick the note your heart needs today.
              </p>
            </header>

            <div className="my-9 flex items-center justify-center gap-3 text-[#c9a96e]" aria-hidden="true">
              <span className="h-px w-14 bg-[#8e744b]" /><span className="text-xs">✦</span><span className="h-px w-14 bg-[#8e744b]" />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {NOTES.map((item) => {
                const active = selected === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { setSelected(active ? null : item.id); setPromiseOpen(false); }}
                    aria-pressed={active}
                    className={`group min-h-[112px] rounded-[6px] border px-5 py-4 text-left transition duration-200 focus:outline-none focus:ring-2 focus:ring-[#d9bd86]/60 focus:ring-offset-2 focus:ring-offset-[#11100e] ${active ? "border-[#d9bd86] bg-[#c9a96e]/[0.12]" : "border-[#6e6049]/70 bg-[#ffffff]/[0.02] hover:border-[#c9a96e]/70 hover:bg-[#c9a96e]/[0.06]"}`}
                  >
                    <span className="text-xl text-[#d9bd86]" aria-hidden="true">{item.icon}</span>
                    <span className="mt-2 block font-serif text-[19px] text-[#f0e3cc]">{item.title}</span>
                    <span className="mt-1 block text-[11px] leading-5 text-[#a99b85]">{item.subtitle}</span>
                  </button>
                );
              })}
            </div>

            {note && (
              <article key={note.id} aria-live="polite" className="mt-5 border border-[#c9a96e]/35 bg-[#c9a96e]/[0.055] px-5 py-7 text-center sm:px-9 sm:py-9">
                <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#c9a96e]">A note for your heart</p>
                <h2 className="mt-3 font-serif text-[27px] text-[#e2c58f]">{note.title}</h2>
                <p className="mt-5 font-serif text-[18px] leading-[1.9] text-[#e6dac5] sm:text-[20px]">{note.note}</p>
                <p className="mt-6 text-[12px] italic text-[#c9a96e]">{note.signoff}</p>
              </article>
            )}

            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setPromiseOpen((value) => !value)}
                aria-expanded={promiseOpen}
                className="inline-flex items-center gap-2 text-[11px] font-medium text-[#c9a96e] transition hover:text-[#f0dfb8] focus:outline-none focus:underline focus:underline-offset-4"
              >
                <span aria-hidden="true">✧</span>{promiseOpen ? "Keep my little promise tucked away" : "There's one promise I want you to keep"}
              </button>
              {promiseOpen && (
                <div className="mx-auto mt-4 max-w-[440px] border-t border-[#c9a96e]/25 px-3 pt-5">
                  <p className="font-serif text-[21px] italic leading-9 text-[#e0cfb2]">
                    Never forget to be gentle with yourself. You deserve the same patience, care, and love that you so freely give to everyone else.
                  </p>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-[#8e7b5d]">A promise from me to you</p>
                </div>
              )}
            </div>

            <footer className="mt-10 flex items-center justify-center gap-2 text-[9px] font-medium uppercase tracking-[0.25em] text-[#8e7b5d]">
              <span className="h-px w-6 bg-[#8e744b]" />Made with love, only for Rupa<span className="h-px w-6 bg-[#8e744b]" />
            </footer>
          </div>
        </div>
      </section>
    </main>
  );
}
