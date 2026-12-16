"use client";

import Image from "next/image";
import Link from "next/link";
import { formatCurrency } from "@/lib/financeMath";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Section from "@/components/ui/Section";
import { useLocale } from "@/components/i18n/LocaleProvider";
import ComingSoonCard from "@/components/models/ComingSoonCard";
import { COMING_SOON_MODELS } from "@/lib/comingSoon";
import { getModels } from "@/lib/i18n/data";

export default function ModelsSection() {
  const { locale, dict } = useLocale();
  const allModels = getModels(locale);
  const models = allModels.filter((m) => m.slug === "mhero-1" || m.slug === "mhero-2");

  return (
    <Section
      light={false}
      eyebrow={dict.home.rangeEyebrow}
      title={dict.home.rangeTitle}
      description={dict.home.rangeDescription}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {models.map((model) => (
          <div
            key={model.slug}
            className="group relative block aspect-square overflow-hidden border border-white/10"
          >
            {model.heroImage ? (
              <Image
                src={model.heroImage}
                alt={model.heroImageLabel}
                fill
                className="scale-110 object-cover transition-transform duration-700 ease-premium group-hover:scale-[1.18]"
              />
            ) : (
              <PlaceholderImage
                label={model.heroImageLabel}
                aspect="aspect-square"
                className="transition-transform duration-700 ease-premium group-hover:scale-105"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <h3 className="heading-3 text-white">
                {model.slug === "mhero-2" ? "MHERO II" : model.name}
              </h3>
              <p className="mt-1 text-sm text-white/70">{model.tagline}</p>
              <p className="mt-2 text-sm text-white/70">
                {dict.common.startingFrom}{" "}
                <span className="font-semibold text-white">
                  {formatCurrency(model.startingPrice, model.currency)}
                </span>
              </p>
              {/* MHERO II comes in two versions: pick one on hover or focus (always shown on touch screens). */}
              {model.slug === "mhero-2" && (
                <div className="relative z-20 flex max-h-0 gap-2 overflow-hidden opacity-0 transition-all duration-300 group-focus-within:mt-4 group-focus-within:max-h-16 group-focus-within:opacity-100 group-hover:mt-4 group-hover:max-h-16 group-hover:opacity-100 [@media(hover:none)]:mt-4 [@media(hover:none)]:max-h-16 [@media(hover:none)]:opacity-100">
                  {[
                    { slug: "mhero-2", label: locale === "ar" ? "برايم" : "Prime" },
                    { slug: "mhero-2-terrain", label: locale === "ar" ? "تيرين" : "Terrain" },
                  ].map((v) => (
                    <Link
                      key={v.slug}
                      href={`/models/${v.slug}`}
                      className="flex-1 border border-white/40 bg-black/50 px-2 py-2 text-center text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-mhero-black"
                    >
                      {v.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {/* Whole card links to the model; sits under the version buttons. */}
            <Link href={`/models/${model.slug}`} aria-label={model.slug === "mhero-2" ? "MHERO II" : model.name} className="absolute inset-0 z-10" />
          </div>
        ))}
        {COMING_SOON_MODELS.map((m) => (
          <ComingSoonCard key={m.slug} model={m} label={dict.models.comingSoon} />
        ))}
      </div>
    </Section>
  );
}
