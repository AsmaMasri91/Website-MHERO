import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import TabbedPolicy from "@/components/legal/TabbedPolicy";
import { PolicySection } from "@/data/privacy-policy";
import { getServerDictionary } from "@/lib/i18n/server";
import { IMAGES } from "@/lib/images";

export const metadata: Metadata = {
  title: "Cookies Policy",
  description: "How MHERO uses cookies across this website.",
};

export default function CookiesPolicyPage() {
  const { dict } = getServerDictionary();

  const sections: PolicySection[] = dict.legal.cookiesSections.map((s, i) => ({
    id: `section-${i}`,
    title: s.heading,
    blocks: [{ type: "p", text: s.body }],
  }));

  return (
    <>
      <PageHero compact title={dict.legal.cookies} image={IMAGES.heroes.legalHero} imageLabel="MHERO legal" />
      <Section>
        <TabbedPolicy
          introTitle="Introduction"
          introBlocks={[{ type: "p", text: dict.legal.cookiesIntro }]}
          sections={sections}
          contentsLabel="Table of Contents"
        />
      </Section>
    </>
  );
}
