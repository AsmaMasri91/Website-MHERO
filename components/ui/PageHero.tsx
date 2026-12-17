"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import HeroImage from "@/components/ui/HeroImage";

export default function PageHero({
  title,
  description,
  imageLabel,
  image,
  aside,
  badge,
  actions,
  compact,
  tall,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  imageLabel: string;
  image?: string;
  aside?: ReactNode;
  /** Small status label above the title. */
  badge?: ReactNode;
  /** Buttons under the description. */
  actions?: ReactNode;
  /** Figma "Hero/Page" layout: larger white description. */
  compact?: boolean;
  /** Offers hero with the form aside: the photo sits above the title. */
  tall?: boolean;
}) {
  return (
    <section
      className={`relative flex flex-col overflow-clip bg-mhero-black ${
        tall ? "" : "lg:aspect-[12/5] lg:flex-row lg:items-end"
      }`}
    >
      {!tall &&
        (image ? (
          <HeroImage src={image} alt={imageLabel} />
        ) : (
          <div className="absolute inset-0">
            <PlaceholderImage label={imageLabel} aspect="aspect-auto" className="h-full w-full" />
          </div>
        ))}

      <div
        className={`container-mhero relative pb-12 text-white lg:pb-16 ${
          tall ? "pt-28" : "pt-6 lg:pt-32"
        } ${aside ? "grid items-end gap-10 lg:grid-cols-[1fr_440px] lg:gap-16" : ""}`}
      >
        <div>
        {tall && image && <HeroImage src={image} alt={imageLabel} inline />}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Breadcrumbs current={title} />
        </motion.div>
        {badge && <div className="mb-4">{badge}</div>}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="heading-1 max-w-3xl text-start"
        >
          {title}
        </motion.h1>
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
            className={`mt-4 ${compact || tall ? "max-w-[640px] text-lg text-white" : "max-w-xl text-white/70"}`}
          >
            {description}
          </motion.p>
        )}
        {actions && <div className="mt-8 flex flex-wrap gap-4">{actions}</div>}
        </div>
        {aside && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          >
            {aside}
          </motion.div>
        )}
      </div>
    </section>
  );
}
