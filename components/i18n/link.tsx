"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { useI18n } from "./provider";
import { isLocale } from "@/lib/i18n/config";

function normalizeRoutePath(path: string): string {
  const clean = path.replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
}

function isHomeRoutePath(path: string): boolean {
  const normalized = normalizeRoutePath(path);
  if (normalized === "/") return true;
  const segments = normalized.split("/").filter(Boolean);
  return segments.length === 1 && isLocale(segments[0]);
}

export default function LocalizedLink({
  href,
  onClick,
  ...props
}: ComponentProps<typeof NextLink>) {
  const { href: localizedHref } = useI18n();
  const pathname = usePathname() || "/";
  const localized =
    typeof href === "string" && href.startsWith("/") && !href.startsWith("//")
      ? localizedHref(href)
      : href;

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);

    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      typeof localized !== "string"
    ) {
      return;
    }

    // Preserve explicit hash/query navigation (e.g., in-page #services button)
    if (localized.includes("#") || localized.includes("?")) {
      return;
    }

    // Clicking a clean home link while already on the home page scrolls back to top
    if (
      isHomeRoutePath(localized) &&
      normalizeRoutePath(pathname) === normalizeRoutePath(localized)
    ) {
      if (window.location.hash) {
        // Allow NextLink to clear the hash from URL history, then scroll to top
        requestAnimationFrame(() => {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        });
      } else {
        e.preventDefault();
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }
  };

  return <NextLink href={localized} onClick={handleClick} {...props} />;
}
