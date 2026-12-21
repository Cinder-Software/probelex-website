import { site } from "@/lib/site";

// Geçici ana sayfa: bölümler uygulama planının 3. görevinde eklenir.
export default function Home() {
  return (
    <main id="content" className="shell flex flex-1 flex-col justify-center gap-6 py-24">
      <h1 className="font-serif text-h1 font-semibold">{site.home.heading}</h1>
      <p className="max-w-2xl">{site.home.lead}</p>
    </main>
  );
}
