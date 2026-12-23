"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ComponentProps } from "react";
import logo from "../assets/plates/kraftllieLogo.png";

function SectionLink({ href, ...props }: ComponentProps<"a"> & { href: string }) {
  // Native fragments move the keyboard starting point as well as scrolling.
  return usePathname() === "/"
    ? <a href={href} {...props} />
    : <Link href={`/${href}`} {...props} />;
}

export default function SiteHeader() {
  const pathname = usePathname();

  // Next.js scrolls across routes but leaves focus on the previous link.
  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.focus({ preventScroll: true });
    }
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 bg-[#F5DEFA] px-3 py-2 text-[#49083B] shadow-sm sm:px-6 sm:py-3 lg:px-12">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-y-2 lg:flex-nowrap"
      >
        <SectionLink
          href="#home"
          className="flex items-center gap-1.5 font-display text-2xl font-extrabold min-[360px]:text-3xl sm:gap-3 sm:text-4xl"
        >
          {/* Show the mascot above the PNG's wordmark alongside the live name. */}
          <span className="h-12 w-8 overflow-hidden sm:h-16 sm:w-11">
            <Image
              src={logo}
              alt=""
              sizes="(min-width: 640px) 76px, 57px"
              className="h-[119%] w-full object-cover object-top"
              loading="eager"
            />
          </span>
          Kraftllie
        </SectionLink>

        <ul className="order-last flex w-full flex-wrap justify-between gap-x-2 text-xs font-bold leading-6 underline-offset-4 min-[400px]:text-sm sm:justify-center sm:gap-x-6 sm:text-base lg:order-none lg:w-auto xl:gap-x-10 [&_a]:block [&_a:hover]:underline">
          <li><SectionLink href="#home">Home</SectionLink></li>
          <li>
            <SectionLink href="#socials">
              <span className="max-[360px]:sr-only">My </span>Socials
            </SectionLink>
          </li>
          <li><SectionLink href="#creations">Sample work</SectionLink></li>
          <li><Link href="/creations">Creations</Link></li>
          <li>
            <SectionLink href="#about">
              About<span className="max-[360px]:sr-only"> me</span>
            </SectionLink>
          </li>
        </ul>

        <SectionLink
          href="#contact"
          className="rounded-full bg-[#8625A5] px-3 py-3 text-xs font-bold text-white hover:bg-[#691B83] min-[360px]:text-sm sm:px-6 sm:text-base"
        >
          Custom request
        </SectionLink>
      </nav>
    </header>
  );
}
