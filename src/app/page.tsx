import { Bookshelf } from "@/components/bookshelf";
import { LogoIntro } from "@/components/logo-intro";
import { WonderShell } from "@/components/wonder-shell";
import { site } from "@/data/books";

export default function Home() {
  return (
    <LogoIntro>
      <WonderShell>
        <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col justify-center px-4 py-10 md:px-8 md:py-14">
          <header className="mb-8 text-center md:mb-10">
            <p className="font-display text-xs tracking-[0.4em] text-ink/55 uppercase">
              Alice in Wonderland · OC
            </p>
            <h1 className="mt-3 font-chinese text-4xl font-semibold tracking-wide text-ink md:text-6xl">
              {site.name}
            </h1>
            <p className="mt-2 font-display text-lg tracking-[0.2em] text-rose/90 uppercase md:text-xl">
              {site.nameEn}
            </p>
            <p className="mx-auto mt-4 max-w-md font-chinese text-base leading-relaxed text-ink/75 md:text-lg">
              {site.tagline}
            </p>
          </header>
          <Bookshelf />
          <p className="mx-auto mt-8 max-w-md text-center font-chinese text-sm leading-relaxed text-ink/65">
            點開書脊：愛麗絲、帽匠、紅心皇后，或仙境世界手記。
          </p>
        </main>
      </WonderShell>
    </LogoIntro>
  );
}
