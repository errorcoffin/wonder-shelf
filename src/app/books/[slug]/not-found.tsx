import Link from "next/link";
import { WonderShell } from "@/components/wonder-shell";

export default function BookNotFound() {
  return (
    <WonderShell>
      <main className="mx-auto flex min-h-screen w-full max-w-xl flex-col items-center justify-center px-5 text-center">
        <h1 className="font-chinese text-3xl font-semibold text-ink">這本書不在架上</h1>
        <p className="mt-3 font-chinese text-base text-ink/70">
          可能掉進兔子洞了，或網址寫錯。
        </p>
        <Link
          href="/"
          className="mt-8 font-chinese text-sm text-ink underline underline-offset-4"
        >
          回到書閣
        </Link>
      </main>
    </WonderShell>
  );
}
