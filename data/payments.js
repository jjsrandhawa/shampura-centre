/*
  PAYMENT ROUTES — the only file you change to open or close giving.
  ==================================================================
  live: false  → no payment details are shown anywhere; visitors can leave a pledge instead.
  live: true   → the routes filled in below open, each only to the donors who may lawfully use it.

  Before you set live to true: send ₹1 to every UPI ID / account and US$1 through every link below,
  and check that the money and the name are right.
*/
window.PAYMENTS = {
  live: false,

  // WORLDWIDE: a hosted giving page run by a registered charity abroad (for example a US 501(c)(3)) that has
  // agreed in writing to support this centre. Any nationality, any card. {ref} {amount} {currency} {programme}
  // in the link are filled in by the site, e.g.
  //   "https://buy.stripe.com/xxxx?client_reference_id={ref}"
  //   "https://donorbox.org/xxxx?amount={amount}&currency={currency}&designation={programme}"
  international: {
    name: "",                      // the charity's registered name, shown to the donor
    url: "",
    monthlyUrl: "",                // optional separate link for monthly gifts
    held: true,                    // true = tells donors the charity holds gifts until India's approval (FCRA) is in place.
                                   // Set to false only when your lawyer confirms money can lawfully reach the centre.
    note: { en: "", pa: "" }       // e.g. { en: "Tax-deductible in the United States (EIN 00-0000000).", pa: "" }
  },

  // INDIA: Indian citizens only (living in India, or NRIs with an Indian passport).
  upi: { id: "", payee: "", qrImage: "" },
  bank: { accountName: "", accountNumber: "", ifsc: "", bank: "", branch: "", type: "" },
  gateway: { url: "" },            // Indian card / netbanking page (Razorpay or Cashfree)
  monthly: { url: "" },            // Indian monthly giving (UPI AutoPay) page

  // After giving
  receipt: { formUrl: "", fields: { amount: "", project: "", reference: "", method: "" }, whatsapp: "" },

  // Where pledges go while live is false: a Google Form link. If empty, visitors copy or WhatsApp the pledge.
  pledgeUrl: ""
};
