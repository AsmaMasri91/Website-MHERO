import Link from "next/link";

/** Shown on /offers (and on an offer's own URL) when no offer is currently live. */
export default function NoOfferLive({
  title,
  body,
  registerLabel,
  modelsLabel,
  driveLabel,
}: {
  title: string;
  body: string;
  registerLabel: string;
  modelsLabel: string;
  driveLabel: string;
}) {
  return (
    <section data-tone="light" className="section-y bg-white">
      <div className="container-mhero">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 border border-mhero-fog bg-white px-6 py-16 text-center sm:px-12">
          <span aria-hidden="true" className="flex h-14 w-14 items-center justify-center rounded-full bg-mhero-fog/60 text-2xl">
            %
          </span>
          <h2 className="heading-2 text-mhero-black">{title}</h2>
          <p className="text-base leading-relaxed text-mhero-steel md:text-lg">{body}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <Link href="/contact#contact-form" className="btn-primary">
              {registerLabel}
            </Link>
            <Link href="/models" className="btn-outline">
              {modelsLabel}
            </Link>
            <Link href="/models/test-drive" className="btn-outline">
              {driveLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
