import Link from "next/link";

/**
 * Bar that stays under the site header while the offer page scrolls.
 * Keeps the offer name, its conditions and the main action in reach.
 */
export default function StickyOfferBar({
  title,
  meta,
  ctaHref,
  ctaLabel,
}: {
  title: string;
  meta: string;
  ctaHref: string;
  ctaLabel: string;
}) {
  return (
    <div className="sticky top-20 z-30 hidden border-b border-mhero-fog bg-white md:block">
      <div className="container-mhero flex items-center gap-6 py-4">
        <p className="text-sm font-bold uppercase tracking-[1px] text-mhero-black">{title}</p>
        <p className="text-sm text-mhero-steel">{meta}</p>
        <Link href={ctaHref} className="btn-primary ms-auto shrink-0 whitespace-nowrap !px-6 !py-3 text-sm">
          {ctaLabel}
        </Link>
      </div>
    </div>
  );
}
