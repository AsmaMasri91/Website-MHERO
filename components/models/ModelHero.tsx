"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import PlaceholderImage from "@/components/ui/PlaceholderImage";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import HeroImage from "@/components/ui/HeroImage";
import { formatCurrency } from "@/lib/financeMath";
import { VehicleModel } from "@/lib/types";
import { Dictionary } from "@/lib/i18n";

export default function ModelHero({
  model,
  dict,
}: {
  model: VehicleModel;
  dict: Dictionary;
}) {
  const d = model.detailPage;

  return (
    <section className="relative flex flex-col overflow-clip bg-mhero-black">
      {model.heroImage ? (
        <HeroImage src={model.heroImage} alt={model.heroImageLabel} />
      ) : (
        <div className="relative mt-20 aspect-[16/9] w-full lg:aspect-[12/5]">
          <PlaceholderImage label={model.heroImageLabel} aspect="aspect-auto" className="h-full w-full" />
        </div>
      )}

      <div className="container-mhero relative pb-12 pt-6 text-white lg:pb-16 lg:pt-12 lg:peer-data-[wide=true]:absolute lg:peer-data-[wide=true]:inset-x-0 lg:peer-data-[wide=true]:bottom-0 lg:peer-data-[wide=true]:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Breadcrumbs current={model.name} />
        </motion.div>
        {model.powertrain && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="mb-6 inline-flex items-stretch border border-white"
          >
            <span className="flex items-center justify-center bg-mhero-primary px-4 py-2 text-xs font-semibold uppercase leading-none tracking-[3px] text-mhero-black">
              {model.powertrain}
            </span>
            <span className="flex items-center px-4 py-2 text-sm leading-none text-white">
              {dict.models.powertrainNames[model.powertrain]}
            </span>
          </motion.div>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="heading-1 max-w-[720px] text-white"
        >
          {d.heroHeadline}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
          className="mt-6 max-w-[640px] text-lg leading-[1.6] text-white"
        >
          {d.heroSubcopy}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <Link href="/models/test-drive" className="btn-primary text-center">
            {dict.common.bookTestDrive}
          </Link>
          <Link
            href={`/models/finance-calculator?model=${model.slug}`}
            className="btn-outline-light text-center"
          >
            {dict.nav.calculateFinance}
          </Link>
          <Link href="/models/compare" className="btn-outline-light text-center">
            {dict.nav.compareModels}
          </Link>
        </motion.div>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.75 }}
          className="mt-6 text-xs font-semibold uppercase tracking-[3px] text-white"
        >
          {dict.common.startingFrom} {formatCurrency(model.startingPrice, model.currency)}
        </motion.p>
      </div>
    </section>
  );
}
