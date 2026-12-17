import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import TabbedPolicy from "@/components/legal/TabbedPolicy";
import { PolicySection } from "@/data/privacy-policy";
import { getServerDictionary } from "@/lib/i18n/server";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the MHERO website.",
};

export default function TermsPage() {
  const { dict } = getServerDictionary();

  const sections: PolicySection[] = dict.legal.termsSections.map((s, i) => ({
    id: `section-${i}`,
    title: s.heading,
    blocks: [{ type: "p", text: s.body }],
  }));

  return (
    <>
      <PageHero compact title={dict.legal.terms} image={IMAGES.heroes.legalHero} imageLabel="MHERO legal" />
      <Section>
        <TabbedPolicy
          introTitle="Introduction"
          introBlocks={[{ type: "p", text: dict.legal.termsIntro }]}
          sections={sections}
          contentsLabel="Table of Contents"
        />
      </Section>
    </>
  );
}
