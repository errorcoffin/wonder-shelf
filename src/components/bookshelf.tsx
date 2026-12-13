import Link from "next/link";
import { books } from "@/data/books";

export function Bookshelf() {
  return (
    <div className="animate-shelf mx-auto w-full max-w-4xl px-2 sm:px-4 md:px-6">
      <div className="eu-bookshelf relative overflow-hidden px-4 pb-5 pt-4 sm:px-6 sm:pb-6 md:px-8">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-5 bg-[linear-gradient(90deg,#2a170f,#5a3220_40%,#2a170f)] shadow-[inset_-2px_0_0_rgba(198,161,91,0.35)] md:w-7"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-5 bg-[linear-gradient(270deg,#2a170f,#5a3220_40%,#2a170f)] shadow-[inset_2px_0_0_rgba(198,161,91,0.35)] md:w-7"
        />

        <div className="eu-cornice relative mx-auto mb-4 flex h-4 items-center justify-center md:h-5">
          <span className="font-display text-[0.65rem] tracking-[0.45em] text-[#2a170f]/80 uppercase">
            Wonder Cabinet
          </span>
        </div>

        <div className="eu-bookshelf-inner relative mx-1 border border-[#c6a15b]/35 px-4 pb-3 pt-10 sm:mx-2 sm:px-8 sm:pt-12 md:px-10 md:pb-4 md:pt-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-4 flex justify-between font-display text-[10px] tracking-[0.35em] text-gold/55 uppercase md:inset-x-12"
          >
            <span>Est.</span>
            <span>Wonderland</span>
            <span>Vol. I</span>
          </div>

          <div className="relative flex min-h-[22rem] items-end justify-center gap-3 sm:min-h-[26rem] sm:gap-4 md:min-h-[30rem] md:gap-5">
            {books.map((book) => (
              <Link
                key={book.slug}
                href={`/books/${book.slug}`}
                className="eu-book group relative flex w-[3.6rem] flex-col items-center justify-between rounded-[2px] px-1.5 py-5 sm:w-[4.5rem] sm:py-6 md:w-[5.25rem] md:py-7"
                style={{
                  height: `${Math.max(book.height, 80)}%`,
                  background: `
                    linear-gradient(180deg, rgba(198,161,91,0.55) 0 10px, transparent 10px calc(100% - 10px), rgba(198,161,91,0.45) calc(100% - 10px)),
                    linear-gradient(90deg, color-mix(in srgb, ${book.spineColor} 72%, #000) 0%, ${book.spineColor} 38%, color-mix(in srgb, ${book.spineColor} 80%, #fff) 72%, color-mix(in srgb, ${book.spineColor} 70%, #000) 100%)
                  `,
                  color: book.spineText,
                }}
                aria-label={`打開《${book.title}》`}
              >
                <span
                  aria-hidden
                  className="absolute top-8 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full border border-gold/60"
                />
                <span className="mt-3 font-display text-[0.65rem] tracking-[0.28em] text-gold uppercase opacity-95 sm:text-xs">
                  {book.spine}
                </span>
                <span className="font-chinese [writing-mode:vertical-rl] text-base font-semibold tracking-[0.3em] sm:text-lg md:text-xl">
                  {book.title}
                </span>
                <span className="mb-1 font-display text-[0.55rem] tracking-[0.2em] opacity-70 sm:text-[0.65rem]">
                  {book.kind === "world" ? "LORE" : "OC"}
                </span>
              </Link>
            ))}
          </div>

          <div className="eu-plank mt-1 h-5 md:h-6" />
          <p className="mt-3 text-center font-display text-xs tracking-[0.2em] text-[#f0dfc2]/85 uppercase md:text-sm">
            Choose a volume
          </p>
        </div>

        <div className="eu-cornice mx-auto mt-4 h-2.5 w-[94%]" />
      </div>
    </div>
  );
}
