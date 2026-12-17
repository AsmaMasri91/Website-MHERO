"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Hero photo, shown whole and never cropped. From tablet up the hero text overlaps its lower edge
 * (pass overlay={false} to keep the text underneath). Landscape photos run the full width; square
 * artwork is held to one screen height, centred on the dark background with softened sides.
 */
export default function HeroImage({ src, alt, overlay = true }: { src: string; alt: string; overlay?: boolean }) {
  const [ratio, setRatio] = useState(16 / 9);
  const wide = ratio >= 1.5;

  return (
    <div
      style={{ aspectRatio: ratio, maxWidth: wide ? undefined : `calc((100svh - 5rem) * ${ratio})` }}
      className="relative mx-auto mt-20 w-full"
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className="object-contain"
        onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
      />
      {!wide && (
        <>
          <div className="absolute inset-y-0 -left-px hidden w-1/5 bg-gradient-to-r from-mhero-black to-transparent lg:block" />
          <div className="absolute inset-y-0 -right-px hidden w-1/5 bg-gradient-to-l from-mhero-black to-transparent lg:block" />
        </>
      )}
      {/* Fade into the dark background so the overlapping text stays readable */}
      {overlay && (
        <div className="absolute inset-x-0 -bottom-px hidden h-3/4 bg-gradient-to-t from-mhero-black via-mhero-black/70 to-transparent md:block" />
      )}
    </div>
  );
}
