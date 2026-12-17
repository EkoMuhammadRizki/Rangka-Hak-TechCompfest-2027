"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { RangkaHakLogo } from "@/components/RangkaHakLogo";
import { EmergencyButton } from "@/components/EmergencyButton";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", base: "/", label: "Beranda" },
  { href: "/mulai", base: "/mulai", label: "Ceritakan masalah" },
  { href: "/kasus/kos-gusur", base: "/kasus", label: "Peta hak" },
  { href: "/surat/kos-gusur/somasi", base: "/surat", label: "Buat surat" },
  { href: "/panduan", base: "/panduan", label: "Panduan & Tour" },
  { href: "/tentang", base: "/tentang", label: "Tentang" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-line-subtle bg-canvas-base">
      <div className="mx-auto flex h-16 max-w-stage items-center gap-8 px-4 sm:px-6">
        <Link
          href="/"
          aria-label="Rangka Hak, ke beranda"
          className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <RangkaHakLogo />
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="ml-auto hidden h-full items-center gap-4 lg:flex xl:gap-6"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.base === "/"
                ? pathname === "/"
                : pathname.startsWith(item.base);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-full items-center whitespace-nowrap font-sans text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent",
                  active
                    ? "font-medium text-ink-primary"
                    : "text-ink-secondary hover:text-ink-primary"
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-garis"
                    transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-accent"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <div data-tour="nav-darurat">
            <EmergencyButton variant="navbar" />
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-16 border-b border-line-subtle bg-canvas-base px-4 pb-6 pt-2 lg:hidden"
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.base === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.base);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block border-b border-line-subtle py-4 font-serif text-2xl font-medium last:border-b-0",
                    active ? "text-accent" : "text-ink-primary"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
