"use client";

import Image from "next/image";
import Link from "next/link";
import { useLocale } from "@/components/i18n/LocaleProvider";
import ComingSoonCard from "@/components/models/ComingSoonCard";
import { COMING_SOON_MODELS } from "@/lib/comingSoon";
import { getModels } from "@/lib/i18n/data";
import { IMAGES } from "@/lib/images";

const modelImages: Record<string, string> = {
  "mhero-1": IMAGES.models.mhero1Campaign,
  "mhero-2": IMAGES.models.mhero2Campaign,
  "mhero-2-terrain": IMAGES.models.mhero2Campaign,
};

export default function ModelsMegaMenu({
  open,
  onNavigate,
  onMouseEnter,
  onMouseLeave,
}: {
  open: boolean;
  onNavigate: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  const { locale, dict } = useLocale();
  const models = getModels(locale);
  const mhero1 = models.find((m) => m.slug === "mhero-1");
  const mhero2Prime = models.find((m) => m.slug === "mhero-2");
  const mhero2Terrain = models.find((m) => m.slug === "mhero-2-terrain");

  const ctas = [
    { label: dict.nav.compareModels, href: "/models/compare", primary: false },
    { label: dict.nav.financeCalculator, href: "/models/finance-calculator", primary: false },
    { label: dict.nav.bookTestDrive, href: "/models/test-drive", primary: true },
  ];

  if (!open) return null;

  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="fixed inset-0 top-20 z-40"
    >
      {/* Scrim separating the menu from page content behind it */}
      <div className="absolute inset-0 bg-black/70" onClick={onMouseLeave} />

      <div className="relative border-t border-white/10 bg-mhero-charcoal text-white shadow-2xl">
        <div className="container-mhero grid grid-cols-12 gap-8 py-8">
          {/* Left rail */}
          <div className="col-span-3 flex flex-col border-e border-white/10 pe-8">
            <p className="eyebrow mb-3">{dict.nav.modelsRange}</p>
            <h3 className="heading-3 text-white">
              {dict.nav.exploreEveryModel}
            </h3>
            <p className="mt-3 text-sm text-white/50">
              {dict.nav.exploreEveryModelDesc}
            </p>

            <div className="mt-8 flex flex-col gap-3">
              {ctas.map((cta) => (
                <Link
                  key={cta.href}
                  href={cta.href}
                  onClick={onNavigate}
                  className={
                    cta.primary
                      ? "btn-primary w-full justify-between"
                      : "flex w-full items-center justify-between rounded-none border border-white/15 px-6 py-3.5 text-sm font-semibold text-white/90 transition-colors hover:border-white hover:text-white"
                  }
                >
                  {cta.label}
                  <ArrowRight />
                </Link>
              ))}
            </div>
          </div>

          {/* Model cards: one card per model, plus announced models */}
          <div className="col-span-9 grid grid-cols-4 gap-4">
            {[mhero1, mhero2Prime, mhero2Terrain].filter(Boolean).map((model) => (
              <Link
                key={model!.slug}
                href={`/models/${model!.slug}`}
                onClick={onNavigate}
                className="group/card flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-mhero-black transition-colors hover:border-white/30"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={modelImages[model!.slug]}
                    alt={model!.name}
                    fill
                    sizes="20vw"
                    className="scale-110 object-cover transition-transform duration-700 ease-premium group-hover/card:scale-[1.18]"
                  />
                </div>
                <div className="p-4">
                  <h4 className="heading-4">{model!.name}</h4>
                  {model!.powertrain && (
                    <div className="mt-2">
                      <PowertrainTag value={model!.powertrain} />
                    </div>
                  )}
                  <p className="mt-2 text-xs text-white/50">{model!.tagline}</p>
                </div>
              </Link>
            ))}
            {COMING_SOON_MODELS.map((m) => (
              <ComingSoonCard key={m.slug} model={m} label={dict.models.comingSoon} variant="menu" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PowertrainTag({ value }: { value: string }) {
  return (
    <span className="bg-[#8fb5a6] px-2 py-0.5 text-[10px] font-bold tracking-widest2 text-mhero-black">
      {value}
    </span>
  );
}

function ArrowRight() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="none" aria-hidden="true" className="rtl:rotate-180">
      <path
        d="M9.5 1L15 6M15 6L9.5 11M15 6H1"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
