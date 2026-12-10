import Link from "next/link";

const linkClass = "underline decoration-brown underline-offset-4";

export default function NavLinks() {
  return (
    <nav aria-label="Main" className="flex gap-5 font-literata text-base text-brown">
      <Link href="/experiences" className={linkClass}>
        experiences
      </Link>
      <a
        href="/assets/resume/Mahajan_Muskan_Resume_Full_Stack_Website.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        resume
      </a>
      <Link href="/marginalia" className={linkClass}>
        marginalia
      </Link>
    </nav>
  );
}
