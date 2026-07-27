import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Pages", href: "/pages" },
  { label: "E-commerce", href: "/e-commerce" },
  { label: "RTL Version", href: "/rtl" },
  { label: "Theme Docs", href: "/docs" },
];

export default function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0b0d12] text-white">
      {/* Background image */}
      <Image
        src="/backgroundimage.svg"
        alt=""
        fill
        priority
        className="absolute inset-0 -z-10 object-cover"
      />
      {/* Optional darkening overlay for text legibility */}
      <div className="absolute inset-0 -z-10 bg-black/20" />

      {/* Header */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logoMosto.svg"
            alt="Mosto"
            width={120}
            height={32}
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-white/90 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/buy-now"
          className="rounded-md bg-[#ef4136] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#d8382e]"
        >
          Buy Now
        </Link>
      </header>

      {/* Hero content */}
      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 py-28 text-center sm:py-36 lg:py-44">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-white/70">
          We Create Digital Products
        </p>

        <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
          Introducing Our Creative Agency.
        </h1>

        <Link
          href="/work"
          className="mt-10 rounded-md bg-[#ef4136] px-8 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#d8382e]"
        >
          SEE OUR WORK
        </Link>
      </div>
    </section>
  );
}