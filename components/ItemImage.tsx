"use client";

import { useState } from "react";
import Image from "next/image";
import type { MenuItem } from "@/lib/data/menu";
import { canonicalSlug } from "@/lib/data/menu";
import { itemImageAlt } from "@/lib/seo";
import imageManifest from "@/lib/data/image-manifest.json";

/**
 * Item photo: an original AI-generated illustration of the dish, stored at
 * /public/images/items/<canonical-slug>.jpg. These are NOT official Taco
 * Bell photos — no copyrighted or official images, no hotlinked photos, no
 * logos. The caption beside the hero states this on every item page. If
 * the image file is missing or fails to load, the styled CSS placeholder
 * (the item's initial) is shown instead.
 *
 * WebP + responsive delivery (2026-12-27, Usman approved): rendered via
 * next/image, so the platform image optimizer serves WebP (configured in
 * next.config.ts `images.formats`) at the exact width each screen needs,
 * with the JPEG original as the source/fallback for browsers without
 * WebP support. Measured on the 152 illustrations: a 640w JPEG averages
 * 33 KB vs 20 KB WebP (-40%), 960w 64 KB vs 36 KB (-44%), 1280w 102 KB
 * vs 54 KB (-47%). No binary WebP files are committed — conversion
 * happens at serve time, so the repo keeps one JPEG source per dish.
 *
 * Consistent ratios: every card, tile and hero uses the same 4:3 frame
 * with object-cover, so mixed original dimensions (1920x1280, 1600x1600)
 * never change card heights. `large` is the item-page hero; `eager`
 * loads it immediately (Largest Contentful Paint element). Cards stay
 * lazy: they sit below the fold.
 */
export default function ItemImage({
  item,
  large = false,
  eager = false,
}: {
  item: MenuItem;
  large?: boolean;
  eager?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const initial = item.name.trim().charAt(0).toUpperCase() || "T";
  const slug = canonicalSlug(item);
  const src = `/images/items/${slug}.jpg`;
  const dims = (imageManifest as Record<string, { width: number; height: number }>)[slug];
  const originalWidth = dims?.width ?? 1920;
  const originalHeight = dims?.height ?? 1280;
  const sizes = large
    ? "(max-width: 768px) 92vw, 320px"
    : "(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 300px";
  const sizeClass = large
    ? "aspect-[4/3] w-full rounded-md text-7xl font-extrabold"
    : "aspect-[4/3] w-full text-4xl font-extrabold";

  if (failed) {
    return (
      <div
        role="img"
        aria-label={`Illustrated placeholder for ${item.name} — no official photo used`}
        className={`flex items-center justify-center bg-[#F3EEFB] text-[#5E2B97] ${sizeClass}`}
      >
        <span aria-hidden="true">{initial}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      sizes={sizes}
      alt={itemImageAlt(item)}
      width={originalWidth}
      height={originalHeight}
      quality={75}
      loading={eager ? "eager" : "lazy"}
      priority={eager}
      onError={() => setFailed(true)}
      className="aspect-[4/3] w-full rounded-md object-cover"
    />
  );
}
