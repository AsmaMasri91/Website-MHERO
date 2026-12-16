"use client";

import { useState } from "react";
import LightSelect from "@/components/forms/LightSelect";
import { FormField } from "@/components/forms/TestDriveForm";
import { OFFER_LANDING } from "@/data/offerLanding";
import { useOfferQuote } from "@/components/offers/OfferQuote";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { getModels } from "@/lib/i18n/data";
import { LOCATIONS } from "@/lib/showrooms";

const Q = OFFER_LANDING.enquiry;

/** Front-end only, like the other forms: no backend is connected yet. */
export default function OfferEnquiryForm() {
  const { locale, dict } = useLocale();
  const { quote } = useOfferQuote();
  const models = getModels(locale);
  const [vals, setVals] = useState({ name: "", phone: "", email: "", model: "undecided", where: "unsure" });
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean }>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof vals) => (v: string) => setVals((s) => ({ ...s, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = { name: !vals.name.trim(), phone: !vals.phone.trim() };
    setErrors(next);
    if (next.name || next.phone) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="border border-mhero-black p-8 text-base leading-relaxed text-mhero-black">
        <b className="heading-4 mb-2 block text-mhero-black">{Q.okTitle}</b>
        {Q.okBody}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label={Q.name} required error={errors.name ? Q.required : undefined}>
          <input className="input-field-light" autoComplete="name" value={vals.name} onChange={(e) => set("name")(e.target.value)} />
        </FormField>
        <FormField label={Q.mobile} required error={errors.phone ? Q.required : undefined}>
          <input className="input-field-light" type="tel" placeholder="+971" autoComplete="tel" value={vals.phone} onChange={(e) => set("phone")(e.target.value)} />
        </FormField>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <FormField label={Q.model}>
          <LightSelect
            value={vals.model}
            onChange={set("model")}
            placeholder={Q.model}
            options={[...models.map((m) => ({ value: m.slug, label: m.name })), { value: "undecided", label: Q.modelUndecided }]}
          />
        </FormField>
        <FormField label={Q.location}>
          <LightSelect
            value={vals.where}
            onChange={set("where")}
            placeholder={Q.location}
            options={[
              ...LOCATIONS.map((l) => ({ value: l.id, label: dict.showrooms.locations[l.id].name })),
              { value: "unsure", label: Q.locationUnsure },
            ]}
          />
        </FormField>
      </div>
      <FormField label={Q.email}>
        <input className="input-field-light" type="email" autoComplete="email" value={vals.email} onChange={(e) => set("email")(e.target.value)} />
      </FormField>
      {quote && (
        <p className="text-sm font-medium text-mhero-black">
          {Q.quoteAttached} {quote}
        </p>
      )}
      <button type="submit" className="btn-primary w-full">
        {Q.submit}
      </button>
      <p className="text-xs leading-relaxed text-mhero-steel">{Q.consent}</p>
    </form>
  );
}
