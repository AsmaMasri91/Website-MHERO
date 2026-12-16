"use client";

import { useMemo, useState } from "react";
import LightSelect from "@/components/forms/LightSelect";
import { OFFER_LANDING } from "@/data/offerLanding";
import { useOfferQuote } from "@/components/offers/OfferQuote";

const C = OFFER_LANDING.calculator;
const MIN = 200000;
const MAX = 900000;
const fmt = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 0 });
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function OfferCalculator() {
  const { setQuote } = useOfferQuote();
  const [price, setPrice] = useState(400000);
  const [term, setTerm] = useState(60);
  const [defer, setDefer] = useState(4);

  const r = useMemo(() => {
    const p = Math.min(MAX, Math.max(MIN, price || 400000));
    const n = Math.max(1, term - defer);
    const d = new Date();
    d.setMonth(d.getMonth() + (defer || 1));
    return {
      n,
      monthly: Math.round(p / n),
      total: p,
      first: `${MONTHS[d.getMonth()]} ${d.getFullYear()}`,
    };
  }, [price, term, defer]);

  const cap = (r.n === term ? C.perMonth : C.perMonthInstead).replace("{n}", String(r.n)).replace("{t}", String(term));
  const termLabel = C.terms.find((t) => t.value === term)?.label ?? "";

  return (
    <div className="grid gap-0 border border-mhero-fog lg:grid-cols-2">
      <div className="p-6 md:p-10">
        <h3 className="heading-3 mb-6 text-mhero-black">{C.setFigures}</h3>
        <label htmlFor="calc-price" className="mb-2 block text-xs font-medium uppercase tracking-[3px] text-mhero-steel">
          {C.price}
        </label>
        <input
          id="calc-price"
          type="number"
          inputMode="numeric"
          min={MIN}
          max={MAX}
          step={1000}
          value={price}
          onChange={(e) => setPrice(parseInt(e.target.value, 10) || 0)}
          className="input-field-light"
        />
        <input
          type="range"
          aria-label={C.price}
          min={MIN}
          max={MAX}
          step={5000}
          value={Math.min(MAX, Math.max(MIN, price))}
          onChange={(e) => setPrice(parseInt(e.target.value, 10))}
          className="mt-4 w-full accent-[#8fb5a6]"
        />
        <div className="mb-6 flex justify-between text-xs text-mhero-steel">
          <span>AED {fmt.format(MIN)}</span>
          <span>AED {fmt.format(MAX)}</span>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[3px] text-mhero-steel">{C.term}</p>
            <LightSelect
              value={String(term)}
              onChange={(v) => setTerm(parseInt(v, 10))}
              options={C.terms.map((t) => ({ value: String(t.value), label: t.label }))}
              placeholder={C.term}
            />
          </div>
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-[3px] text-mhero-steel">{C.first}</p>
            <LightSelect
              value={String(defer)}
              onChange={(v) => setDefer(parseInt(v, 10))}
              options={C.defers.map((t) => ({ value: String(t.value), label: t.label }))}
              placeholder={C.first}
            />
          </div>
        </div>
      </div>

      <div className="border-t border-mhero-fog bg-mhero-white p-6 md:p-10 lg:border-s lg:border-t-0">
        <h3 className="heading-3 mb-6 text-mhero-black">{C.result}</h3>
        <div className="border-y border-mhero-fog py-6">
          <p className="text-4xl font-bold leading-none text-mhero-black md:text-5xl" aria-live="polite">
            AED {fmt.format(r.monthly)}
          </p>
          <p className="mt-2 text-sm text-mhero-steel">{cap}</p>
        </div>
        {[
          [C.down, C.downValue],
          [C.profit, C.profitValue],
          [C.firstDue, r.first],
          [C.total, `AED ${fmt.format(r.total)}`],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 border-b border-mhero-fog py-3 text-sm">
            <span className="text-mhero-steel">{k}</span>
            <b className="text-end font-semibold text-mhero-black">{v}</b>
          </div>
        ))}
        <a
          href="#enquire"
          onClick={() =>
            setQuote(
              `AED ${fmt.format(r.monthly)} a month on a vehicle price of AED ${fmt.format(r.total)}, ${termLabel.toLowerCase()}, first instalment ${r.first}.`
            )
          }
          className="btn-primary mt-6"
        >
          {C.cta} →
        </a>
      </div>
    </div>
  );
}
