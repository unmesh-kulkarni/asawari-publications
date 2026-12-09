import Link from "next/link";
import { ADDRESS_LINES, EMAIL, PHONE_DISPLAY, emailRequestLink } from "@/lib/contact";

export default function Footer() {
  return (
    <footer className="bg-ink text-mist">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="flex flex-col gap-2">
          <div className="font-display text-2xl font-semibold text-paper">
            Asawari Prakashan
          </div>
          <div className="text-lg" lang="mr">
            <span className="text-[#e8a07c]">आसावरी प्रकाशन</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed">
            Publishing quality Marathi literature, books and educational
            content from Beed.
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm leading-relaxed">
          <div className="font-bold text-paper">Visit</div>
          {ADDRESS_LINES.map((line) => (
            <div key={line}>{line}</div>
          ))}
          <div className="mt-3 font-bold text-paper">Contact</div>
          <div>{PHONE_DISPLAY}</div>
          <a href={emailRequestLink} className="break-all hover:text-paper hover:underline">
            {EMAIL}
          </a>
        </div>

        <div className="flex flex-col gap-2 text-sm">
          <div className="font-bold text-paper">Explore</div>
          <Link href="/" className="hover:text-paper hover:underline">Our Publications</Link>
          <Link href="/gallery" className="hover:text-paper hover:underline">Gallery</Link>
          <Link href="/contact-us" className="hover:text-paper hover:underline">Contact Us</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 text-sm sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} Asawari Prakashan. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
