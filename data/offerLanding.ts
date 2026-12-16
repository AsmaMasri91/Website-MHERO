/**
 * Content for the offer landing page (0% finance campaign).
 * English only for now: the Arabic page shows this same copy until it is translated.
 * Source: "MHERO 0% Finance Offer" landing page design, offer details updated 21 September 2026.
 */
export const OFFER_LANDING = {
  updated: "Offer details updated 21 September 2026.",
  flag: "Live now · limited period offer",
  heroTitle: "0% finance on a MHERO for up to five years",
  heroBody:
    "Up to five years at 0% on selected MHERO I and MHERO II from Al Ghurair Mobility. No down payment, subject to bank approval, and nothing to pay for the first four months. Salaried buyers from AED 10,000 a month, through Emirates NBD, Dubai Islamic Bank and Abu Dhabi Islamic Bank.",
  sticky: { title: "0% finance for up to five years", meta: "Limited period offer · MHERO I and MHERO II · salaried, AED 10,000+" },
  stats: [
    { value: "0%", label: "Interest or profit, for up to five years" },
    { value: "AED 0", label: "Down payment, subject to bank approval" },
    { value: "4", label: "Months before the first instalment" },
    { value: "3", label: "Banks live, with a fourth being added" },
  ],
  includes: {
    eyebrow: "The campaign",
    title: "What the offer includes",
    lede:
      "The MHERO offer in the UAE is 0% finance for up to five years on selected MHERO I and MHERO II from Al Ghurair Mobility, with no down payment subject to bank approval and nothing to pay until 2027.",
    rows: [
      ["0% down payment", "Subject to bank approval, and financeable over two years if the bank asks for one"],
      ["Nothing to pay until 2027", "The first instalment falls four months after delivery"],
      ["Stock available", "Selected MHERO I and MHERO II, on the ground in Dubai"],
    ],
  },
  how: {
    eyebrow: "How it works",
    title: "How “nothing to pay until 2027” works",
    lede:
      "On this MHERO offer the first instalment falls four months after delivery, and the full price is then repaid over the 56 instalments left in the five-year term, so the total paid is unchanged.",
    start: "Delivery",
    end: "Month 60",
    stops: [
      ["Month 0", "The car is delivered. Nothing is paid, and no down payment is taken if the bank approves it."],
      ["Month 4", "The first instalment falls due. The months before it are the deferred period."],
      ["Month 60", "The last of 56 instalments clears and the car is yours outright."],
    ],
    note:
      "The four months at the start are not free months bolted on to the end. The full amount is spread across the 56 instalments that remain, so the agreement still closes at month 60 and the total you repay is still the price of the car.",
  },
  eligibility: {
    eyebrow: "Eligibility",
    title: "Eligibility",
    lede:
      "Salaried UAE nationals and expatriates earning AED 10,000 a month or more are eligible for the MHERO 0% finance offer, subject to bank approval.",
    heading: "Four questions",
    questions: [
      { key: "salaried", text: "Are you employed on a salary?" },
      { key: "salary", text: "Is your monthly salary AED 10,000 or more?" },
      { key: "resident", text: "Are you a UAE national or an expatriate living in the UAE?" },
      { key: "bank", text: "Do you bank with Emirates NBD, Dubai Islamic Bank or Abu Dhabi Islamic Bank?" },
    ],
    yes: "Yes",
    no: "No",
    resultHeading: "Your result",
    placeholder: "Answer the four questions and the result appears here.",
    passTitle: "You meet the published criteria",
    passBank:
      "Your bank is already on the offer, so an application can start today. Final approval, the down payment and the exact schedule are the bank’s decision.",
    passNoBank:
      "The offer runs through Emirates NBD, Dubai Islamic Bank and Abu Dhabi Islamic Bank. First Abu Dhabi Bank is being added.",
    passCta: "Get my quote",
    failTitle: "This offer is not the right one for you",
    failIntro: "On the published terms ",
    failReasons: {
      salaried: "it is open to salaried applicants",
      salary: "the minimum salary is AED 10,000 a month",
      resident: "it is open to UAE nationals and expatriates in the UAE",
    },
    failOutro: ". Standard finance on a MHERO is a separate conversation and we can still have it.",
    failCta: "Ask about standard finance",
  },
  calculator: {
    eyebrow: "The numbers",
    title: "Monthly cost",
    lede:
      "At 0% the monthly instalment on a MHERO is the vehicle price divided by the number of instalments, 56 on a five-year agreement deferred by four months.",
    setFigures: "Set your figures",
    price: "Vehicle price in dirhams",
    term: "Term",
    first: "First payment",
    terms: [
      { value: 60, label: "5 years, 60 months" },
      { value: 48, label: "4 years, 48 months" },
      { value: 36, label: "3 years, 36 months" },
      { value: 24, label: "2 years, 24 months" },
    ],
    defers: [
      { value: 4, label: "After 4 months" },
      { value: 6, label: "After 6 months" },
      { value: 0, label: "Next month" },
    ],
    result: "Your monthly instalment",
    perMonth: "a month, across {n} instalments",
    perMonthInstead: "a month, across {n} instalments instead of {t}",
    down: "Down payment",
    downValue: "AED 0, subject to bank approval",
    profit: "Profit or interest added",
    profitValue: "None",
    firstDue: "First instalment due",
    total: "Total you repay",
    cta: "Send me this quote",
  },
  banks: {
    eyebrow: "Finance partners",
    title: "Finance partners",
    lede:
      "MHERO finance in the UAE runs through Emirates NBD, Dubai Islamic Bank and Abu Dhabi Islamic Bank, with First Abu Dhabi Bank joining. Approval, the down payment and the final schedule are decided by the bank.",
    list: [
      { name: "Emirates NBD", status: "Live now", live: true },
      { name: "Dubai Islamic Bank", status: "Live now", live: true },
      { name: "Abu Dhabi Islamic Bank", status: "Live now", live: true },
      { name: "First Abu Dhabi Bank", status: "Joining shortly", live: false },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Questions",
    items: [
      ["How long does the 0% offer run?", "It is a limited period offer. The date is not fixed, so this page is the place to check whether it is still running."],
      ["Does 0% mean the price goes up instead?", "No. The total you repay across the term is the price of the vehicle. This is a subvention arrangement, which means the profit the bank would normally charge is covered under that arrangement rather than moved into the price."],
      ["What is the catch with nothing to pay until 2027?", "There is a mechanical detail worth knowing. The first instalment falls four months after delivery, and the full amount is then spread across the 56 instalments left rather than 60. Each instalment is therefore a little higher than price divided by 60, and the total is unchanged."],
      ["Do I really pay nothing at all up front?", "A zero down payment is available subject to bank approval. If the bank does ask for one, that amount can be financed over up to two years with the same bank, so it still does not have to be paid up front."],
      ["Which MHERO models are included?", "Selected MHERO I and MHERO II vehicles held in stock. The campaign image shows a MHERO II, but the terms cover both."],
      ["Am I eligible as an expatriate?", "Yes. UAE nationals and expatriates are on the same terms. What matters is that you are salaried and earning AED 10,000 a month or more."],
      ["Which banks can I use?", "Emirates NBD, Dubai Islamic Bank and Abu Dhabi Islamic Bank today. First Abu Dhabi Bank is being added."],
      ["What if my salary is below AED 10,000?", "This offer will not work, but standard bank finance on a MHERO might. Send an enquiry and the team will tell you what is possible rather than leaving you to guess."],
      ["Can I settle early?", "Early settlement is governed by your agreement with the bank, not by this offer. Ask the bank for its settlement terms before you sign."],
    ] as [string, string][],
  },
  enquiry: {
    eyebrow: "Enquiries",
    title: "Ask about this offer",
    lede: "Leave your name and number. The MHERO team calls you back with the instalment for the vehicle you want.",
    trust: [
      ["10-year warranty*", "Unlimited kilometres"],
      ["5 years roadside", "Roadside assistance"],
      ["1 year free service", "On every MHERO"],
    ] as [string, string][],
    trustNote: "*As published on the MHERO I specification page. Terms and conditions apply.",
    name: "Name",
    mobile: "Mobile",
    model: "Which MHERO",
    modelUndecided: "Not decided yet",
    location: "Nearest location",
    locationUnsure: "Not sure yet",
    email: "Email (optional)",
    quoteAttached: "Quote attached:",
    submit: "Call me back",
    okTitle: "Request received",
    okBody: "Someone from the MHERO team will call you on the number you gave. If it is urgent, 800 MHERO reaches the showroom directly.",
    consent:
      "By sending this you agree to Al Ghurair Mobility contacting you about MHERO by phone, email or WhatsApp. No sales sequence, and your number is not passed to a third party.",
    nextTitle: "What happens next",
    next: [
      "A member of the team calls you back, not an automated sequence.",
      "You get the instalment for the exact vehicle, not a range.",
      "The bank application only starts once you have seen the numbers and said yes.",
    ],
    callTitle: "Or just call",
    required: "Please fill in this field",
  },
  terms: {
    eyebrow: "Terms and conditions",
    title: "Full terms and conditions",
    lede: "Printed here rather than hidden behind a link, so nothing about it has to be taken on trust.",
    items: [
      "A subvention arrangement provides up to five years at 0% interest or profit on selected MHERO I and MHERO II vehicles.",
      "Open to UAE nationals and to expatriates.",
      "Available to salaried applicants.",
      "The minimum monthly salary is AED 10,000.",
      "A zero down payment is available subject to bank approval.",
      "Where the bank approves it, the down payment itself may be financed over up to two years with the same bank.",
      "The first instalment may be deferred by up to six months, subject to the bank’s own terms and conditions.",
      "Participating banks are Emirates NBD, Dubai Islamic Bank and Abu Dhabi Islamic Bank. First Abu Dhabi Bank is being added.",
      "The offer applies to selected MHERO I and MHERO II vehicles held in stock.",
      "Credit approval and the payment schedule are decided by the bank, not by MHERO or Al Ghurair Mobility.",
      "The offer runs for a limited period.",
    ],
  },
} as const;
