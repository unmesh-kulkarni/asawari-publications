import Image from "next/image";
import { whatsappLink } from "@/lib/contact";

export function BookCard({ book }) {
  const enquiry = whatsappLink(
    `Hello, I would like to buy "${book.title}" by ${book.author}. Is it available?`
  );

  return (
    <article className="flex h-full gap-5 rounded-xl bg-white p-4 shadow-[0_2px_0_var(--color-line)] transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(31,42,68,0.12)] sm:p-5">
      <div className="relative aspect-[2/3] w-28 shrink-0 overflow-hidden rounded sm:w-36">
        <Image
          src={book.coverImage || "/placeholder.svg"}
          alt={`Cover of ${book.title}`}
          fill
          sizes="(min-width: 640px) 144px, 112px"
          className="object-cover"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <h3 className="font-display text-xl font-semibold leading-snug sm:text-[1.4rem]">
          {book.title}
        </h3>
        <p className="text-sm text-muted">by {book.author}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
          <span className="text-xl font-bold text-saffron">₹{book.price}</span>
          <a
            href={enquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-sm font-semibold text-saffron hover:text-ink"
          >
            Enquire on WhatsApp →
          </a>
        </div>
      </div>
    </article>
  );
}
