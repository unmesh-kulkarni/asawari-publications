"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import classNames from "classnames";
import { Button } from "@/components/ui";
import { useModal } from "@/components/ModalProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact-us", label: "Contact Us" },
];

const Navbar = () => {
  const { openRequest } = useModal();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleRequest = () => {
    setIsOpen(false);
    openRequest();
  };

  return (
    <nav className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Asawari Prakashan home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo/logo.jpg"
            alt="Asawari Prakashan"
            className="h-12 w-auto mix-blend-multiply sm:h-14"
          />
        </Link>

        {/* Desktop menu */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className={classNames(
                "font-semibold transition-colors hover:text-saffron",
                pathname === link.href ? "text-saffron" : "text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button size="sm" onClick={handleRequest} className="px-5 py-3">
            Request a Book
          </Button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-sand md:hidden"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-line bg-paper px-4 pb-5 pt-2 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              aria-current={pathname === link.href ? "page" : undefined}
              className={classNames(
                "block border-b border-line py-3 font-semibold",
                pathname === link.href ? "text-saffron" : "text-ink"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button onClick={handleRequest} className="mt-4 w-full">
            Request a Book
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
