import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import offersData from "@/data/offers.json";
import { OFFER_LANDING as L } from "@/data/offerLanding";
import { Offer } from "@/lib/types";
import PageHero from "@/components/ui/PageHero";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Section from "@/components/ui/Section";
import StickyOfferBar from "@/components/offers/StickyOfferBar";
import NoOfferLive from "@/components/offers/NoOfferLive";
import OfferEligibility from "@/components/offers/OfferEligibility";
import OfferCalculator from "@/components/offers/OfferCalculator";
import OfferEnquiryForm from "@/components/offers/OfferEnquiryForm";
import { OfferQuoteProvider } from "@/components/offers/OfferQuote";
import { getServerDictionary } from "@/lib/i18n/server";
import { getOffers } from "@/lib/i18n/data";

const offersEn = offersData as Offer[];

export function generateStaticParams() {
  return offersEn.map((o) => ({ slug: o.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const offer = offersEn.find((o) => o.slug === params.slug);
  if (!offer) return {};
  return { title: offer.title, description: offer.shortDescription };
}

const eyebrow = "text-xs font-semibold uppercase leading-[1.4] tracking-[3px] text-[#174D56]";

function Head({ eyebrowText, title, lede, dark }: { eyebrowText: string; title: string; lede?: string; dark?: boolean }) {
  return (
    <div className="mb-10 max-w-3xl md:mb-14">
      <p className={`mb-3 ${dark ? "text-xs font-semibold uppercase tracking-[3px] text-[#bee1d6]" : eyebrow}`}>{eyebrowText}</p>
      <h2 className={`heading-2 ${dark ? "text-white" : "text-mhero-black"}`}>{title}</h2>
      {lede && <p className={`mt-4 text-base leading-relaxed md:text-lg ${dark ? "text-white/70" : "text-mhero-steel"}`}>{lede}</p>}
    </div>
  );
}

export default function OfferDetailPage({ params }: { params: { slug: string } }) {
  const { locale, dict } = getServerDictionary();
  const offer = getOffers(locale).find((o) => o.slug === params.slug);
  if (!offer) notFound();

  // Switched off in the data (live: false): show the "no offer live" page instead.
  if (offer.live === false) {
    return (
      <>
        <PageHero compact title={dict.offers.title} description={dict.offers.description} image={offer.image} imageLabel={offer.imageLabel} />
        <NoOfferLive
          title={dict.offers.noOfferTitle}
          body={dict.offers.noOfferBody}
          registerLabel={dict.offers.noOfferRegister}
          modelsLabel={dict.offers.noOfferModels}
          driveLabel={dict.offers.noOfferDrive}
        />
      </>
    );
  }

  return (
    <OfferQuoteProvider>
      <PageHero
        compact
        title={L.heroTitle}
        description={L.heroBody}
        image={offer.image}
        imageLabel={offer.imageLabel}
        badge={
          <span className="inline-flex items-center gap-2.5 border border-[#bee1d6]/50 bg-black/60 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-[#bee1d6] backdrop-blur">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#bee1d6]" />
            {L.flag}
          </span>
        }
        actions={
          <>
            <Link href="#enquire" className="btn-primary">
              {dict.offers.enquire}
            </Link>
            <Link href="/models/test-drive" className="btn-outline !border-white !text-white hover:!bg-white hover:!text-mhero-black">
              {dict.common.bookTestDrive}
            </Link>
          </>
        }
      />

      <StickyOfferBar title={L.sticky.title} meta={L.sticky.meta} ctaHref="#enquire" ctaLabel={dict.offers.enquire} />

      {/* Key numbers */}
      <section data-tone="light" className="section-y bg-white">
        <div className="container-mhero">
          <dl className="grid grid-cols-2 gap-y-10 md:grid-cols-4">
            {L.stats.map((s, i) => (
              <div key={s.label} className={`px-0 md:px-8 ${i > 0 ? "md:border-s md:border-mhero-fog" : "md:ps-0"} ${i % 2 === 1 ? "border-s border-mhero-fog ps-6 md:ps-8" : ""}`}>
                <dd className="text-4xl font-bold leading-none text-[#174D56] md:text-5xl">{s.value}</dd>
                <dt className="mt-3 text-sm leading-snug text-mhero-steel">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-xs text-mhero-steel">{L.updated}</p>
        </div>
      </section>

      {/* What the offer includes */}
      <section data-tone="tint" id="offer" className="section-y bg-mhero-fog/30">
        <div className="container-mhero grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20">
          <div>
            <Head eyebrowText={L.includes.eyebrow} title={L.includes.title} lede={L.includes.lede} />
            <dl className="mb-8 border-t border-mhero-fog">
              {L.includes.rows.map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-mhero-fog py-4 sm:grid-cols-[230px_1fr] sm:gap-6">
                  <dt className="text-sm text-mhero-steel">{k}</dt>
                  <dd className="text-base text-mhero-black">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-4">
              <Link href="#enquire" className="btn-primary">
                {dict.offers.enquire}
              </Link>
              <Link href="/models/test-drive" className="btn-outline">
                {dict.common.bookTestDrive}
              </Link>
            </div>
          </div>
          <div className="relative aspect-square w-full max-w-[520px] justify-self-end overflow-hidden border border-mhero-fog lg:w-full">
            {offer.image ? (
              <Image src={offer.image} alt={offer.imageLabel} fill sizes="520px" className="object-cover" />
            ) : (
              <PlaceholderImage label={offer.imageLabel} aspect="aspect-square" showLabel={false} />
            )}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" data-tone="dark" className="section-y bg-[#0c0c0d] text-white">
        <div className="container-mhero">
          <Head dark eyebrowText={L.how.eyebrow} title={L.how.title} lede={L.how.lede} />
          <div className="mx-auto max-w-4xl">
            <div className="flex h-2 overflow-hidden bg-white/10" role="img" aria-label={L.how.stops.map((s) => s.join(": ")).join(". ")}>
              <span className="w-[6.67%] shrink-0 bg-[repeating-linear-gradient(90deg,#8fb5a6_0_4px,transparent_4px_9px)]" />
              <span className="flex-1 bg-[#bee1d6]" />
            </div>
            <div className="mt-2.5 flex justify-between text-sm text-white/60">
              <span>{L.how.start}</span>
              <span>{L.how.end}</span>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-0">
              {L.how.stops.map(([k, v], i) => (
                <div key={k} className={`md:px-6 ${i > 0 ? "md:border-s md:border-white/10" : "md:ps-0"}`}>
                  <p className="mb-2 text-base font-bold uppercase text-[#bee1d6]">{k}</p>
                  <p className="text-sm leading-relaxed text-white/80">{v}</p>
                </div>
              ))}
            </div>
            <p className="mx-auto mt-10 max-w-2xl text-center text-base leading-relaxed text-white/80">{L.how.note}</p>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section id="eligibility" data-tone="light" className="section-y bg-white">
        <div className="container-mhero">
          <Head eyebrowText={L.eligibility.eyebrow} title={L.eligibility.title} lede={L.eligibility.lede} />
          <OfferEligibility />
        </div>
      </section>

      {/* Monthly cost */}
      <section id="calculator" data-tone="tint" className="section-y bg-mhero-fog/30">
        <div className="container-mhero">
          <Head eyebrowText={L.calculator.eyebrow} title={L.calculator.title} lede={L.calculator.lede} />
          <OfferCalculator />
        </div>
      </section>

      {/* Finance partners */}
      <section id="banks" data-tone="light" className="section-y bg-white">
        <div className="container-mhero">
          <Head eyebrowText={L.banks.eyebrow} title={L.banks.title} lede={L.banks.lede} />
          <div className="grid grid-cols-2 gap-y-10 lg:grid-cols-4">
            {L.banks.list.map((b, i) => (
              <div key={b.name} className={`px-0 lg:px-8 ${i > 0 ? "lg:border-s lg:border-mhero-fog" : "lg:ps-0"} ${i % 2 === 1 ? "border-s border-mhero-fog ps-6 lg:ps-8" : ""}`}>
                <p className={`heading-4 ${b.live ? "text-mhero-black" : "text-mhero-steel"}`}>{b.name}</p>
                <p className={`mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[1px] ${b.live ? "text-[#174D56]" : "text-mhero-steel"}`}>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
                  {b.status}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Questions */}
      <section id="faq" data-tone="dark" className="section-y bg-[#0c0c0d] text-white">
        <div className="container-mhero">
          <Head dark eyebrowText={L.faq.eyebrow} title={L.faq.title} />
          <div className="mx-auto max-w-4xl border-t border-white/20">
            {L.faq.items.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group border-b border-white/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  <h3 className="text-lg font-bold">{q}</h3>
                  <span aria-hidden="true" className="text-2xl text-[#bee1d6] group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden text-2xl text-[#bee1d6] group-open:inline">–</span>
                </summary>
                <p className="pb-6 pe-10 text-base leading-relaxed text-white/80">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" data-tone="light" className="section-y scroll-mt-32 bg-white">
        <div className="container-mhero">
          <Head eyebrowText={L.enquiry.eyebrow} title={L.enquiry.title} lede={L.enquiry.lede} />
          <dl className="grid gap-6 border-y border-mhero-fog py-7 text-center sm:grid-cols-3 sm:gap-0">
            {L.enquiry.trust.map(([k, v], i) => (
              <div key={k} className={`px-6 ${i > 0 ? "sm:border-s sm:border-mhero-fog" : ""}`}>
                <dt className="text-xl font-bold uppercase text-[#174D56]">{k}</dt>
                <dd className="mt-1.5 text-sm text-mhero-steel">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-center text-xs text-mhero-steel">{L.enquiry.trustNote}</p>
          <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-0">
            <div className="lg:pe-12">
              <OfferEnquiryForm />
            </div>
            <div className="lg:border-s lg:border-mhero-fog lg:ps-12">
              <h3 className="heading-3 text-mhero-black">{L.enquiry.nextTitle}</h3>
              <ul className="mb-9 mt-6 space-y-4 text-base leading-relaxed text-mhero-steel">
                {L.enquiry.next.map((n) => (
                  <li key={n} className="flex gap-3">
                    <span aria-hidden="true" className="mt-1 text-[#174D56]">—</span>
                    {n}
                  </li>
                ))}
              </ul>
              <h3 className="heading-4 mb-4 text-mhero-black">{L.enquiry.callTitle}</h3>
              <a href="tel:80064370" className="btn-primary">
                {dict.contact.phoneValue}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Terms, printed in full */}
      <section id="terms" data-tone="tint" className="section-y bg-mhero-fog/30">
        <div className="container-mhero">
          <Head eyebrowText={L.terms.eyebrow} title={L.terms.title} lede={L.terms.lede} />
          <ol className="max-w-5xl gap-x-14 md:columns-2">
            {L.terms.items.map((t, i) => (
              <li key={t} className="relative mb-4 break-inside-avoid ps-10 text-sm leading-relaxed text-mhero-steel md:text-base">
                <span className="absolute start-0 top-0.5 text-sm font-bold tabular-nums text-[#174D56]">{String(i + 1).padStart(2, "0")}</span>
                {t}
              </li>
            ))}
          </ol>
        </div>
      </section>
    </OfferQuoteProvider>
  );
}
