import { Logo } from "@/components/logo";
import { site } from "@/lib/site";

// Geçici ana sayfa: site planı (docs/plan/site-plani.md) onaylanınca bölümlerle değişecek.
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-8 px-6 py-24">
      <Logo label={site.logoLabel} className="h-12 w-auto self-start" />
      <h1 className="font-serif text-5xl font-semibold leading-tight tracking-tight">{site.home.heading}</h1>
      <p className="max-w-2xl text-lg leading-7 text-lead">{site.home.lead}</p>
    </main>
  );
}
