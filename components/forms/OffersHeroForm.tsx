"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useLocalizedResolver } from "@/lib/forms/localizedResolver";
import { z } from "zod";
import { useLocale } from "@/components/i18n/LocaleProvider";
import { getOffers } from "@/lib/i18n/data";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email"),
  offer: z.string().optional(),
  consent: z.boolean().refine((v) => v, "Please accept to continue"),
});

type FormValues = z.infer<typeof schema>;

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-medium uppercase leading-[1.4] tracking-[3px] text-mhero-steel">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function OffersHeroForm() {
  const { locale, dict } = useLocale();
  const offers = getOffers(locale);
  const [submitted, setSubmitted] = useState(false);
  const resolver = useLocalizedResolver(schema);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver,
    defaultValues: { consent: false },
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
    reset();
  };

  const o = dict.offers;

  return (
    <div className="text-mhero-black">
      {submitted ? (
        <div role="status" className="py-6 text-center">
          <h2 className="heading-3">{o.formSuccessTitle}</h2>
          <p className="mt-4 text-sm text-mhero-steel">{o.formSuccessBody}</p>
          <button type="button" onClick={() => setSubmitted(false)} className="btn-primary mt-6 w-full">
            {o.formAnother}
          </button>
        </div>
      ) : (
        <>
          <h2 className="heading-3">{o.formTitle}</h2>
          <p className="mt-2 text-sm text-mhero-steel">{o.formSubtitle}</p>
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Field id="oh-name" label={dict.forms.fullName} error={errors.fullName?.message}>
              <input id="oh-name" autoComplete="name" placeholder="Enter your full name" className="input-field-light" {...register("fullName")} />
            </Field>
            <Field id="oh-phone" label={dict.forms.phoneNumber} error={errors.phone?.message}>
              <input id="oh-phone" type="tel" autoComplete="tel" placeholder="+971 50 123 4567" className="input-field-light" {...register("phone")} />
            </Field>
            <Field id="oh-email" label={dict.forms.email} error={errors.email?.message}>
              <input id="oh-email" type="email" autoComplete="email" placeholder="name@example.com" className="input-field-light" {...register("email")} />
            </Field>
            <Field id="oh-offer" label={o.formOfferLabel}>
              <select id="oh-offer" className="input-field-light" {...register("offer")}>
                <option value="">{o.formOfferPlaceholder}</option>
                {offers.map((offer) => (
                  <option key={offer.slug} value={offer.slug}>
                    {offer.title}
                  </option>
                ))}
              </select>
            </Field>
            <div className="self-center sm:col-span-2 lg:col-span-3">
              <label className="flex items-center gap-2 text-sm text-mhero-steel">
                <input type="checkbox" className="checkbox-field-light shrink-0" {...register("consent")} />
                <span>{o.formConsent}</span>
              </label>
              {errors.consent && (
                <p role="alert" className="mt-1 text-xs text-red-700">
                  {errors.consent.message}
                </p>
              )}
            </div>
            <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 disabled:opacity-60 sm:col-span-2 lg:col-span-1">
              {isSubmitting ? dict.forms.sending : o.formSubmit}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
