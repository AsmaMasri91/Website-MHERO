"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { getOffers } from "@/lib/i18n/data";

const SLIDE_DURATION = 6000;

export default function OffersSlider() {
  const { locale, dict } = useLocale();
  const offers = getOffers(locale);
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);

  const goTo = useCallback((next: number) => {
    setIndex(next);
    setCycle((c) => c + 1);
  }, []);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % offers.length);
    setCycle((c) => c + 1);
  }, [offers.length]);

  useEffect(() => {
    const timer = setInterval(next, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, [next, cycle]);

  const offer = offers[index];

  return (
    <section
      className="w-full overflow-hidden bg-mhero-black lg:flex lg:aspect-[12/5] lg:flex-col"
      aria-roledescription="carousel"
      aria-label="Current offers"
    >
      {/* The offer artwork carries its own text, so the copy never sits on top of it. */}
      <div className="lg:container-mhero lg:flex lg:flex-1 lg:items-stretch lg:justify-between lg:gap-12">
        <div className="relative mx-auto aspect-square w-full max-w-[480px] lg:order-2 lg:mx-0 lg:w-auto lg:max-w-[50%] lg:shrink-0 lg:self-stretch">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              {offer.image ? (
                <Image
                  src={offer.image}
                  alt={offer.imageLabel}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain"
                  priority
                />
              ) : (
                <PlaceholderImage
                  label={offer.imageLabel}
                  aspect="aspect-auto h-full"
                  className="h-full"
                  tone="accent"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="container-mhero py-12 lg:flex lg:flex-col lg:justify-center lg:!px-0 lg:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="max-w-xl"
            >
              <h2 className="heading-2 text-white">{offer.title}</h2>
              <p className="mt-6 text-base text-white/70 md:text-lg">{offer.shortDescription}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href={`/offers/${offer.slug}`} className="btn-outline-light">
                  {dict.common.viewOffer}
                </Link>
                <Link href="/models/test-drive" className="btn-primary">
                  {dict.common.bookTestDrive}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Circular loading indicators only — no arrows */}
          <div className="mt-8 flex items-center justify-start">
            <div className="flex items-center gap-4">
              {offers.map((o, i) => (
                <button
                  key={o.slug}
                  onClick={() => goTo(i)}
                  aria-label={`Go to offer ${i + 1}: ${o.title}`}
                  aria-current={i === index}
                  className="relative flex h-6 w-6 items-center justify-center"
                >
                  <span className="absolute h-2 w-2 rounded-full bg-white/30" />
                  {i === index && (
                    <svg viewBox="0 0 24 24" className="absolute h-6 w-6 -rotate-90">
                      <circle cx="12" cy="12" r="10" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
                      <circle
                        key={cycle}
                        cx="12"
                        cy="12"
                        r="10"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeDasharray={62.8}
                        strokeDashoffset={62.8}
                        className="animate-[hero-ring_var(--hero-duration)_linear_forwards]"
                        style={{ ["--hero-duration" as string]: `${SLIDE_DURATION}ms` }}
                      />
                    </svg>
                  )}
                  {i === index && <span className="absolute h-2 w-2 rounded-full bg-white" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
