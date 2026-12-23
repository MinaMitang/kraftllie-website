import Image from "next/image";
import Link from "next/link";
import Flowers from "../assets/plates/Flowers.png";
import charmCollection from "../assets/plates/Crocheted Charm Sample Collection.png";
import CopyRequest from "./CopyRequest";

const socialLinks = [
  {
    name: "Facebook",
    acceptsRequests: true,
    href: "https://www.facebook.com/kraftlliekel?rdid=H265a5bMwsqxeqkX&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1A79k5xabo%2F#",
    description: "I share shop updates and new crochet designs here.",
    color: "bg-[#F5DEFA] text-[#8625A5]",
    icon: (
      <path
        fill="currentColor"
        d="M14 22v-9h3l.5-3.5H14v-2c0-1.2.4-1.9 2-1.9h1.8V2.3A21 21 0 0 0 15 2c-3.1 0-5 1.9-5 5.1v2.4H7V13h3v9z"
      />
    ),
  },
  {
    name: "Instagram",
    acceptsRequests: true,
    href: "https://www.instagram.com/kraftllie?lqvp=MXdjYWg5amM1d2gzMg%3D%3D",
    description: "See my latest keychains up close, from the first stitch to the finished piece.",
    color: "bg-[#FCE0EB] text-[#A33470]",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.25" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </g>
    ),
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@kraftllie?_r=1&_t=ZS-9CR6EmiTpWT",
    description: "Watch me turn a ball of yarn into a tiny crochet charm.",
    color: "bg-[#D9F3EF] text-[#176D70]",
    icon: (
      <path
        fill="currentColor"
        d="M13 2h3.5A5.5 5.5 0 0 0 22 7.5V11a9 9 0 0 1-5.5-1.88v6.38A6.5 6.5 0 1 1 10 9v3.5a3 3 0 1 0 3 3V2Z"
      />
    ),
  },
];

export default function Home() {
  return (
    <>
      <main id="home" tabIndex={-1} className="bg-[#FFF8EF] text-[#49083B]">
  <section className="bg-[#F5DEFA]">
    <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 lg:grid-cols-[2fr_3fr] lg:px-12">
      <div className="@container">
        <h1 className="font-display text-[clamp(1.75rem,11cqi,3.125rem)] font-extrabold leading-tight">
          EVERYTHING
          <span className="block text-[#8625A5]">made with Love.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg leading-relaxed">
          I crochet keychains and other things by hand, one stitch at a time.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            href="/creations"
            className="rounded-full bg-[#8625A5] px-6 py-3 font-bold text-white hover:bg-[#691B83]"
          >
            Browse all creations
          </Link>
          <a href="#socials" className="font-bold underline underline-offset-4">
            Find me on social media
          </a>
        </div>
      </div>
      <Image
        src={Flowers}
        alt="Flowers grouped"
        sizes="(min-width: 1024px) 55vw, 100vw"
        className="h-auto w-full"
        preload
      />
    </div>
  </section>

  <section id="socials" tabIndex={-1} className="mx-auto max-w-6xl px-6 py-14 text-center">
    <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Follow My Socials</h2>
    <ul className="mt-8 grid justify-items-center gap-10 md:grid-cols-3">
      {socialLinks.map(({ name, href, description, icon, color }) => {
        const content = (
          <>
            <span
              className={`mx-auto grid size-24 place-items-center rounded-full outline-2 -outline-offset-6 outline-dashed outline-current/50 ${color}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-12">
                {icon}
              </svg>
            </span>
            <h3 className="mt-4 text-xl font-bold group-hover:underline underline-offset-4">
              {name}
              {href && <span aria-hidden="true"></span>}
            </h3>
            <p className="mt-2 leading-relaxed">{description}</p>
          </>
        );

        return (
          <li key={name} className="w-full max-w-xs">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  </section>

  <section id="creations" tabIndex={-1} className="bg-[#F5DEFA] px-6 py-14 text-center">
    <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Sample work</h2>
    <Link href="/creations" className="mt-3 inline-block font-bold underline underline-offset-4">
      Browse all creations
    </Link>
    <div className="mx-auto mt-6 max-w-2xl">
      <Image
        src={charmCollection}
        alt="Crocheted Charm Sample Collection"
        width={1536}
        height={1024}
        sizes="(max-width: 720px) 100vw, 672px"
        className="h-auto w-full"
      />
    </div>
  </section>

  <section id="about" tabIndex={-1} className="mx-auto max-w-2xl px-6 py-14">
    <h2 className="font-display text-2xl font-extrabold sm:text-3xl">About me</h2>
    <p className="mt-4 leading-relaxed">
      Hi! I&apos;m the person behind Kraftllie. I love making things, getting creative, and turning simple ideas into something special.
       I make crochet pieces and customized prints, whether it&apos;s a little gift for someone you love, a keepsake to remember,
      or just something fun you&apos;ve been wanting to have.

      Most things are made to order, so we can work together on the colors, details,
      and little touches that make each piece yours.
      Thanks for stopping by and supporting my little creative corner. ♡
    </p>
  </section>

  <section id="contact" tabIndex={-1} className="bg-[#F5DEFA] px-6 py-14">
    <div className="mx-auto max-w-2xl">
      <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Custom request</h2>
      <p className="mb-5 mt-3 leading-relaxed">
        Fill in the details, then copy and paste your request into a message on
        Facebook or Instagram. I’ll confirm availability when I reply.
      </p>
      <CopyRequest>
        {socialLinks.filter((link) => link.acceptsRequests && link.href).map(({ name, href, color, icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 font-bold underline underline-offset-4 hover:text-[#8625A5]"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-6 rounded-full ${color}`}>
              {icon}
            </svg>
            {name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </CopyRequest>
    </div>
  </section>
</main>

<footer className="bg-[#49083B] px-6 py-6 text-white">
  <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-3">
    <p className="mr-auto font-display text-xl font-extrabold">Kraftllie</p>
    <a href="#home" className="underline underline-offset-4">Back to top</a>
  </div>
</footer>
    </>
  );
}
