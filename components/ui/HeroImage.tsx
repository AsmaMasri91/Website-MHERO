"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Short hero banner. Landscape photos fill the width (trimmed top and bottom as needed). Square
 * artwork carries its own lettering, so it is shown whole: centred, or at the end side on desktop.
 * From tablet up the hero text overlaps the banner (overlay={false} keeps it underneath).
 */
export default function HeroImage({
  src,
  alt,
  overlay = true,
  large = false,
}: {
  src: string;
  alt: string;
  overlay?: boolean;
  /** Taller banner with a darkened text side, for heroes with a lot of copy */
  large?: boolean;
}) {
  const [ratio, setRatio] = useState(16 / 9);
  const wide = ratio >= 1.5;

  const image = (
    <Image
      src={src}
      alt={alt}
      fill
      priority
      sizes="100vw"
      className={wide ? "object-cover object-[center_35%]" : "object-contain"}
      onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
    />
  );

  return (
    <div
      style={{ aspectRatio: ratio }}
      className={`relative mt-20 max-h-[320px] w-full overflow-hidden md:!aspect-auto md:max-h-none ${
        large ? "md:h-[520px] lg:h-[560px]" : "md:h-[400px] lg:h-[440px]"
      }`}
    >
      {wide ? (
        image
      ) : (
        <div
          style={{ aspectRatio: ratio }}
          className="absolute inset-y-0 start-1/2 h-full -translate-x-1/2 rtl:translate-x-1/2 lg:end-14 lg:start-auto lg:translate-x-0 lg:rtl:translate-x-0"
        >
          {image}
          <div className="absolute inset-y-0 -left-px w-1/5 bg-gradient-to-r from-mhero-black to-transparent" />
          <div className="absolute inset-y-0 -right-px w-1/5 bg-gradient-to-l from-mhero-black to-transparent" />
        </div>
      )}
      {large && (
        <div className="absolute inset-y-0 start-0 hidden w-3/5 bg-gradient-to-r from-mhero-black/90 to-transparent rtl:bg-gradient-to-l md:block" />
      )}
      {/* Fade into the dark background so the overlapping text stays readable */}
      {overlay && (
        <div className="absolute inset-x-0 -bottom-px hidden h-3/4 bg-gradient-to-t from-mhero-black via-mhero-black/70 to-transparent md:block" />
      )}
    </div>
  );
}
