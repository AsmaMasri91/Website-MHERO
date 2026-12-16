import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import modelsData from "@/data/models.json";
import { VehicleModel } from "@/lib/types";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Section from "@/components/ui/Section";
import ModelHero from "@/components/models/ModelHero";
import ModelSpecStrip from "@/components/models/ModelSpecStrip";
import HotspotFeature from "@/components/models/HotspotFeature";
import CabinTabs from "@/components/models/CabinTabs";
import UtilitySpecs from "@/components/models/UtilitySpecs";
import SpecsTable from "@/components/models/SpecsTable";
import ColourSwatches from "@/components/models/ColourSwatches";
import AccessoriesGrid from "@/components/models/AccessoriesGrid";
import NumberedSlider from "@/components/models/NumberedSlider";
import { getServerDictionary } from "@/lib/i18n/server";
import { getModels } from "@/lib/i18n/data";
import { getModelAccessories, accessoryHref } from "@/lib/accessories";
import { formatCurrency } from "@/lib/financeMath";
import { IMAGES } from "@/lib/images";

const modelsEn = modelsData as VehicleModel[];

const hotspotImages: Record<string, string> = {
  "mhero-1": IMAGES.models.mhero1BestOfBoth,
  "mhero-2": IMAGES.root.bestOfBothMhero2,
  "mhero-2-terrain": IMAGES.root.bestOfBothMhero2,
};

export function generateStaticParams() {
  return modelsEn.map((m) => ({ slug: m.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const model = modelsEn.find((m) => m.slug === params.slug);
  if (!model) return {};
  return {
    title: model.name,
    description: model.shortDescription,
  };
}

export default function ModelDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const { locale, dict } = getServerDictionary();
  const model = getModels(locale).find((m) => m.slug === params.slug);
  if (!model) notFound();

  const d = model.detailPage;
  const brochureHref = `/brochures/${model.slug}.pdf`;
  const accessoryItems = getModelAccessories(model.slug, d);
  const hasBrochure = fs.existsSync(path.join(process.cwd(), "public", "brochures", `${model.slug}.pdf`));

  return (
    <>
      {/* Hero */}
      <ModelHero model={model} dict={dict} />
      <ModelSpecStrip model={model} />

      {/* Colours */}
      <Section
        showEyebrow
        eyebrow={dict.models.customize}
        title={dict.models.availableColours}
        action={
          hasBrochure ? (
            <a href={brochureHref} download className="btn-primary">
              {dict.common.downloadBrochure}
            </a>
          ) : (
            <button
              type="button"
              disabled
              aria-disabled="true"
              title="Brochure coming soon"
              className="btn-primary cursor-default hover:scale-100"
            >
              {dict.common.downloadBrochure}
            </button>
          )
        }
      >
        <ColourSwatches
          exteriorColours={model.colours}
          interiorColours={model.interiorColours}
          modelName={model.name}
        />
      </Section>

      {/* Interactive exterior highlights */}
      <section data-tone="light" className="section-y bg-white">
        <div className="container-mhero">
          <h2 className="heading-2 mb-10">{d.highlightsTitle}</h2>
          <HotspotFeature
            image={hotspotImages[model.slug]}
            imageLabel={d.exteriorImageLabel}
            features={d.highlights}
          />
        </div>
      </section>

      {/* Exterior carousel (same structure on every model) */}
      {d.exteriorItems && d.exteriorItems.length > 0 && (
        <Section>
          <NumberedSlider eyebrow={d.exteriorEyebrow ?? ""} items={d.exteriorItems} />
        </Section>
      )}

      {/* Interior carousel (same structure on every model) */}
      {d.interiorItems && d.interiorItems.length > 0 && (
        <Section>
          <NumberedSlider eyebrow={d.interiorEyebrow ?? ""} items={d.interiorItems} />
        </Section>
      )}

      {/* Cabin */}
      <Section
        light={false}
        showEyebrow
        className="!bg-[#0c0c0d]"
        eyebrow={d.cabinEyebrow}
        title={d.cabinTitle}
        description={d.cabinIntro}
      >
        <CabinTabs tabs={d.cabinTabs} image={IMAGES.models.cabinPremium} />
      </Section>

      {/* Utility */}
      {(
        <Section light={false} eyebrow={dict.models.details} title={d.utilityTitle} description={d.utilityIntro} className="!bg-[#0c0c0d]">
          <UtilitySpecs specs={d.utilitySpecs} />
        </Section>
      )}

      {/* Full specifications (The Numbers) */}
      <Section id="specifications" eyebrow={dict.models.specifications} title={dict.models.theNumbers}>
        <SpecsTable groups={model.specs} />
      </Section>

      {/* Accessories */}
      <Section id="accessories" showEyebrow eyebrow={dict.models.details} title={d.accessoriesTitle}>
        <AccessoriesGrid
          accessories={accessoryItems.filter((a) => a.kind === "accessory").map((a) => ({ name: a.name, nameEn: a.nameEn, href: accessoryHref(model.slug, a.slug) }))}
          factoryOptionalEquipment={accessoryItems.filter((a) => a.kind === "factory").map((a) => ({ name: a.name, nameEn: a.nameEn, href: accessoryHref(model.slug, a.slug) }))}
          factoryOptionalEquipmentTabLabel={d.factoryOptionalEquipmentTitle}
        />
      </Section>

      {/* Final CTA */}
      <Section tone="tint" className="!bg-mhero-white text-center">
        <h2 className="heading-2 !text-center">
          {locale === "ar" ? `جاهز لتجربة ${model.name}؟` : `Ready to experience ${model.name}?`}
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/models/test-drive" className="btn-primary">
            {dict.common.bookTestDrive}
          </Link>
          <Link href="/models/compare" className="btn-outline">
            {dict.nav.compareModels}
          </Link>
        </div>
      </Section>
    </>
  );
}
