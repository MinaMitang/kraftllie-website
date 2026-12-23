import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { supabase } from "@/lib/supabase";
import { AskAboutPiece } from "../CopyRequest";

export const metadata = {
  title: "Crochet creations | Kraftllie",
  description: "Browse handmade crochet pieces and find inspiration for a custom request.",
};

type PageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

type Piece = {
  id: string;
  name: string;
  categories: { name: string } | null;
  product_images: { image_path: string; alt_text: string | null; sort_order: number }[];
};

export default function CreationsPage({ searchParams }: PageProps) {
  return (
    <main className="min-h-screen bg-[#FFF8EF] pb-16 text-[#49083B]">
      <header className="bg-[#F5DEFA] px-5 pb-10 pt-6 text-center">
        <h1 className="font-display text-4xl font-extrabold text-balance sm:text-5xl lg:text-6xl">Crochet creations</h1>
        <p className="mt-3">
          See a piece you love? Message me{" "}
          <Link href="/#socials" className="underline underline-offset-4">
            @Kraftllie
          </Link>
          .
        </p>
      </header>

      <section aria-label="Gallery" className="mx-auto max-w-6xl px-5 pt-8 text-center">
        <Suspense fallback={<p role="status">Loading creations…</p>}>
          <Gallery searchParams={searchParams} />
        </Suspense>
      </section>
    </main>
  );
}

async function Gallery({ searchParams }: PageProps) {
  // Read only published products and their related category and photo records.
  const { data, error } = await supabase
    .from("products")
    .select("id, name, categories(name), product_images(image_path, alt_text, sort_order)")
    .eq("published", true)
    .order("name")
    .overrideTypes<Piece[], { merge: false }>();

  if (error) {
    console.error("Gallery query failed", error.code);
    return <p role="alert">The gallery couldn’t load. Please try again later.</p>;
  }
  if (!data.length) {
    return (
      <p>
        New creations are coming soon.{" "}
        <Link href="/#creations" className="underline underline-offset-4">See sample work</Link>
      </p>
    );
  }

  // Build the filter links from categories that have published pieces.
  const names = data.flatMap((piece) => piece.categories ? [piece.categories.name] : []);
  const filters = ["All", ...new Set(names.sort())];
  const { category } = await searchParams;
  const current = typeof category === "string" && filters.includes(category) ? category : "All";
  const pieces = data
    .filter((piece) => current === "All" || piece.categories?.name === current)
    .map((piece) => ({
      ...piece,
      photo: [...piece.product_images].sort((a, b) => a.sort_order - b.sort_order)[0],
    }));

  // Request one hour of access to the visible cover photos in a single call.
  const paths = pieces.flatMap(({ photo }) => photo ? [photo.image_path] : []);
  const urls = new Map<string, string>();
  if (paths.length) {
    const result = await supabase.storage.from("crochet").createSignedUrls(paths, 3600);
    for (const file of result.data ?? []) {
      if (!file.error && file.path && file.signedUrl) urls.set(file.path, file.signedUrl);
    }
    if (urls.size < paths.length) console.error("Some gallery photos could not be signed.");
  }

  return (
    <>
      <nav aria-label="Filter by category" className="mb-8 flex flex-wrap justify-center gap-2">
        {filters.map((name) => (
          <Link
            key={name}
            href={name === "All" ? "/creations" : `/creations?category=${encodeURIComponent(name)}`}
            prefetch={false}
            aria-current={current === name ? "page" : undefined}
            className={`rounded-full px-4 py-2 text-sm ${current === name ? "bg-[#8625A5] text-white" : "bg-[#F5DEFA] hover:bg-[#EAC6F4]"}`}
          >
            {name}
          </Link>
        ))}
      </nav>

      <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {pieces.map(({ id, name, photo }) => {
          const url = photo && urls.get(photo.image_path);
          return (
            <li key={id}>
              {url ? (
                <a href={url} target="_blank" rel="noreferrer" aria-label={`Enlarge ${name} in a new tab`}>
                  <Image
                    src={url}
                    alt={photo.alt_text || name}
                    width={1200}
                    height={1200}
                    unoptimized
                    className="aspect-square w-full rounded-2xl object-contain"
                  />
                </a>
              ) : (
                <p className="grid aspect-square place-items-center rounded-2xl bg-[#F5DEFA]">
                  Photo unavailable
                </p>
              )}
              <h2 className="mt-3 text-lg font-bold">{name}</h2>
              <AskAboutPiece name={name} />
            </li>
          );
        })}
      </ul>
    </>
  );
}
