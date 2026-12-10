import Image from "next/image";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import { experiencesV3, type Extra } from "@/content/experiences-v3";

export const metadata = {
  title: "Experiences — Muskan Mahajan",
};

export default function ExperiencesV3Page() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16 sm:px-10 md:py-24">
      <div className="mb-10 flex items-center justify-between gap-6">
        <h1 className="font-samarkan text-4xl tracking-tight text-brown">
          <Link href="/" aria-label="experiences, back to home">experiences</Link>
        </h1>
        <NavLinks />
      </div>

      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {experiencesV3.map((exp) => (
          <li key={exp.id} className="flex">
            <article
              aria-labelledby={exp.id}
              className="relative flex w-full flex-col overflow-hidden rounded-xl border border-brown/20 bg-[#f3eadc] p-5 shadow-[0_1px_2px_rgb(111_74_47/0.06),0_4px_14px_rgb(111_74_47/0.07)] sm:p-6"
            >
              {/* Accent stripe along the top edge */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-brown via-brown-deep to-brick"
              />

              <header className="flex items-start gap-3">
                <Image
                  src={exp.logo.src}
                  alt={exp.logo.alt}
                  width={44}
                  height={44}
                  className="size-11 shrink-0 rounded-md border border-brown/10 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                    <h2 id={exp.id} className="font-literata text-2xl leading-tight font-semibold text-brown">
                      {exp.name}
                    </h2>
                    <span className="mt-1 rounded-full border border-brown/25 bg-cream px-2.5 py-0.5 text-[0.7rem] font-semibold tracking-wider text-brown uppercase">
                      {exp.dates}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-brick">{exp.role}</p>
                </div>
              </header>

              <p className="mt-4 text-[0.95rem] leading-7 text-brown">{exp.summary}</p>
              {exp.link && (
                <p className="mt-4 text-[0.95rem] leading-7 text-brown">
                  🔗:{" "}
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brick underline decoration-brick/50 underline-offset-4 hover:decoration-brick"
                  >
                    {exp.linkLabel ?? exp.link.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  </a>
                </p>
              )}

              <ul aria-label="Tech stack" className="mt-auto flex pt-5 flex-wrap gap-2">
                {exp.stack.map((tech) => (
                  <li
                    key={tech}
                    className="flex items-center gap-1.5 rounded-full border border-brown/20 bg-cream px-3 py-1 font-sans text-xs font-medium text-brown-deep"
                  >
                    <span aria-hidden className="size-1.5 rounded-full bg-brick" />
                    {tech}
                  </li>
                ))}
              </ul>

              {exp.extra && <Unfold extra={exp.extra} />}
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}

// A native <details>, so it opens and closes without any JavaScript.
function Unfold({ extra }: { extra: Extra }) {
  return (
    <details className="group mt-5 border-t border-brown/15 pt-3">
      <summary className="flex cursor-pointer list-none items-center justify-end gap-2 font-sans text-[0.7rem] font-semibold tracking-wider text-brown uppercase select-none [&::-webkit-details-marker]:hidden">
        <span>{extra.label}</span>
        <span
          aria-hidden
          className="flex size-5 items-center justify-center rounded-full border border-brown/40 text-sm leading-none font-normal transition-transform duration-200 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <p className="mt-3 text-[0.95rem] leading-7 text-brown">
        {extra.text}
      </p>
    </details>
  );
}
