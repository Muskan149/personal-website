import Hero from "@/components/Hero";
import MarketBanner from "@/components/MarketBanner";
import NavLinks from "@/components/NavLinks";

export default function Home() {
  return (
    <main className="mx-auto w-full md:max-w-5xl px-6 py-17 md:py-20 sm:px-10">
      <div className="flex items-end justify-between gap-6">
        <h1 className="font-samarkan text-5xl tracking-tight text-brown">
          <span className="font-literata">mus</span>kan <span className="font-literata">mah</span>ajan
        </h1>
        <NavLinks />
      </div>
      <div className="mt-14 md:mt-16">
        <Hero />
      </div>
      <MarketBanner />
    </main>
  );
}
