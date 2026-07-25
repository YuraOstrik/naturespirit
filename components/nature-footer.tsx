'use client'

import { ArrowUp } from 'lucide-react'

export function NatureFooter() {
  return (
    <footer className="bg-[oklch(0.24_0.03_150)] px-6 py-20 text-white md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.35em] text-white/60">The Wild Calling</p>
        <h2 className="text-balance font-serif text-4xl font-medium leading-tight md:text-6xl">
          Protect what remains wild.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-pretty leading-relaxed text-white/70">
          Every forest, river, and mountain is a story still being written. May we listen closely, and tread gently.
        </p>

        <a
          href="#top"
          className="group mt-12 flex flex-col items-center gap-3 text-white/80 transition-colors hover:text-white"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 transition-transform duration-300 group-hover:-translate-y-1">
            <ArrowUp className="h-5 w-5" />
          </span>
          <span className="text-xs uppercase tracking-[0.3em]">Back to Top</span>
        </a>

        <p className="mt-16 text-xs text-white/40">
          Photography via Unsplash. Crafted as a tribute to the natural world.
        </p>
      </div>
    </footer>
  )
}
