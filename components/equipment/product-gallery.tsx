"use client";

import { useState } from "react";
import Image from "next/image";
import type { EquipmentImage } from "@/lib/equipment-products";

interface ProductGalleryProps {
  images: EquipmentImage[];
  model: string;
}

export function ProductGallery({ images, model }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = images[selectedIndex] ?? images[0];

  if (!current) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Main white image container: 384px height, 1px border, 12px radius, 24px padding */}
      <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-[12px] border border-[#E4E2E3] bg-white p-6 sm:h-[384px]">
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority
          sizes="(min-width: 1024px) 600px, 100vw"
          className="object-contain p-6"
        />
      </div>

      {/* 4-column thumbnail grid (only rendered when there are multiple distinct views) */}
      {images.length > 1 && (
        <div
          className="grid grid-cols-4 gap-2"
          role="group"
          aria-label={`${model} product gallery views`}
        >
          {images.map((img, idx) => {
            const isSelected = idx === selectedIndex;
            return (
              <button
                key={img.src}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={isSelected}
                aria-label={`View ${idx + 1} of ${model}`}
                className={`relative h-[80px] w-full overflow-hidden rounded-[8px] bg-white p-1 transition sm:h-[96px] ${
                  isSelected
                    ? "border-2 border-[#BA0C2F]"
                    : "border border-[#E4E2E3] hover:border-[#BA0C2F]"
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="150px"
                  className="object-contain p-1.5"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
