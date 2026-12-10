import Image from "next/image";
import Link from "next/link";

import NavLinks from "@/components/NavLinks";

import bazaar from "@/assets/marginalia/bazaar.jpeg";
import diwali from "@/assets/marginalia/diwali.jpeg";
import nyc from "@/assets/marginalia/nyc.jpg";
import nyc2 from "@/assets/marginalia/nyc2.png";
import montserrat from "@/assets/marginalia/montserrat.jpeg";
import myReligion from "@/assets/marginalia/my_religion.jpeg";
import turkey from "@/assets/marginalia/turkey.jpeg";
import sf from "@/assets/marginalia/sf.jpeg";
import ultimateFrisbee from "@/assets/marginalia/ultimate_frisbee.jpeg";
import waCC2 from "@/assets/marginalia/w@cc_2.jpg";

export const metadata = {
  title: "Marginalia — Muskan Mahajan",
};

export default function MarginaliaPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16 sm:px-10 md:py-24">
      <div className="mb-4 flex items-center justify-between gap-6">
        <h1 className="font-samarkan text-4xl tracking-tight text-brown">
          <Link href="/" aria-label="marginalia, back to home">marginalia</Link>
        </h1>
        <NavLinks />
      </div>
      <div className="flex flex-col-reverse gap-8 md:flex-row md:items-start md:justify-between">
        <div className="grid min-w-0 max-w-164 flex-1 grid-cols-2 grid-rows-[1fr_1fr_auto_auto] gap-4">
          <div className="group relative block min-w-0">
            <Image
              src={sf}
              alt="Posing in front of the Painted Ladies in San Francisco at sunset"
              fill
              sizes="(min-width: 768px) 320px, 50vw"
              className="object-cover object-bottom"
            />
            <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="text-center text-base text-marigold drop-shadow-md">
                Sunset ft. Painted Ladies
              </span>
            </div>
          </div>
          <div className="flex min-w-0 flex-col items-start gap-2">
            <a
              href={myReligion.src}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-brown underline decoration-brown underline-offset-4"
            >
              <strong>[READ]</strong> On Karma
            </a>
            <div className="group relative w-full flex-1">
              <Image
                src={montserrat}
                alt="Montserrat"
                fill
                sizes="(min-width: 768px) 320px, 50vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="text-center text-base text-marigold drop-shadow-md">
                  Montserrat, Spain – the hike that got me on my four limbs
                </span>
              </div>
            </div>
          </div>
          <div className="col-start-1 row-start-2 flex min-w-0 flex-col items-start gap-2 self-start">
            <a
              href="https://lnkd.in/p/eampgwqa"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="On Surrendering"
              className="group relative block w-full"
            >
              <Image
                src={turkey}
                alt="Sipping tea in a spice and tea shop in Turkey"
                sizes="(min-width: 768px) 320px, 50vw"
                className="block h-auto w-full"
              />
              <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="text-center text-base text-marigold drop-shadow-md">
                  36 hours in Turkey
                </span>
              </div>
            </a>
            <a
              href="https://lnkd.in/p/eampgwqa"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-brown underline decoration-brown underline-offset-4"
            >
              <strong>[READ]</strong> On Surrendering
            </a>
          </div>
          <div className="col-start-2 row-start-2 flex min-w-0 flex-col items-start gap-2">
            <a
              href="https://www.cc.gatech.edu/news/hack-wcc-gives-students-24-hours-turn-ideas-impact"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base text-brown underline decoration-brown underline-offset-4"
            >
              <strong>[NEWS]</strong> Hack Like W@CC 2026 featured by GT
            </a>
            <a
              href="https://www.cc.gatech.edu/news/hack-wcc-gives-students-24-hours-turn-ideas-impact"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hack Like W@CC 2026 featured by GT"
              className="group relative block w-full flex-1"
            >
              <Image
                src={waCC2}
                alt="Three friends smiling in front of Tech Tower at Georgia Tech"
                fill
                sizes="(min-width: 768px) 320px, 50vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="text-center text-base text-marigold drop-shadow-md">
                  3/5 of W@CC 2026
                </span>
              </div>
            </a>
          </div>
          <div className="group relative col-span-2 row-start-3 aspect-5/3 min-w-0">
            <Image
              src={ultimateFrisbee}
              alt="Playing ultimate frisbee"
              fill
              sizes="(min-width: 768px) 656px, 100vw"
              className="object-cover object-bottom"
            />
            <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="text-center text-base text-marigold drop-shadow-md">
                Ultimate Frisbee at Barcelona, circa 2024 – One of my happiest
                memories in Spain! Throwing discs and running around with my
                classmates gave me a new appreciation for group sports
              </span>
            </div>
          </div>
          <div className="group relative col-start-1 row-start-4 aspect-4/5 min-w-0">
            <Image
              src={bazaar}
              alt="Entrance to the Grand Bazaar in Istanbul"
              fill
              sizes="(min-width: 768px) 320px, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="text-center text-base text-marigold drop-shadow-md">
                Discovered my love for citrus tea at the Grand Bazaar
              </span>
            </div>
          </div>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-4 md:w-96">
          <Link
            href="/marginalia/potlucks"
            aria-label="you need to organize at least three potlucks"
            className="group relative block w-full"
          >
            <Image
              src={diwali}
              alt="Diwali"
              sizes="(min-width: 768px) 384px, 100vw"
              className="block h-auto w-full"
            />
            <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              <span className="text-center text-base text-marigold drop-shadow-md">
                Diwali 2026
              </span>
            </div>
          </Link>
          <Link
            href="/marginalia/potlucks"
            className="self-start text-base text-brown underline decoration-brown underline-offset-4"
          >
            <strong>[READ]</strong> you need to organize at least three potlucks
          </Link>
          <div className="grid w-full grid-cols-2 gap-4">
            <div className="group relative aspect-3/4 min-w-0">
              <Image
                src={nyc2}
                alt="New York City"
                fill
                sizes="(min-width: 768px) 184px, 50vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="text-center text-base text-marigold drop-shadow-md">
                  First NYC trip, thanks to Millennium LLC
                </span>
              </div>
            </div>
            <div className="group relative aspect-3/4 min-w-0">
              <Image
                src={nyc}
                alt="New York City"
                fill
                sizes="(min-width: 768px) 184px, 50vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-brick/60 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-3 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <span className="text-center text-base text-marigold drop-shadow-md">
                  From Brooklyn Bridge at night
                </span>
              </div>
            </div>
          </div>
          <a
            href="https://paulgraham.com/cities.html"
            target="_blank"
            rel="noopener noreferrer"
            className="self-start text-base text-brown underline decoration-brown underline-offset-4"
          >
            <strong>[BOOKMARK]</strong> Every city sends a message
          </a>
          <iframe
            data-testid="embed-iframe"
            title="Spotify playlist"
            src="https://open.spotify.com/embed/playlist/7MeHFgyD3s6purkOXERFiO?utm_source=generator&si=403ec531000a4272"
            width="100%"
            height="352"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="w-full rounded-xl border-0"
          />
        </div>
      </div>
    </main>
  );
}
