"use client";

import { useState } from "react";
import { OFFER_LANDING } from "@/data/offerLanding";

const E = OFFER_LANDING.eligibility;
type Key = (typeof E.questions)[number]["key"];

export default function OfferEligibility() {
  const [ans, setAns] = useState<Partial<Record<Key, boolean>>>({});
  const done = E.questions.every((q) => q.key in ans);
  const pass = ans.salaried && ans.salary && ans.resident;
  const reasons = (["salaried", "salary", "resident"] as const).filter((k) => !ans[k]).map((k) => E.failReasons[k]);

  return (
    <div className="grid gap-0 border border-mhero-fog lg:grid-cols-[1.15fr_0.85fr]">
      <div className="p-6 md:p-10">
        <h3 className="heading-3 mb-6 text-mhero-black">{E.heading}</h3>
        <div className="border-t border-mhero-fog">
          {E.questions.map((q) => (
            <div key={q.key} className="flex flex-wrap items-center justify-between gap-4 border-b border-mhero-fog py-4">
              <p className="min-w-[200px] flex-1 text-sm text-mhero-black md:text-base">{q.text}</p>
              <div role="group" aria-label={q.text} className="flex border border-mhero-fog">
                {[
                  [true, E.yes],
                  [false, E.no],
                ].map(([val, label]) => (
                  <button
                    key={String(val)}
                    type="button"
                    aria-pressed={ans[q.key] === val}
                    onClick={() => setAns((a) => ({ ...a, [q.key]: val as boolean }))}
                    className={`px-5 py-2.5 text-xs font-medium uppercase tracking-[2px] transition-colors first:border-e first:border-mhero-fog ${
                      ans[q.key] === val ? "bg-mhero-black text-white" : "bg-white text-mhero-steel hover:text-mhero-black"
                    }`}
                  >
                    {label as string}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-mhero-fog bg-mhero-white p-6 md:p-10 lg:border-s lg:border-t-0" aria-live="polite">
        <h3 className="heading-3 mb-6 text-mhero-black">{E.resultHeading}</h3>
        {!done ? (
          <p className="text-base text-mhero-steel">{E.placeholder}</p>
        ) : pass ? (
          <div>
            <p className="heading-4 text-mhero-black">{E.passTitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-mhero-steel">{ans.bank ? E.passBank : E.passNoBank}</p>
            <a href="#enquire" className="btn-primary mt-5">
              {E.passCta}
            </a>
          </div>
        ) : (
          <div>
            <p className="heading-4 text-mhero-black">{E.failTitle}</p>
            <p className="mt-3 text-sm leading-relaxed text-mhero-steel">
              {E.failIntro}
              {reasons.join(", and ")}
              {E.failOutro}
            </p>
            <a href="#enquire" className="btn-outline mt-5">
              {E.failCta}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
