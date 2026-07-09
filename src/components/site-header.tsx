"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "@/components/logo";
import { headerNavItems } from "@/lib/site-data";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header
      className={
        isHome
          ? "absolute inset-x-0 top-0 z-50 border-b border-white/10 bg-brand-blue/80 backdrop-blur-md"
          : "sticky top-0 z-50 border-b border-white/5 bg-brand-blue backdrop-blur"
      }
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-3 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:px-4">
        <Logo size="sm" />

        <nav className="hidden items-center gap-2 lg:flex">
          {headerNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition hover:bg-white/10 hover:text-white ${
                pathname === item.href
                  ? "bg-white/10 text-white"
                  : "text-slate-300"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/devis" className="btn-primary ml-3 whitespace-nowrap px-5 py-2 text-sm">
            Demander un devis
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white lg:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-brand-blue px-4 py-4 sm:px-6 lg:hidden">
          <nav className="flex flex-col gap-1">
            {headerNavItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-white/10 hover:text-white ${
                  pathname === item.href
                    ? "bg-white/10 text-white"
                    : "text-slate-300"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/devis"
              onClick={() => setOpen(false)}
              className="btn-primary mt-3 justify-center"
            >
              Demander un devis
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
