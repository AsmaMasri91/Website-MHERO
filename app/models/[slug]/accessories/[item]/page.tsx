import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import modelsData from "@/data/models.json";
import { VehicleModel } from "@/lib/types";
import Section from "@/components/ui/Section";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import { getServerDictionary } from "@/lib/i18n/server";
import { getModels } from "@/lib/i18n/data";
import { ACCESSORY_IMAGES, accessoryHref, getModelAccessories, modelsOffering } from "@/lib/accessories";

const modelsEn = modelsData as VehicleModel[];

export function generateStaticParams() {
  return modelsEn.flatMap((m) => getModelAccessories(m.slug).map((a) => ({ slug: m.slug, item: a.slug })));
}

export function generateMetadata({ params }: { params: { slug: string; item: string } }): Metadata {
  const model = modelsEn.find((m) => m.slug === params.slug);
  const item = getModelAccessories(params.slug).find((a) => a.slug === params.item);
  if (!model || !item) return {};
  return {
    title: `${item.nameEn} | ${model.name}`,
    description: `${item.nameEn} for the ${model.name}. Genuine MHERO accessory.`,
  };
}

export default function AccessoryPage({ params }: { params: { slug: string; item: string } }) {
  const { locale, dict } = getServerDictionary();
  const ar = locale === "ar";
  const model = getModels(locale).find((m) => m.slug === params.slug);
  if (!model) notFound();
  const all = getModelAccessories(model.slug, model.detailPage);
  const item = all.find((a) => a.slug === params.item);
  if (!item) notFound();

  const image = ACCESSORY_IMAGES[item.nameEn];
  const heroImage = model.heroImage ?? "";
  const others = all.filter((a) => a.slug !== item.slug);
  const fits = modelsOffering(item.slug);
  const kindLabel =
    item.kind === "factory"
      ? model.detailPage.factoryOptionalEquipmentTitle ?? (ar ? "تجهيزات اختيارية من المصنع" : "Factory Optional Equipment")
      : ar
      ? "إكسسوار"
      : "Accessory";

  const facts: [string, string][] = [
    [ar ? "الفئة" : "Type", kindLabel],
    [ar ? "الطراز" : "Model", model.name],
    [ar ? "متوفر لـ" : "Available for", fits.map((m) => m.name).join(" · ")],
    [ar ? "التوفر والأسعار" : "Availability & pricing", ar ? "تواصل مع أقرب صالة عرض" : "Contact your nearest showroom"],
  ];

  return (
    <>
      <section className="relative flex min-h-[520px] items-end overflow-hidden bg-mhero-black">
        {(image || heroImage) && (
          <Image src={image || heroImage} alt={item.name} fill priority className="object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/20" />
        <div className="container-mhero relative pb-16 pt-32 text-white">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/70">
              <li><Link href="/" className="hover:text-white">MHERO UAE</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href="/models" className="hover:text-white">{dict.nav.models}</Link></li>
              <li aria-hidden="true">›</li>
              <li><Link href={`/models/${model.slug}#accessories`} className="hover:text-white">{model.name}</Link></li>
              <li aria-hidden="true">›</li>
              <li aria-current="page" className="font-medium text-white">{item.name}</li>
            </ol>
          </nav>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[3px] text-[#8fb5a6]">
            {model.name} · {kindLabel}
          </p>
          <h1 className="heading-1 max-w-3xl">{item.name}</h1>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-mhero-fog">
            {image ? (
              <Image src={image} alt={item.name} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            ) : (
              <PlaceholderImage label={item.name} aspect="aspect-auto h-full" className="h-full w-full" tone="light" />
            )}
          </div>
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="heading-2 text-mhero-black">
                {ar ? `${item.name} لسيارة ${model.name}` : `${item.name} for the ${model.name}`}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-mhero-steel">
                {ar
                  ? `${item.name} من إكسسوارات MHERO الأصلية المصممة خصيصًا لسيارة ${model.name}. تواصل مع فريقنا لمعرفة التوفر والتركيب والأسعار.`
                  : `${item.name} is a genuine MHERO option designed specifically for the ${model.name}. Speak to our team about availability, fitment and pricing.`}
              </p>
            </div>
            <dl className="flex flex-col">
              {facts.map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 border-b border-mhero-fog py-4 sm:flex-row sm:gap-8">
                  <dt className="text-xs font-semibold uppercase tracking-[3px] text-mhero-steel sm:w-48 sm:shrink-0">{k}</dt>
                  <dd className="text-sm text-mhero-black">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact#contact-form" className="btn-primary">
                {ar ? "استفسر عن هذا الإكسسوار" : "Enquire about this accessory"}
              </Link>
              <Link href={`/models/test-drive?model=${model.slug}`} className="btn-outline">
                {dict.common.bookTestDrive}
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {others.length > 0 && (
        <Section tone="tint" title={ar ? `المزيد لسيارة ${model.name}` : `More for the ${model.name}`}>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={accessoryHref(model.slug, o.slug)}
                className="group border border-mhero-fog bg-white p-6 transition-all duration-500 ease-premium hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-base font-bold leading-[1.35] text-mhero-black">{o.name}</p>
                <span aria-hidden="true" className="mt-3 inline-block text-mhero-steel transition-transform group-hover:translate-x-1 rtl:rotate-180">→</span>
              </Link>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
