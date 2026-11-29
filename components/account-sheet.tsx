"use client";

import { useState } from "react";
import Link from "next/link";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  BookOpen,
  LogIn,
  LogOut,
  Menu,
  UserPlus,
  UserRound,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export default function AccountSheet() {
  const { user, isSignedIn } = useUser();
  const { signOut, openUserProfile } = useClerk();
  const [open, setOpen] = useState(false);

  // Clerk'in profil penceresi, açık sheet'in üstünde tıklanamaz kalır.
  // Önce sheet'i kapatıp sonra açıyoruz.
  function handleProfile() {
    setOpen(false);
    setTimeout(() => openUserProfile(), 200);
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <button
  type="button"
  onClick={() => setOpen(true)}
  aria-label="Menüyü aç"
  className="flex size-10 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 shadow-sm transition hover:bg-stone-100 hover:text-orange-500"
>
  <Menu className="size-5" />
</button>

      <SheetContent side="right" className="flex flex-col gap-0 p-0">
        <SheetHeader className="border-b border-stone-100 p-6">
          <SheetTitle>Hesabım</SheetTitle>
          <SheetDescription>
  {isSignedIn
    ? "Profilini yönet ya da çıkış yap."
    : "Giriş yap ya da hesap oluştur."}
</SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-4 p-6">
  {isSignedIn ? (
    <>
      <div className="flex items-center gap-3 rounded-2xl bg-linear-to-br from-orange-50 via-rose-50 to-violet-50 p-4">
        {user?.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={user.imageUrl}
            alt=""
            className="size-12 rounded-full object-cover"
          />
        )}
        <div className="min-w-0">
          <p className="truncate font-semibold">
            {user?.fullName ?? user?.username ?? "Hesabım"}
          </p>
          <p className="truncate text-xs text-stone-500">
            {user?.primaryEmailAddress?.emailAddress}
          </p>
        </div>
      </div>

      <div className="space-y-1">
        <Link
          href="/journal"
          onClick={() => setOpen(false)}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
        >
          <BookOpen className="size-5" />
          İşlemlerim
        </Link>

        <button
          type="button"
          onClick={handleProfile}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-100"
        >
          <UserRound className="size-5" />
          Profili yönet
        </button>

        <button
          type="button"
          onClick={() => signOut({ redirectUrl: "/" })}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
        >
          <LogOut className="size-5" />
          Çıkış yap
        </button>
      </div>
    </>
  ) : (
    <div className="space-y-3">
      <Link
        href="/sign-in"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 py-3 text-sm font-semibold text-white transition hover:bg-stone-700"
      >
        <LogIn className="size-4" />
        Giriş yap
      </Link>
      <Link
        href="/sign-up"
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-stone-200 py-3 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
      >
        <UserPlus className="size-4" />
        Kayıt ol
      </Link>
    </div>
  )}
</div>
      </SheetContent>
    </Sheet>
  );
}