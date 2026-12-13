import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { WonderShell } from "@/components/wonder-shell";
import { books, getBook } from "@/data/books";

export function generateStaticParams() {
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return { title: "找不到書頁" };
  return {
    title: `《${book.title}》— 不思議書閣`,
    description: book.summary,
  };
}

function BookFallback() {
  return (
    <WonderShell>
      <main className="mx-auto flex min-h-screen w-full max-w-3xl items-center justify-center px-5">
        <p className="font-chinese text-base text-ink/60">翻開書頁中…</p>
      </main>
    </WonderShell>
  );
}

async function BookContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  return (
    <WonderShell>
      <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col px-5 py-10 md:px-8 md:py-14">
        <Link
          href="/"
          className="animate-rise w-fit font-chinese text-sm text-ink/65 transition-colors hover:text-ink"
        >
          ← 回到書閣
        </Link>

        <article className="animate-rise-delay mt-8 rounded-sm border border-ink/10 bg-[color-mix(in_srgb,#f7f0e4_88%,transparent)] p-6 shadow-[0_12px_40px_rgba(42,36,32,0.08)] backdrop-blur-[2px] md:mt-10 md:p-10">
          <p className="font-display text-xs tracking-[0.28em] text-rose uppercase">
            {book.kind === "world" ? "World Note" : "Character"}
          </p>
          <h1 className="mt-3 font-chinese text-4xl font-semibold tracking-wide text-ink md:text-5xl">
            {book.title}
          </h1>
          <p className="mt-2 font-display text-xl text-ink/70 italic">{book.subtitle}</p>
          <div className="mt-5 h-px w-16 bg-rose" />

          <p className="mt-8 font-chinese text-base leading-8 text-ink md:text-lg md:leading-9">
            {book.summary}
          </p>

          <dl className="mt-10 grid gap-5 sm:grid-cols-3">
            {book.details.map((detail) => (
              <div key={detail.label}>
                <dt className="font-display text-xs tracking-[0.22em] text-ink/50 uppercase">
                  {detail.label}
                </dt>
                <dd className="mt-1 font-chinese text-base text-ink">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>

          <section className="mt-12">
            <h2 className="font-chinese text-xl font-semibold text-ink">手記</h2>
            <ul className="mt-4 space-y-3">
              {book.notes.map((note) => (
                <li
                  key={note}
                  className="border-b border-ink/10 pb-3 font-chinese text-base leading-8 text-ink/85"
                >
                  {note}
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </WonderShell>
  );
}

export default function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<BookFallback />}>
      <BookContent params={params} />
    </Suspense>
  );
}
