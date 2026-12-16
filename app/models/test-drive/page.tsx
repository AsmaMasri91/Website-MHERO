import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import TestDriveForm from "@/components/forms/TestDriveForm";
import { getServerDictionary } from "@/lib/i18n/server";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Book a Test Drive",
  description: "Book a test drive for any MHERO model at your nearest showroom.",
};

export default function TestDrivePage() {
  const { dict } = getServerDictionary();

  const steps = [
    { title: dict.testDrive.privateSessionTitle, body: dict.testDrive.privateSessionBody },
    { title: dict.testDrive.preferredModelTitle, body: dict.testDrive.preferredModelBody },
    { title: dict.testDrive.showroomTitle, body: dict.testDrive.showroomBody },
  ];

  return (
    <>
      <PageHero
        compact
        title={dict.common.bookTestDrive}
        description={dict.testDrive.description}
        image={IMAGES.heroes.testDriveHero}
        imageLabel="Book a MHERO test drive"
      />

      <div className="border-b border-mhero-fog bg-white">
        <div className="container-mhero grid gap-12 py-12 sm:grid-cols-3">
          {steps.map((step, i) => (
            <div key={step.title} className="flex flex-col gap-1.5">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mhero-black text-[11px] font-medium leading-none text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-sm font-semibold leading-[1.4] text-mhero-black">{step.title}</p>
              </div>
              <p className="text-sm text-mhero-steel">{step.body}</p>
            </div>
          ))}
        </div>
      </div>

      <section data-tone="light" className="section-y bg-mhero-fog/30">
        <div className="container-mhero">
          <div className="mb-8">
            <h2 className="heading-2 text-mhero-black">{dict.testDrive.requestTitle}</h2>
            <p className="mt-2 text-sm text-mhero-steel">{dict.testDrive.requestSubtitle}</p>
          </div>
          <div className="mx-auto max-w-5xl">
            <TestDriveForm />
          </div>
        </div>
      </section>
    </>
  );
}
