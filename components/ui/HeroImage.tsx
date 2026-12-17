"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Hero photo shown whole, never cropped. The box takes the photo's own ratio:
 * full width above the text on small screens, full height at the end side on desktop.
 * `inline` keeps it in the text column instead (hero with a form beside it).
 */
export default function HeroImage({ src, alt, inline = false }: { src: string; alt: string; inline?: boolean }) {
  const [ratio, setRatio] = useState(16 / 9);

  return (
    <div
      style={{ aspectRatio: ratio }}
      className={
        inline
          ? "relative mb-8 w-full"
          : "relative mt-20 w-full lg:absolute lg:bottom-0 lg:end-0 lg:top-20 lg:mt-0 lg:w-auto lg:max-w-full"
      }
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority
        sizes="(min-width: 1024px) 70vw, 100vw"
        className="object-contain"
        onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
      />
      {/* Fade into the dark background so the text stays readable */}
      {!inline && (
        <div className="absolute inset-y-0 -start-px hidden w-1/2 bg-gradient-to-r from-mhero-black via-mhero-black/70 to-transparent rtl:bg-gradient-to-l lg:block" />
      )}
    </div>
  );
}
