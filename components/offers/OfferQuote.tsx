"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const QuoteContext = createContext<{ quote: string; setQuote: (q: string) => void }>({
  quote: "",
  setQuote: () => {},
});

/** Lets the calculator pass a quote line to the enquiry form further down the page. */
export function OfferQuoteProvider({ children }: { children: ReactNode }) {
  const [quote, setQuote] = useState("");
  return <QuoteContext.Provider value={{ quote, setQuote }}>{children}</QuoteContext.Provider>;
}

export const useOfferQuote = () => useContext(QuoteContext);
