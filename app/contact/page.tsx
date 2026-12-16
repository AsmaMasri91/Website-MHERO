import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import ShowroomsSection from "@/components/contact/ShowroomsSection";
import { getServerDictionary } from "@/lib/i18n/server";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the MHERO team.",
};

export default function ContactPage() {
  const { dict } = getServerDictionary();
  const rows = [
    [dict.contact.phone, dict.contact.phoneValue],
    [dict.contact.whatsapp, dict.contact.whatsappMessage],
    [dict.contact.warranty, dict.contact.warrantyValue],
    [dict.contact.emailLabel, dict.contact.emailValue],
  ];

  return (
    <>
      <PageHero
        compact
        title={dict.contact.heroTitle}
        description={dict.contact.intro}
        image={IMAGES.heroes.contactHero}
        imageLabel="MHERO off-road"
      />
      <section data-tone="light" className="section-y bg-white">
        <div className="container-mhero flex flex-col gap-16 lg:flex-row">
          <div className="flex w-full flex-col gap-6 lg:w-[420px] lg:shrink-0">
            <h2 className="heading-2 text-mhero-black">
              {dict.contact.salesServiceEnquiries}
            </h2>
            {rows.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1">
                <p className="text-[11px] font-medium uppercase leading-[1.4] tracking-[3px] text-mhero-steel">{label}</p>
                <p className="text-sm text-mhero-black">{value}</p>
              </div>
            ))}
          </div>
          <div id="contact-form" className="min-w-0 flex-1 scroll-mt-28">
            <ContactForm />
          </div>
        </div>
      </section>
      <ShowroomsSection />
    </>
  );
}
