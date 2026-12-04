"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "@/components/i18n/link";
import { Menu, Search, X } from "lucide-react";
import { mainMenu, menuLabel } from "@/menu.config";
import { siteConfig } from "@/site.config";
import { isLocale } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

interface NavProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}

const navItems = Object.entries(mainMenu).map(([key, href]) => ({
  key,
  href,
  label: menuLabel(key),
}));

export function Nav({ className, children, id }: NavProps) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");

  const segments = pathname.split("/").filter(Boolean);
  const isHome =
    segments.length === 0 || (segments.length === 1 && isLocale(segments[0]));
  const isExperience = pathname.includes("/experience");
  const isGetService =
    pathname.includes("/get-service") || pathname.includes("/contact");
  const isTechnicalExchange = pathname.includes("/technical-exchange");
  const isEquipmentIndex =
    pathname === "/equipment" || /^\/[a-z]{2}\/equipment\/?$/.test(pathname);
  const isSeamlessBurgundyHeader =
    isExperience || isGetService || isEquipmentIndex || isTechnicalExchange;
  const isTransparentHeroHeader = isHome;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    setSearchOpen(false);
    setQuery("");
    router.push(`/equipment?q=${encodeURIComponent(q)}`);
  };

  return (
    <header
      id={id}
      className={cn(
        "z-50 w-full",
        isTransparentHeroHeader
          ? "absolute inset-x-0 top-0 bg-transparent"
          : isSeamlessBurgundyHeader
            ? "relative bg-[#6D1321]"
            : "relative bg-[#6D1321] border-b border-white/10",
        className
      )}
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 py-4 sm:px-8 lg:px-10 lg:py-5">
        {/* Horizontal SSS logo on crisp white badge */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center bg-white px-2.5 py-1 shadow-md transition hover:opacity-95"
          aria-label={siteConfig.site_name}
        >
          <Image
            src={siteConfig.brand.logoPath}
            alt="SSS Logo"
            width={120}
            height={52}
            priority
            className="h-8 w-auto object-contain sm:h-9 lg:h-10"
          />
        </Link>

        {children}

        {/* Desktop slim white navigation strip + red search control */}
        <div className="hidden items-stretch shadow-md md:flex">
          <nav
            aria-label="Primary navigation"
            className="flex items-center bg-white px-2 lg:px-3"
          >
            {navItems.map((item, idx) => {
              const isEquipmentRoute =
                pathname.includes("/equipment") || pathname.includes("/products");
              const isActive =
                (idx === 0 && isHome) ||
                (item.key === "equipment" && isEquipmentRoute) ||
                (item.key === "getService" && isGetService) ||
                (item.key !== "equipment" &&
                  item.key !== "getService" &&
                  item.href !== "/" &&
                  pathname.includes(item.href));
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-2.5 text-[13px] font-medium tracking-[0.01em] text-[#1d1d1d] transition hover:text-[#9c1624] lg:px-4",
                    isActive && "font-semibold text-[#BA0C2F]"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-1 left-3 right-3 h-[2px] bg-[#BA0C2F] lg:left-4 lg:right-4" />
                  )}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            aria-label="Search site"
            className="flex w-10 items-center justify-center bg-[#8e1522] text-white transition hover:bg-[#aa1928]"
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1.5 shadow-md md:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label="Search site"
            className="flex h-10 w-10 items-center justify-center bg-[#8e1522] text-white"
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen((prev) => !prev);
            }}
            aria-label="Toggle navigation menu"
            className="flex h-10 w-10 items-center justify-center bg-white text-[#1d1d1d]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-10">
          <form
            onSubmit={handleSearch}
            className="ml-auto flex max-w-md items-center bg-white shadow-xl ring-1 ring-black/10"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search SF6 services or equipment..."
              autoFocus
              className="w-full px-4 py-2.5 text-sm text-[#1d1d1d] outline-none placeholder:text-neutral-400"
            />
            <button
              type="submit"
              className="shrink-0 bg-[#8e1522] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#aa1928]"
            >
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="mx-4 bg-white shadow-xl ring-1 ring-black/10 sm:mx-8 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-neutral-100">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-5 py-3.5 text-sm font-medium text-[#1d1d1d] hover:bg-neutral-50 hover:text-[#9c1624]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
