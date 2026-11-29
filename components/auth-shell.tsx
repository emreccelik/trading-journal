import { LineChart } from "lucide-react";
import ColorBlobs from "@/components/color-blobs";

export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-stone-50 p-4 md:p-8">
      <ColorBlobs />

      <div className="grid w-full max-w-5xl items-center gap-8 md:grid-cols-2 md:gap-12">
        <div className="animate-fade-up text-center md:text-left">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg md:mx-0">
            <LineChart className="size-6" />
          </span>

          <h1 className="mt-5 text-3xl font-bold tracking-tight md:text-5xl">
            <span className="bg-linear-to-r from-orange-500 via-rose-500 to-violet-600 bg-clip-text text-transparent">
              Emre Çelik
            </span>
            <br />
            Trading Journal
          </h1>

          <p className="mt-4 hidden max-w-md text-stone-600 md:block">
            İşlemlerini kaydet, ana bakiye ve fon kârını ayrı ayrı takip et.
            Giriş yap ya da hesap oluştur ve başla.
          </p>
        </div>

        <div className="animate-pop-in flex justify-center">{children}</div>
      </div>
    </main>
  );
}