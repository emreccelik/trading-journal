"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";

const primaryCls =
  "group flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-stone-700";

export default function HeroActions() {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) return <div className="mt-8 h-12" />;

  return (
    <div
      style={{ animationDelay: "250ms" }}
      className="animate-fade-up mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
    >
      {isSignedIn ? (
        <Link href="/journal" className={primaryCls}>
          İşlemlerime git
          <ArrowRight className="size-4 transition group-hover:translate-x-1" />
        </Link>
      ) : (
        <>
          <Link href="/sign-up" className={primaryCls}>
            Hemen başla
            <ArrowRight className="size-4 transition group-hover:translate-x-1" />
          </Link>
          <Link
            href="/sign-in"
            className="rounded-full border border-stone-300 bg-white/70 px-6 py-3 text-sm font-semibold text-stone-700 backdrop-blur transition hover:bg-white"
          >
            Giriş yap
          </Link>
        </>
      )}
    </div>
  );
}