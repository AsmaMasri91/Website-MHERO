"use client";

import Image from "next/image";
import { IMAGES } from "@/lib/images";

const CARDS = [
  { src: IMAGES.heroes.heroesH1, alt: "High-Tech — pioneering cutting-edge innovation" },
  { src: IMAGES.heroes.heroesH2, alt: "Electric — state-of-the-art performance" },
  { src: IMAGES.heroes.heroesH3, alt: "Revolution — setting new standards" },
  { src: IMAGES.heroes.heroesH4, alt: "Off-Road — redefining adventure" },
];

export default function StackingHeroCards() {
  return (
    <section className="relative bg-mhero-black">
      {CARDS.map((card, i) => (
        <div
          key={card.src}
          className="sticky top-0 flex h-screen items-center justify-center overflow-hidden"
          style={{ zIndex: i + 1 }}
        >
          <div className="relative aspect-video w-full">
            <Image
              src={card.src}
              alt={card.alt}
              fill
              className="object-cover"
              priority={i === 0}
            />
          </div>
        </div>
      ))}
    </section>
  );
}
