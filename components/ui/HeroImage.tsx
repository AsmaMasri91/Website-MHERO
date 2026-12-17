"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Full-width hero photo, shown whole and never cropped: the box takes the photo's own ratio.
 * On desktop, landscape photos (data-wide) carry the hero text over their lower edge;
 * square artwork keeps the text underneath so nothing in it gets covered.
 */
export default function HeroImage({ src, alt }: { src: string; alt: string }) {
  const [ratio, setRatio] = useState(16 / 9);
  const wide = ratio >= 1.5;

  return (
    <div data-wide={wide} style={{ aspectRatio: ratio }} className="peer relative mt-20 w-full">
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="object-contain"
        onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
      />
      {/* Fade into the dark background so the text stays readable */}
      {wide && (
        <div className="absolute inset-x-0 -bottom-px hidden h-3/4 bg-gradient-to-t from-mhero-black via-mhero-black/70 to-transparent lg:block" />
      )}
    </div>
  );
}
