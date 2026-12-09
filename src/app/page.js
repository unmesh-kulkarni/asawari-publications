"use client";
import Image from "next/image";
import { BookCard } from "@/components/book-card";
import { Button, buttonClasses } from "@/components/ui";
import { publicationBooks } from "@/content/publicationBooks";
import { useModal } from "@/components/ModalProvider";

const featured =
  publicationBooks.find((book) => book.id === "5") ?? publicationBooks[0];

export default function Home() {
  const { openRequest } = useModal();

  return (
    <>
      <section className="relative overflow-hidden bg-sand">
        <div
          aria-hidden="true"
          lang="mr"
          className="pointer-events-none absolute -bottom-10 -right-4 select-none font-serif text-[7rem] font-bold leading-none text-sand-deep sm:text-[10rem] lg:-bottom-16 lg:text-[14rem]"
        >
          आसावरी
        </div>
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-16 sm:px-6 md:flex-row md:py-20 lg:px-8">
          <div className="flex flex-1 flex-col gap-5">
            <p className="text-lg font-semibold text-saffron" lang="mr">
              आसावरी प्रकाशन · Beed
            </p>
            <h1 className="max-w-2xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              Welcome to Asawari Prakashan
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-ink-soft">
              Discover our carefully curated collection of books from our
              publication, or ask us to find the one you&apos;re looking for.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a href="#publications" className={buttonClasses({ variant: "secondary" })}>
                Browse Publications
              </a>
              <Button variant="outline" onClick={openRequest}>
                Request a Book
              </Button>
            </div>
          </div>

          {featured && (
            <div className="w-56 shrink-0 rounded-xl bg-paper p-3.5 shadow-[0_20px_40px_rgba(31,42,68,0.2)] sm:w-64">
              <div className="relative aspect-[2/3] overflow-hidden rounded">
                <Image
                  src={featured.coverImage}
                  alt={`Cover of ${featured.title}`}
                  fill
                  priority
                  sizes="256px"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 text-xs font-bold uppercase tracking-widest text-saffron">
                Featured
              </div>
              <div className="font-display text-xl font-semibold">{featured.title}</div>
              <div className="text-sm text-muted">{featured.author}</div>
            </div>
          )}
        </div>
      </section>

      <section id="publications" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-1">
          <p className="font-bold text-saffron" lang="mr">
            आमची पुस्तके
          </p>
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="font-display text-3xl font-semibold sm:text-4xl">
              Our Publications
            </h2>
            <p className="text-muted">{publicationBooks.length} titles</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {publicationBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}

          <div className="flex flex-col gap-4 rounded-xl bg-ink p-7 text-paper sm:p-9 md:col-span-2 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
            <h3 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
              Looking for a book we don&apos;t list?
            </h3>
            <p className="leading-relaxed text-mist">
              Tell us the title and author. We&apos;ll reach you on WhatsApp
              when it&apos;s available.
            </p>
            </div>
            <Button onClick={openRequest} className="shrink-0 self-start md:self-center">
              Request a Book
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
