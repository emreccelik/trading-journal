import { ImagePlus, Pencil, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import ColorBlobs from "@/components/color-blobs";
import HeroActions from "@/components/hero-actions";

const features = [
  {
    icon: ImagePlus,
    title: "Hızlı kayıt",
    text: "Grafik, tarih, parite ve sonuç tek formda.",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Wallet,
    title: "Ayrı hesaplar",
    text: "Ana bakiye ve fon ayrı hesaplanır.",
    color: "bg-violet-100 text-violet-600",
  },
  {
    icon: Pencil,
    title: "Kolay düzenleme",
    text: "Kalem ikonuyla işlemi güncelle.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    icon: ShieldCheck,
    title: "Sadece sana ait",
    text: "Verilerin hesabına özel saklanır.",
    color: "bg-emerald-100 text-emerald-600",
  },
];

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-dvh items-center overflow-hidden">
      <ColorBlobs />

      <div className="mx-auto w-full max-w-3xl px-4 py-24 text-center">
        <span className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/70 px-4 py-1.5 text-xs font-medium text-orange-700 backdrop-blur md:text-sm">
          <Sparkles className="size-4" />
          Kişisel işlem günlüğü
        </span>

        <h1
          style={{ animationDelay: "100ms" }}
          className="animate-fade-up mt-6 text-4xl font-bold tracking-tight md:text-6xl lg:text-7xl"
        >
          <span className="bg-linear-to-r from-orange-500 via-rose-500 to-violet-600 bg-clip-text text-transparent">
            Emre Çelik
          </span>
          <br />
          <span className="text-stone-900">Trading Journal</span>
        </h1>

        <p
          style={{ animationDelay: "200ms" }}
          className="animate-fade-up mx-auto mt-6 max-w-2xl text-base leading-relaxed text-stone-600 md:text-lg"
        >
          İşlemlerini tek bir yerde düzenli tut. Yeni işlem kartına tıklayıp
          grafik ekran görüntüsünü yükle, tarihi ve pariteyi yaz, işlemin kâr mı
          zarar mı olduğunu seç, gelen ya da giden parayı gir ve kısa bir
          açıklama ekleyerek kaydet. Kaydettiğin her işlem kartlar hâlinde
          anasayfada görünür, istediğin zaman kalem ikonuyla düzenleyebilirsin.
          Ana bakiye ve fon işlemlerin ayrı ayrı hesaplanır, toplam kâr ve zarar
          sağ üstte anlık olarak güncellenir. Verilerin sadece senin hesabına
          bağlıdır ve telefon, tablet ya da bilgisayardan aynı şekilde
          erişebilirsin.
        </p>

        <HeroActions />

        <div className="mt-10 grid grid-cols-2 gap-3 text-left md:grid-cols-4 md:gap-4">
          {features.map(({ icon: Icon, title, text, color }, i) => (
            <div
              key={title}
              style={{ animationDelay: `${300 + i * 80}ms` }}
              className="animate-fade-up rounded-2xl border border-stone-200 bg-white/70 p-4 backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <span
                className={`flex size-10 items-center justify-center rounded-xl ${color}`}
              >
                <Icon className="size-5" />
              </span>
              <h3 className="mt-3 text-sm font-semibold">{title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-500">
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}