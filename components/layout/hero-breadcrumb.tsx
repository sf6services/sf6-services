import Link from "@/components/i18n/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

export interface HeroBreadcrumbItem {
  label: string;
  href?: string;
}

interface HeroBreadcrumbProps {
  items: readonly HeroBreadcrumbItem[];
  className?: string;
}

/**
 * Unified Hero breadcrumb built on the shared Breadcrumb primitives and LocalizedLink.
 * - Uses semantic <nav aria-label="Breadcrumb"><ol>...</ol></nav>
 * - Sized at 13px / 20px in the site body font with 20px spacing above the Hero H1
 * - Light muted link text, dimmed "/" separator, and pure white current page label on burgundy Hero backgrounds
 */
export function HeroBreadcrumb({ items, className }: HeroBreadcrumbProps) {
  if (items.length === 0) return null;

  return (
    <Breadcrumb
      aria-label="Breadcrumb"
      className={cn("mb-[20px] block space-x-0", className)}
    >
      <BreadcrumbList className="flex flex-wrap items-center gap-x-[8px] gap-y-[4px] space-x-0 text-[13px] font-normal leading-[20px]">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <BreadcrumbItem key={`${item.label}-${idx}`} className="gap-[8px]">
              {idx > 0 && (
                <span
                  role="presentation"
                  aria-hidden="true"
                  className="select-none text-[#F3DADC]/55"
                >
                  /
                </span>
              )}
              {isLast || !item.href ? (
                <span aria-current="page" className="text-white">
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-[#F3DADC] transition hover:text-white hover:underline"
                >
                  {item.label}
                </Link>
              )}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
