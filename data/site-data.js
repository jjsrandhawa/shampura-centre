/*
  SHAMPURA CENTRE WEBSITE — CONTENT
  =================================
  • Text comes in pairs: { en: "English", pa: "ਪੰਜਾਬੀ" }. Keep the quotes and commas.
  • Money is in rupees without commas: 230000 means ₹2,30,000. Dates are YYYY-MM-DD.
  • Payment details are NOT here. They live in data/payments.js.
  • Figures come from the centre's own workbook (updated 14 Dec 2026) and are not audited.
  • NEVER put here: names of pensioners or families whose homes were rebuilt, patients, or donors who
    have not agreed in writing to be named.
*/
window.SITE = {
  settings: {
    demo: false,
    notice: { en: "Giving opens soon. Leave a pledge and we'll send you the link.", pa: "ਦਾਨ ਜਲਦੀ ਸ਼ੁਰੂ ਹੋਵੇਗਾ। ਵਾਅਦਾ ਕਰੋ, ਅਸੀਂ ਲਿੰਕ ਭੇਜਾਂਗੇ।" },  // set both to "" when payments.js is live
    defaultLang: "en",
    siteUrl: "https://shampura.org/",                   // live address
    lastUpdated: "2026-12-14",
    // Rupees per unit of foreign currency (approximate). Update monthly.
    fx: { USD: 92.5, CAD: 64.1, GBP: 118.1, AUD: 60, EUR: 98.8, NZD: 49.6, SGD: 71 },   // open.er-api.com, 22 Dec 2026
    // false hides every photo and clip in which people can be recognised (file names starting ceremony-, notice-board, centre-building)
    // and uses the exterior view instead. Turn on only when signed consent is held for everyone in them.
    peoplePhotos: true,             // cleared for public use by JJ, 22 December 2026
    goatcounter: "shampura",       // free, cookie-less visitor counts, shown at https://shampura.goatcounter.com ("" turns them off)
    sheets: { donations: "", expenses: "", allocations: "" },
    ledgerNote: {
      en: "This ledger covers the centre's running costs since July 2026. Equipment and home rebuilding were paid for separately by the family and individual supporters; those records are being reconciled and will be added. Figures are not yet audited.",
      pa: "ਇਹ ਹਿਸਾਬ ਜੁਲਾਈ 2026 ਤੋਂ ਸੈਂਟਰ ਦੇ ਚਲਾਉਣ ਦੇ ਖ਼ਰਚਿਆਂ ਦਾ ਹੈ। ਸਾਜ਼ੋ-ਸਮਾਨ ਅਤੇ ਘਰਾਂ ਦਾ ਖ਼ਰਚ ਪਰਿਵਾਰ ਅਤੇ ਸਹਿਯੋਗੀਆਂ ਨੇ ਵੱਖਰੇ ਤੌਰ 'ਤੇ ਕੀਤਾ; ਉਹ ਹਿਸਾਬ ਮਿਲਾਇਆ ਜਾ ਰਿਹਾ ਹੈ ਅਤੇ ਜੋੜਿਆ ਜਾਵੇਗਾ। ਅੰਕੜੇ ਅਜੇ ਆਡਿਟ ਨਹੀਂ ਹੋਏ।"
    }
  },

  org: {
    name: { en: "Mera Pind 360", pa: "ਮੇਰਾ ਪਿੰਡ 360" },
    branch: { en: "Shampura", pa: "ਸ਼ਾਮਪੁਰਾ" },          // spelling as on the centre's signboard
    region: { en: "Tehsil Dera Baba Nanak, District Gurdaspur, Punjab", pa: "ਤਹਿਸੀਲ ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ, ਜ਼ਿਲ੍ਹਾ ਗੁਰਦਾਸਪੁਰ, ਪੰਜਾਬ" },
    motto: { en: "Service to humanity", pa: "ਮਨੁੱਖਤਾ ਦੀ ਸੇਵਾ" },            // as on the centre's signboard
    logo: "",                      // optional image path, e.g. "assets/logo.png"
    // Exactly as printed on your certificates. Empty rows are shown as "to be added".
    legal: {
      entity: "",                  // registered name of the trust / society / Section 8 company
      type: "",                    // e.g. "Public charitable trust" or "Society registered in Punjab"
      regNo: "",
      pan: "",
      reg12A: "",                  // 12A / 12AB registration number
      reg80G: "",                  // 80G approval number and validity
      darpan: "",                  // NGO Darpan unique ID
      csr1: ""                     // CSR-1 number, if you have one
    },
    // The second name on the centre's balcony signboard. Confirm how it relates to the Foundation,
    // and which of the two will receive donations, then fill "legal" above for that one.
    society: {
      name: { en: "Shaheed Sardar Sardul Singh Randhawa Charitable Trust (Society), Shampura", pa: "ਸ਼ਹੀਦ ਸਰਦਾਰ ਸਰਦੂਲ ਸਿੰਘ ਰੰਧਾਵਾ ਚੈਰੀਟੇਬਲ ਟਰੱਸਟ (ਸੁਸਾਇਟੀ) ਸ਼ਾਮਪੁਰਾ" },
      regNo: "DIC/BTL/SOCIETY/2007/2008/4074"
    },
    has80G: false,                 // true only while you hold a valid 80G approval
    fcra: {
      registered: false,           // true only once FCRA registration (or prior permission) is granted
      number: "",
      bank: { accountName: "", accountNumber: "", ifsc: "", swift: "", bank: "State Bank of India", branch: "New Delhi Main Branch" }
    },
    contact: {
      whatsapp: "919815132877",    // the centre's WhatsApp number: pledges and messages arrive here
      phone: "+91 98151 32877, +91 94201 28066, +91 97792 84125",   // from the centre's signboard
      email: "",
      grievance: "",               // name or email of the person who handles complaints and data requests
      address: { en: "Shampura, near Ramdas, Tehsil Dera Baba Nanak, District Gurdaspur, Punjab 143604", pa: "ਸ਼ਾਮਪੁਰਾ, ਨੇੜੇ ਰਮਦਾਸ, ਤਹਿਸੀਲ ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ, ਜ਼ਿਲ੍ਹਾ ਗੁਰਦਾਸਪੁਰ, ਪੰਜਾਬ 143604" }
    },
    social: { facebook: "https://www.facebook.com/profile.php?id=61597668161453", instagram: "https://www.instagram.com/shampuracentre/", youtube: "", whatsappChannel: "" },
    mapUrl: "https://www.google.com/maps/search/?api=1&query=31.9842327%2C74.9278461"
  },

  // WHERE THE CENTRE IS. The pin was given by JJ on 22 December 2026: the centre stands a little north-west of the village.
  // Opening hours are from the sign at the centre. Drive times are from Google Maps.
  place: {
    lat: 31.9842327, lng: 74.9278461, plus: "XWMH+M4X Ramdas, Punjab",
    hours: { from: "09:00", to: "17:00", days: [1, 2, 3, 4, 5, 6] },     // 0 = Sunday
    route: {
      en: ["Take NH 354, the Dera Baba Nanak to Ajnala road, to Shampura.", "At the village, turn north-west onto the side road and go about 250 metres.", "Turn right onto the paved drive lined with trees. The gate is at the end, about 130 metres on."],
      pa: ["ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ ਤੋਂ ਅਜਨਾਲਾ ਵਾਲੀ ਸੜਕ (NH 354) ਤੋਂ ਸ਼ਾਮਪੁਰਾ ਪਹੁੰਚੋ।", "ਪਿੰਡ ਕੋਲੋਂ ਉੱਤਰ-ਪੱਛਮ ਵੱਲ ਛੋਟੀ ਸੜਕ 'ਤੇ ਮੁੜੋ ਅਤੇ ਲਗਭਗ 250 ਮੀਟਰ ਜਾਓ।", "ਸੱਜੇ ਹੱਥ ਰੁੱਖਾਂ ਵਾਲੇ ਪੱਕੇ ਰਾਹ 'ਤੇ ਮੁੜੋ। ਲਗਭਗ 130 ਮੀਟਰ ਅੱਗੇ ਗੇਟ ਹੈ।"]
    },
    from: [
      { name: { en: "Dera Baba Nanak", pa: "ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ" }, time: { en: "16 min", pa: "16 ਮਿੰਟ" } },
      { name: { en: "Amritsar airport", pa: "ਅੰਮ੍ਰਿਤਸਰ ਹਵਾਈ ਅੱਡਾ" }, time: { en: "47 min", pa: "47 ਮਿੰਟ" } },
      { name: { en: "Batala station", pa: "ਬਟਾਲਾ ਸਟੇਸ਼ਨ" }, time: { en: "52 min", pa: "52 ਮਿੰਟ" } }
    ]
  },

  // THE 3D WALK-ROUND. Each id matches a camera position in assets/centre-3d.js. The first photo is shown on the card.
  tour: [
    { id: "drive", photos: ["drive", "avenue", "road"], title: { en: "The drive", pa: "ਰੁੱਖਾਂ ਵਾਲਾ ਰਾਹ" }, text: { en: "Turn in here from the village road. Tall eucalyptus trees and wheat fields run beside you to the gate.", pa: "ਪਿੰਡ ਵਾਲੀ ਸੜਕ ਤੋਂ ਇੱਥੇ ਮੁੜੋ। ਗੇਟ ਤੱਕ ਨਾਲ-ਨਾਲ ਉੱਚੇ ਸਫ਼ੈਦੇ ਅਤੇ ਕਣਕ ਦੇ ਖੇਤ ਹਨ।" } },
    { id: "front", photos: ["gateway", "front", "side"], title: { en: "The entrance", pa: "ਮੁੱਖ ਦਰਵਾਜ਼ਾ" }, text: { en: "Look for the green sign on the roof. The notice board beside the door lists every service.", pa: "ਛੱਤ 'ਤੇ ਲੱਗਾ ਹਰਾ ਬੋਰਡ ਦੇਖੋ। ਦਰਵਾਜ਼ੇ ਕੋਲ ਲੱਗੇ ਬੋਰਡ 'ਤੇ ਸਾਰੀਆਂ ਸੇਵਾਵਾਂ ਲਿਖੀਆਂ ਹਨ।" } },
    { id: "hall", photos: ["hall", "m:certificate-handover-1"], title: { en: "The hall", pa: "ਹਾਲ" }, text: { en: "Certificates are given here, children gather here, and visitors sit down for tea.", pa: "ਇੱਥੇ ਸਰਟੀਫ਼ਿਕੇਟ ਦਿੱਤੇ ਜਾਂਦੇ ਹਨ, ਬੱਚੇ ਇਕੱਠੇ ਹੁੰਦੇ ਹਨ ਅਤੇ ਮਹਿਮਾਨ ਚਾਹ ਪੀਂਦੇ ਹਨ।" } },
    { id: "library", photos: ["library-2", "library"], title: { en: "Library", pa: "ਲਾਇਬ੍ਰੇਰੀ" }, text: { en: "Books to borrow and a quiet table to study at. There are books for the medical entrance exam too.", pa: "ਪੜ੍ਹਨ ਲਈ ਕਿਤਾਬਾਂ ਅਤੇ ਬੈਠ ਕੇ ਪੜ੍ਹਨ ਲਈ ਸ਼ਾਂਤ ਥਾਂ। ਮੈਡੀਕਲ ਦਾਖ਼ਲਾ ਪ੍ਰੀਖਿਆ ਦੀਆਂ ਕਿਤਾਬਾਂ ਵੀ ਹਨ।" } },
    { id: "csc", photos: ["csc"], title: { en: "Service desk", pa: "ਸੇਵਾ ਡੈਸਕ" }, text: { en: "Help with government forms, prints and passport photos. You pay the government fee and nothing else.", pa: "ਸਰਕਾਰੀ ਫ਼ਾਰਮ, ਪ੍ਰਿੰਟ ਅਤੇ ਪਾਸਪੋਰਟ ਫ਼ੋਟੋਆਂ ਵਿੱਚ ਮਦਦ। ਸਿਰਫ਼ ਸਰਕਾਰੀ ਫ਼ੀਸ ਲੱਗਦੀ ਹੈ, ਹੋਰ ਕੁਝ ਨਹੀਂ।" } },
    { id: "office", photos: ["office", "manager-wall"], title: { en: "Manager's office", pa: "ਮੈਨੇਜਰ ਦਾ ਦਫ਼ਤਰ" }, text: { en: "Come here to ask about a course, a form or a fee you cannot pay.", pa: "ਕੋਰਸ, ਫ਼ਾਰਮ ਜਾਂ ਜੇ ਫ਼ੀਸ ਨਾ ਦੇ ਸਕੋ, ਤਾਂ ਇੱਥੇ ਆ ਕੇ ਪੁੱਛੋ।" } },
    { id: "computers", photos: ["computer-room", "m:computer-certificate"], title: { en: "Computer room", pa: "ਕੰਪਿਊਟਰ ਰੂਮ" }, text: { en: "Nine computers. 45 students have finished the computer course since May 2026.", pa: "ਨੌਂ ਕੰਪਿਊਟਰ। ਮਈ 2026 ਤੋਂ 45 ਵਿਦਿਆਰਥੀ ਕੰਪਿਊਟਰ ਕੋਰਸ ਪੂਰਾ ਕਰ ਚੁੱਕੇ ਹਨ।" } },
    { id: "tailoring", photos: ["m:tailoring-class-2", "m:tailoring-class-1", "m:tailoring-certificates"], title: { en: "Tailoring", pa: "ਸਿਲਾਈ ਕਲਾਸ" }, text: { en: "Nine sewing machines. 34 girls and women have finished the sewing course since May 2026.", pa: "ਨੌਂ ਸਿਲਾਈ ਮਸ਼ੀਨਾਂ। ਮਈ 2026 ਤੋਂ 34 ਕੁੜੀਆਂ ਅਤੇ ਔਰਤਾਂ ਸਿਲਾਈ ਕੋਰਸ ਪੂਰਾ ਕਰ ਚੁੱਕੀਆਂ ਹਨ।" } },
    { id: "washrooms", photos: ["washrooms"], title: { en: "Washrooms", pa: "ਗੁਸਲਖ਼ਾਨੇ" }, text: { en: "Separate washrooms for men and women, in the yard at the back.", pa: "ਮਰਦਾਂ ਅਤੇ ਔਰਤਾਂ ਲਈ ਵੱਖਰੇ ਗੁਸਲਖ਼ਾਨੇ, ਪਿਛਲੇ ਵਿਹੜੇ ਵਿੱਚ।" } },
    { id: "lawn", photos: ["pavilion", "lawn"], title: { en: "Lawn and pavilion", pa: "ਲਾਅਨ ਅਤੇ ਛਤਰੀ" }, text: { en: "A shaded place to sit, looking out over the wheat.", pa: "ਛਾਂ ਵਿੱਚ ਬੈਠਣ ਦੀ ਥਾਂ, ਸਾਹਮਣੇ ਕਣਕ ਦੇ ਖੇਤ।" } },
    { id: "solar", photos: ["rooftop-sign"], title: { en: "Solar roof", pa: "ਸੋਲਰ ਛੱਤ" }, text: { en: "Solar panels with battery backup power the centre.", pa: "ਸੋਲਰ ਪੈਨਲ ਅਤੇ ਬੈਟਰੀ ਸੈਂਟਰ ਨੂੰ ਬਿਜਲੀ ਦਿੰਦੇ ਹਨ।" } }
  ],

  // Payment routes are loaded from data/payments.js
  payments: {
    upi: { id: "", payee: "", qrImage: "" }, bank: { accountName: "", accountNumber: "", ifsc: "", bank: "", branch: "", type: "" },
    gateway: { url: "" }, monthly: { url: "" }, international: { name: "", url: "", monthlyUrl: "", note: { en: "", pa: "" } },
    receipt: { formUrl: "", fields: { amount: "", project: "", reference: "", method: "" }, whatsapp: "" },
    pledgeUrl: "", presets: [600, 2500, 4750, 7200, 20700], partners: []
  },

  hero: {
    title: { en: "79 students trained. 8 homes rebuilt. 35 villagers on a pension.", pa: "79 ਵਿਦਿਆਰਥੀ ਸਿਖਾਏ। 8 ਘਰ ਮੁੜ ਬਣਾਏ। 35 ਪਿੰਡ ਵਾਸੀਆਂ ਨੂੰ ਪੈਨਸ਼ਨ।" },
    text: {
      en: "This is one village centre in Shampura, 12 km from Dera Baba Nanak. The founding family pays to keep it running, so your gift goes to the next machine, the next pension, the next home.",
      pa: "ਇਹ ਡੇਰਾ ਬਾਬਾ ਨਾਨਕ ਤੋਂ 12 ਕਿਲੋਮੀਟਰ ਦੂਰ ਪਿੰਡ ਸ਼ਾਮਪੁਰਾ ਦਾ ਇੱਕ ਸੈਂਟਰ ਹੈ। ਇਸ ਨੂੰ ਚਲਾਉਣ ਦਾ ਖ਼ਰਚ ਬਾਨੀ ਪਰਿਵਾਰ ਚੁੱਕਦਾ ਹੈ, ਇਸ ਲਈ ਤੁਹਾਡਾ ਦਾਨ ਅਗਲੀ ਮਸ਼ੀਨ, ਅਗਲੀ ਪੈਨਸ਼ਨ ਅਤੇ ਅਗਲੇ ਘਰ 'ਤੇ ਲੱਗਦਾ ਹੈ।"
    },
    image: "assets/photos/centre/side.webp",
    // The four panes of the window beside the headline. pos moves the crop.
    panes: [
      { src: "assets/media/photos/tailoring-class-2.jpg", pos: "87% 50%", alt: { en: "A student ironing cloth in the sewing class", pa: "ਸਿਲਾਈ ਕਲਾਸ ਵਿੱਚ ਕੱਪੜਾ ਪ੍ਰੈੱਸ ਕਰਦੀ ਵਿਦਿਆਰਥਣ" } },
      { src: "assets/photos/centre/side.webp", pos: "45% 30%", alt: { en: "The centre seen from the lawn", pa: "ਲਾਅਨ ਵੱਲੋਂ ਸੈਂਟਰ" } },
      { src: "assets/media/posters/testimonial-2.jpg", pos: "50% 40%", alt: { en: "A student of the basic computer course", pa: "ਬੇਸਿਕ ਕੰਪਿਊਟਰ ਕੋਰਸ ਦੀ ਵਿਦਿਆਰਥਣ" } },
      { src: "assets/media/posters/childrens-assembly.jpg", pos: "50% 70%", alt: { en: "Children raising their hands in the hall", pa: "ਹਾਲ ਵਿੱਚ ਹੱਥ ਖੜ੍ਹੇ ਕਰਦੇ ਬੱਚੇ" } }
    ],
    caption: { en: "", pa: "" },
    featured: "skills"
  },

  // WHAT A GIFT DOES. Real unit costs from the 2026 books:
  // 9 sewing machines for ₹42,600; 9 computers for ₹1,86,300; pensions ₹600 a month; the latest home was funded with ₹2,30,000.
  menu: [
    { amount: 600, project: "pensions", icon: "elder", title: { en: "One pension, one month", pa: "ਇੱਕ ਪੈਨਸ਼ਨ, ਇੱਕ ਮਹੀਨਾ" }, text: { en: "What a widow or an elder in need receives each month.", pa: "ਵਿਧਵਾ ਜਾਂ ਲੋੜਵੰਦ ਬਜ਼ੁਰਗ ਨੂੰ ਹਰ ਮਹੀਨੇ ਮਿਲਣ ਵਾਲੀ ਰਕਮ।" } },
    { amount: 4750, project: "skills", icon: "sew", title: { en: "One sewing machine", pa: "ਇੱਕ ਸਿਲਾਈ ਮਸ਼ੀਨ" }, text: { en: "One more seat in the sewing class.", pa: "ਸਿਲਾਈ ਕਲਾਸ ਵਿੱਚ ਇੱਕ ਹੋਰ ਸੀਟ।" } },
    { amount: 7200, project: "pensions", icon: "elder", title: { en: "One pension, one year", pa: "ਇੱਕ ਪੈਨਸ਼ਨ, ਇੱਕ ਸਾਲ" }, text: { en: "Twelve months of pension for one person.", pa: "ਇੱਕ ਵਿਅਕਤੀ ਦੀ ਬਾਰਾਂ ਮਹੀਨੇ ਦੀ ਪੈਨਸ਼ਨ।" } },
    { amount: 20700, project: "skills", icon: "computer", title: { en: "One computer", pa: "ਇੱਕ ਕੰਪਿਊਟਰ" }, text: { en: "One more student learning at a time.", pa: "ਇੱਕੋ ਵੇਲੇ ਇੱਕ ਹੋਰ ਵਿਦਿਆਰਥੀ ਸਿੱਖੇ।" } },
    { amount: 230000, project: "homes", icon: "home", title: { en: "One family home", pa: "ਇੱਕ ਪਰਿਵਾਰ ਦਾ ਘਰ" }, text: { en: "Rebuilds a house for a family that cannot afford to.", pa: "ਉਸ ਪਰਿਵਾਰ ਦਾ ਘਰ ਮੁੜ ਬਣਾਉਂਦਾ ਹੈ ਜੋ ਆਪ ਨਹੀਂ ਬਣਾ ਸਕਦਾ।" } }
  ],

  // Equipment and building work paid for so far (₹16,42,015 in the centre's list), grouped.
  assets: [
    { amount: 536500, title: { en: "Solar power and battery backup", pa: "ਸੋਲਰ ਬਿਜਲੀ ਅਤੇ ਬੈਟਰੀ" } },
    { amount: 352990, title: { en: "Bathrooms, furniture and fitting out rooms", pa: "ਗੁਸਲਖ਼ਾਨੇ, ਫ਼ਰਨੀਚਰ ਅਤੇ ਕਮਰੇ" } },
    { amount: 286300, title: { en: "Computers, a laptop and two smart TVs", pa: "ਕੰਪਿਊਟਰ, ਲੈਪਟਾਪ ਅਤੇ ਦੋ ਸਮਾਰਟ ਟੀਵੀ" } },
    { amount: 164810, title: { en: "Air conditioning for classrooms", pa: "ਕਲਾਸਰੂਮਾਂ ਲਈ ਏ.ਸੀ." } },
    { amount: 76670, title: { en: "Security cameras and lighting", pa: "ਸੁਰੱਖਿਆ ਕੈਮਰੇ ਅਤੇ ਲਾਈਟ" } },
    { amount: 67045, title: { en: "Library and medical entrance (NEET) books", pa: "ਲਾਇਬ੍ਰੇਰੀ ਅਤੇ NEET ਦੀਆਂ ਕਿਤਾਬਾਂ" } },
    { amount: 64475, title: { en: "Service desk, signs, internet and fridge", pa: "ਸੇਵਾ ਡੈਸਕ, ਬੋਰਡ, ਇੰਟਰਨੈੱਟ ਅਤੇ ਫ਼ਰਿੱਜ" } },
    { amount: 50625, title: { en: "Clean drinking water (cooler and RO plant)", pa: "ਪੀਣ ਵਾਲਾ ਸਾਫ਼ ਪਾਣੀ" } },
    { amount: 42600, title: { en: "Nine sewing machines", pa: "ਨੌਂ ਸਿਲਾਈ ਮਸ਼ੀਨਾਂ" } }
  ],

  servicesIntro: { en: "We take no money for our time or service.", pa: "ਅਸੀਂ ਆਪਣੇ ਸਮੇਂ ਜਾਂ ਸੇਵਾ ਦਾ ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਲੈਂਦੇ।" },
  services: [
    { icon: "sew", photo: "assets/media/photos/tailoring-class-2.jpg", title: { en: "Sewing course", pa: "ਸਿਲਾਈ ਕੋਰਸ" }, text: { en: "Nine machines and a certificate at the end. 34 girls and women have finished since May 2026.", pa: "ਨੌਂ ਮਸ਼ੀਨਾਂ ਅਤੇ ਅੰਤ ਵਿੱਚ ਸਰਟੀਫ਼ਿਕੇਟ। ਮਈ 2026 ਤੋਂ 34 ਕੁੜੀਆਂ ਅਤੇ ਔਰਤਾਂ ਨੇ ਕੋਰਸ ਪੂਰਾ ਕੀਤਾ।" } },
    { icon: "computer", photo: "assets/media/photos/computer-certificate.jpg", pos: "50% 48%", title: { en: "Computer course", pa: "ਕੰਪਿਊਟਰ ਕੋਰਸ" }, text: { en: "Basic and diploma courses. 45 students have finished since May 2026.", pa: "ਬੇਸਿਕ ਅਤੇ ਡਿਪਲੋਮਾ ਕੋਰਸ। ਮਈ 2026 ਤੋਂ 45 ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਕੋਰਸ ਪੂਰਾ ਕੀਤਾ।" } },
    { icon: "health", title: { en: "Saturday e-clinic", pa: "ਸ਼ਨੀਵਾਰ ਦੀ ਈ-ਕਲੀਨਿਕ" }, text: { en: "An e-clinic is held at the centre every Saturday.", pa: "ਹਰ ਸ਼ਨੀਵਾਰ ਸੈਂਟਰ ਵਿੱਚ ਈ-ਕਲੀਨਿਕ ਲਗਾਈ ਜਾਂਦੀ ਹੈ।" } },
    { icon: "leaf", title: { en: "Free soil testing", pa: "ਮੁਫ਼ਤ ਮਿੱਟੀ ਜਾਂਚ" }, text: { en: "Farmers get their soil tested free of charge.", pa: "ਕਿਸਾਨਾਂ ਲਈ ਮਿੱਟੀ ਦੀ ਜਾਂਚ ਮੁਫ਼ਤ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।" } },
    { icon: "desk", photo: "assets/photos/centre/csc-640.webp", title: { en: "Government forms", pa: "ਸਰਕਾਰੀ ਫ਼ਾਰਮ" }, text: { en: "For the government fee only. If you cannot pay it, the manager will help.", pa: "ਸਿਰਫ਼ ਸਰਕਾਰੀ ਫ਼ੀਸ 'ਤੇ। ਫ਼ੀਸ ਨਾ ਦੇ ਸਕੋ ਤਾਂ ਮੈਨੇਜਰ ਮਦਦ ਕਰਦਾ ਹੈ।" } },
    { icon: "print", title: { en: "Prints and photos for students", pa: "ਵਿਦਿਆਰਥੀਆਂ ਲਈ ਪ੍ਰਿੰਟ ਅਤੇ ਫ਼ੋਟੋਆਂ" }, text: { en: "School material is printed and passport-size photos are made.", pa: "ਸਕੂਲੀ ਸਮੱਗਰੀ ਦੇ ਪ੍ਰਿੰਟ ਅਤੇ ਪਾਸਪੋਰਟ ਸਾਈਜ਼ ਫ਼ੋਟੋਆਂ।" } },
    { icon: "job", title: { en: "Jobs register, ages 15 to 30", pa: "ਰੋਜ਼ਗਾਰ ਰਜਿਸਟ੍ਰੇਸ਼ਨ, 15 ਤੋਂ 30 ਸਾਲ" }, text: { en: "Young people looking for work can register at the centre.", pa: "ਰੋਜ਼ਗਾਰ ਦੇ ਚਾਹਵਾਨ ਨੌਜਵਾਨ ਸੈਂਟਰ ਵਿੱਚ ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਕਰਵਾ ਸਕਦੇ ਹਨ।" } },
    { icon: "book", photo: "assets/photos/centre/library-2-640.webp", title: { en: "Library and NEET books", pa: "ਲਾਇਬ੍ਰੇਰੀ ਅਤੇ NEET ਕਿਤਾਬਾਂ" }, text: { en: "Books to borrow, including for the medical entrance exam.", pa: "ਪੜ੍ਹਨ ਲਈ ਕਿਤਾਬਾਂ, ਮੈਡੀਕਲ ਦਾਖ਼ਲਾ ਪ੍ਰੀਖਿਆ ਦੀਆਂ ਵੀ।" } },
    { icon: "medal", title: { en: "Competitions", pa: "ਮੁਕਾਬਲੇ" }, text: { en: "Competitions dedicated to the lives of historical figures.", pa: "ਇਤਿਹਾਸਿਕ ਸ਼ਖ਼ਸੀਅਤਾਂ ਦੇ ਜੀਵਨ ਨੂੰ ਸਮਰਪਿਤ ਮੁਕਾਬਲੇ।" } }
  ],

  // RESULTS so far, from the Progress sheet. Update every month.
  impact: [
    { value: "34", label: { en: "girls and women finished the sewing course", pa: "ਕੁੜੀਆਂ ਨੇ ਸਿਲਾਈ ਕੋਰਸ ਪੂਰਾ ਕੀਤਾ" } },
    { value: "45", label: { en: "students finished the computer course", pa: "ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਕੰਪਿਊਟਰ ਕੋਰਸ ਪੂਰਾ ਕੀਤਾ" } },
    { value: "8", label: { en: "homes rebuilt in four villages", pa: "ਘਰ ਚਾਰ ਪਿੰਡਾਂ ਵਿੱਚ ਮੁੜ ਬਣਾਏ" } },
    { value: "35", label: { en: "widows, elders and others paid a pension every month", pa: "ਵਿਧਵਾਵਾਂ, ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਹੋਰ ਲੋੜਵੰਦਾਂ ਨੂੰ ਹਰ ਮਹੀਨੇ ਪੈਨਸ਼ਨ" } }
  ],

  // STORIES AND TESTIMONIALS — add one entry per person, only with their written consent.
  // { name: "First name S.", detail: { en: "Computer course, 2026", pa: "…" }, quote: { en: "Two sentences in their own words.", pa: "…" },
  //   photo: "assets/photos/x.jpg", youtube: "VIDEO_ID", video: "assets/videos/x.mp4", project: "courses" }
  // The five students speak Punjabi; "track" holds the English subtitles.
  // The talk shown large on the front page.
  talk: { video: "assets/media/videos/hall-meeting.mp4", photo: "assets/media/posters/hall-speaker.jpg", track: "assets/media/subtitles/hall-meeting.en.vtt", seconds: 148,
    quote: { en: "You can come here any time and practise. It is completely free of charge.", pa: "ਕਦੇ ਵੀ ਆ ਕੇ ਪ੍ਰੈਕਟਿਸ ਕਰ ਸਕਦੇ ਹੋ। ਬਿਲਕੁਲ ਫ੍ਰੀ ਹੈ।" },
    title: { en: "A talk with the students", pa: "ਵਿਦਿਆਰਥੀਆਂ ਨਾਲ ਗੱਲਬਾਤ" },
    text: { en: "He congratulates the students on finishing their three-month computer course, and asks them to tell other children about the centre.", pa: "ਉਹ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਤਿੰਨ ਮਹੀਨੇ ਦਾ ਕੰਪਿਊਟਰ ਕੋਰਸ ਪੂਰਾ ਕਰਨ ਦੀ ਵਧਾਈ ਦਿੰਦੇ ਹਨ ਅਤੇ ਹੋਰ ਬੱਚਿਆਂ ਨੂੰ ਵੀ ਸੈਂਟਰ ਬਾਰੇ ਦੱਸਣ ਲਈ ਕਹਿੰਦੇ ਹਨ।" },
    alt: { en: "A man in a dark turban and waistcoat stands and speaks to students in the hall", pa: "ਹਾਲ ਵਿੱਚ ਵਿਦਿਆਰਥੀਆਂ ਨਾਲ ਗੱਲ ਕਰਦੇ ਹੋਏ" } },

  stories: [
    { video: "assets/media/videos/testimonial-2.mp4", photo: "assets/media/posters/testimonial-2.jpg", track: "assets/media/subtitles/testimonial-2.en.vtt", seconds: 20, project: "skills", name: { en: "Basic computer course", pa: "ਬੇਸਿਕ ਕੰਪਿਊਟਰ ਕੋਰਸ" } },
    { video: "assets/media/videos/testimonial-5.mp4", photo: "assets/media/posters/testimonial-5.jpg", track: "assets/media/subtitles/testimonial-5.en.vtt", seconds: 16, project: "skills", name: { en: "Computer diploma", pa: "ਕੰਪਿਊਟਰ ਡਿਪਲੋਮਾ" } },
    { video: "assets/media/videos/testimonial-4.mp4", photo: "assets/media/posters/testimonial-4.jpg", track: "assets/media/subtitles/testimonial-4.en.vtt", seconds: 17, project: "skills", name: { en: "Computer diploma", pa: "ਕੰਪਿਊਟਰ ਡਿਪਲੋਮਾ" } },
    { video: "assets/media/videos/testimonial-3.mp4", photo: "assets/media/posters/testimonial-3.jpg", track: "assets/media/subtitles/testimonial-3.en.vtt", seconds: 17, project: "skills", name: { en: "Computer diploma", pa: "ਕੰਪਿਊਟਰ ਡਿਪਲੋਮਾ" } },
    { video: "assets/media/videos/testimonial-1.mp4", photo: "assets/media/posters/testimonial-1.jpg", track: "assets/media/subtitles/testimonial-1.en.vtt", seconds: 19, project: "skills", name: { en: "Computer diploma", pa: "ਕੰਪਿਊਟਰ ਡਿਪਲੋਮਾ" } }
  ],

  about: {
    story: {
      en: [
        "This is the Shampura centre of Mera Pind 360 Foundation. It works on Guru Nanak Dev Ji's principle of service to humanity: villagers pay nothing for the centre's time or service.",
        "The founding family pays the monthly running costs: teachers, pensions, internet and upkeep. Friends of the centre have helped equip it and rebuild homes nearby. It serves everyone, whatever their faith or background."
      ],
      pa: [
        "ਇਹ ਮੇਰਾ ਪਿੰਡ 360 ਫਾਊਂਡੇਸ਼ਨ ਦਾ ਸ਼ਾਮਪੁਰਾ ਸੈਂਟਰ ਹੈ। ਇਹ ਸ੍ਰੀ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਸਿਧਾਂਤ 'ਮਨੁੱਖਤਾ ਦੀ ਸੇਵਾ' ਦੇ ਆਧਾਰ 'ਤੇ ਚੱਲਦਾ ਹੈ: ਪਿੰਡ ਵਾਸੀਆਂ ਤੋਂ ਸੈਂਟਰ ਦੇ ਸਮੇਂ ਜਾਂ ਸੇਵਾ ਦਾ ਕੋਈ ਪੈਸਾ ਨਹੀਂ ਲਿਆ ਜਾਂਦਾ।",
        "ਅਧਿਆਪਕਾਂ, ਪੈਨਸ਼ਨਾਂ, ਇੰਟਰਨੈੱਟ ਅਤੇ ਸਾਂਭ-ਸੰਭਾਲ ਦਾ ਮਹੀਨਾਵਾਰ ਖ਼ਰਚ ਬਾਨੀ ਪਰਿਵਾਰ ਚੁੱਕਦਾ ਹੈ। ਸੈਂਟਰ ਦੇ ਸਨੇਹੀਆਂ ਨੇ ਸਾਜ਼ੋ-ਸਮਾਨ ਅਤੇ ਨੇੜਲੇ ਘਰ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕੀਤੀ ਹੈ। ਇੱਥੇ ਹਰ ਧਰਮ ਅਤੇ ਵਰਗ ਦੇ ਲੋਕਾਂ ਦੀ ਸੇਵਾ ਹੁੰਦੀ ਹੈ।"
      ]
    },
    // The story behind the centre, from the memorial plaque at its entrance. Wording approved by the family, December 2026.
    memorial: {
      title: { en: "In memory of Sardar Sardul Singh Randhawa", pa: "ਸਰਦਾਰ ਸਰਦੂਲ ਸਿੰਘ ਰੰਧਾਵਾ ਦੀ ਯਾਦ ਵਿੱਚ" },
      image: "assets/photos/memorial-plaque.jpg",
      text: {
        en: [
          "Sardar Sardul Singh Randhawa of Shampura retired as a General Manager of Punjab Roadways on 30 April 1988.",
          "On 3 November 1988 he was travelling by bus from Amritsar to Shampura when gunmen stopped the bus near Ajnala and began shooting Hindu passengers. He fought the attackers without regard for his own life. About 20 passengers survived. He was shot and killed protecting them.",
          "On 15 August 2005 the Government of Punjab honoured him with its Certificate of Bravery."
        ],
        pa: [
          "ਸ. ਸਰਦੂਲ ਸਿੰਘ ਰੰਧਾਵਾ 30 ਅਪ੍ਰੈਲ 1988 ਨੂੰ ਪੰਜਾਬ ਰੋਡਵੇਜ਼ ਤੋਂ ਬਤੌਰ ਜਨਰਲ ਮੈਨੇਜਰ ਰਿਟਾਇਰ ਹੋਏ।",
          "3 ਨਵੰਬਰ 1988 ਨੂੰ ਉਹ ਬੱਸ ਵਿੱਚ ਅੰਮ੍ਰਿਤਸਰ ਤੋਂ ਆਪਣੇ ਪਿੰਡ ਸ਼ਾਮਪੁਰਾ ਆ ਰਹੇ ਸਨ। ਅਜਨਾਲਾ ਕੋਲ ਬੱਸ ਨੂੰ ਅੱਤਵਾਦੀਆਂ ਨੇ ਘੇਰ ਲਿਆ ਅਤੇ ਹਿੰਦੂ ਸਵਾਰੀਆਂ ਨੂੰ ਗੋਲੀ ਦਾ ਨਿਸ਼ਾਨਾ ਬਣਾਉਣਾ ਸ਼ੁਰੂ ਕਰ ਦਿੱਤਾ। ਉਹ ਆਪਣੀ ਜਾਨ ਦੀ ਪ੍ਰਵਾਹ ਨਾ ਕਰਦੇ ਹੋਏ ਅੱਤਵਾਦੀਆਂ ਨਾਲ ਗੁੱਥਮਗੁੱਥਾ ਹੋ ਪਏ। ਤਕਰੀਬਨ 20 ਸਵਾਰੀਆਂ ਦੀ ਜਾਨ ਬਚ ਗਈ, ਅਤੇ ਉਹ ਉਨ੍ਹਾਂ ਦੀ ਜਾਨ ਬਚਾਉਂਦੇ ਹੋਏ ਸ਼ਹੀਦ ਹੋ ਗਏ।",
          "15 ਅਗਸਤ 2005 ਨੂੰ ਪੰਜਾਬ ਸਰਕਾਰ ਨੇ ਉਨ੍ਹਾਂ ਨੂੰ 'ਪ੍ਰਮਾਣ ਪੱਤਰ (ਬਹਾਦਰੀ)' ਨਾਲ ਸਨਮਾਨਿਤ ਕੀਤਾ।"
        ]
      },
      source: { en: "Memorial plaque at the centre", pa: "ਸੈਂਟਰ ਵਿੱਚ ਲੱਗੀ ਯਾਦਗਾਰੀ ਤਖ਼ਤੀ" }
    },
    // Village facts shown on the About page. Add only figures you have checked.
    facts: [
      { label: { en: "People", pa: "ਆਬਾਦੀ" }, value: "1,582" },
      { label: { en: "Households", pa: "ਘਰ" }, value: "320" },
      { label: { en: "Literacy", pa: "ਸਾਖਰਤਾ" }, value: "76.7%" },
      { label: { en: "Area", pa: "ਰਕਬਾ" }, value: "535 ha" }
    ],
    factsSource: { en: "Census of India 2011 (village code 028982)", pa: "ਭਾਰਤ ਦੀ ਜਨਗਣਨਾ 2011 (ਪਿੰਡ ਕੋਡ 028982)" }
  },

  // PROPOSED rules for handling money. They are shown on the site as fact, so the committee must
  // formally adopt them, or edit them to what it really does, before launch.
  governance: [
    { en: "Each programme's budget for the year is approved by the committee and published here before we ask for money.", pa: "ਹਰ ਪ੍ਰੋਗਰਾਮ ਦਾ ਸਾਲਾਨਾ ਬਜਟ ਕਮੇਟੀ ਮਨਜ਼ੂਰ ਕਰਦੀ ਹੈ ਅਤੇ ਪੈਸਾ ਮੰਗਣ ਤੋਂ ਪਹਿਲਾਂ ਇੱਥੇ ਜਨਤਕ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।" },
    { en: "Every purchase over ₹10,000 needs three quotations and the approval of two committee members.", pa: "₹10,000 ਤੋਂ ਵੱਧ ਦੀ ਹਰ ਖ਼ਰੀਦ ਲਈ ਤਿੰਨ ਕੁਟੇਸ਼ਨਾਂ ਅਤੇ ਕਮੇਟੀ ਦੇ ਦੋ ਮੈਂਬਰਾਂ ਦੀ ਮਨਜ਼ੂਰੀ ਲਾਜ਼ਮੀ ਹੈ।" },
    { en: "Every gift goes to the organisation's own account or to our partner charity. None goes to a personal account.", pa: "ਸਾਰਾ ਪੈਸਾ ਸੰਸਥਾ ਦੇ ਆਪਣੇ ਬੈਂਕ ਖਾਤੇ ਵਿੱਚ ਆਉਂਦਾ ਹੈ, ਕਦੇ ਵੀ ਕਿਸੇ ਨਿੱਜੀ ਖਾਤੇ ਵਿੱਚ ਨਹੀਂ।" },
    { en: "Cash is taken only against a printed receipt, counted by two people and deposited within seven days.", pa: "ਨਕਦ ਸਿਰਫ਼ ਛਪੀ ਰਸੀਦ ਦੇ ਕੇ ਲਿਆ ਜਾਂਦਾ ਹੈ, ਦੋ ਜਣੇ ਗਿਣਦੇ ਹਨ ਅਤੇ ਸੱਤ ਦਿਨਾਂ ਵਿੱਚ ਬੈਂਕ ਵਿੱਚ ਜਮ੍ਹਾਂ ਹੁੰਦਾ ਹੈ।" },
    { en: "The accounts on this site are updated every month from the bank statement and audited by a chartered accountant every year.", pa: "ਇਸ ਸਾਈਟ 'ਤੇ ਹਿਸਾਬ ਹਰ ਮਹੀਨੇ ਬੈਂਕ ਸਟੇਟਮੈਂਟ ਤੋਂ ਅੱਪਡੇਟ ਹੁੰਦਾ ਹੈ ਅਤੇ ਹਰ ਸਾਲ ਚਾਰਟਰਡ ਅਕਾਊਂਟੈਂਟ ਤੋਂ ਆਡਿਟ ਹੁੰਦਾ ਹੈ।" },
    { en: "If a programme raises more than it needs, the surplus moves to the general fund and the move is published.", pa: "ਜੇ ਕਿਸੇ ਪ੍ਰੋਗਰਾਮ ਲਈ ਲੋੜ ਤੋਂ ਵੱਧ ਪੈਸਾ ਆ ਜਾਵੇ, ਤਾਂ ਬਚਤ ਆਮ ਫ਼ੰਡ ਵਿੱਚ ਜਾਂਦੀ ਹੈ ਅਤੇ ਇਹ ਤਬਦੀਲੀ ਜਨਤਕ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।" }
  ],

  // { role: { en, pa }, name: "", place: "", photo: "" }: add people once they agree. Hidden while empty.
  team: [],

  // Running the centre. Paid by the founding family; public gifts here go wherever they are most needed.
  general: {
    title: { en: "Where it is needed most", pa: "ਜਿੱਥੇ ਸਭ ਤੋਂ ਵੱਧ ਲੋੜ ਹੋਵੇ" },
    summary: { en: "The committee puts it to the programme with the most urgent need.", pa: "ਕਮੇਟੀ ਇਸ ਨੂੰ ਸਭ ਤੋਂ ਜ਼ਰੂਰੀ ਕੰਮ 'ਤੇ ਲਾਉਂਦੀ ਹੈ।" },
    impacts: []
  },

  // PROGRAMMES for the Vaisakhi 2027 campaign. Unit costs are real; the 2027 targets are proposals for the committee to approve.
  projects: [
    { // The monthly running costs, paid by the founding family. Not offered to donors.
      id: "running", hidden: true, status: "ongoing", icon: "general", image: "", category: { en: "", pa: "" },
      title: { en: "Running the centre (family-funded)", pa: "ਸੈਂਟਰ ਚਲਾਉਣਾ (ਪਰਿਵਾਰ ਵੱਲੋਂ)" }, summary: { en: "", pa: "" }, story: { en: [], pa: [] },
      goal: 0, start: "2026-07-01", target: "", budget: [], impacts: [], gatewayUrl: ""
    },
    {
      id: "homes", status: "fundraising", icon: "home", image: "",
      category: { en: "Shelter", pa: "ਘਰ" },
      title: { en: "Four more family homes", pa: "ਚਾਰ ਹੋਰ ਪਰਿਵਾਰਾਂ ਦੇ ਘਰ" },
      summary: { en: "Eight homes are finished in Shampura, Dharmabad, Talwandi Hinduan and Rurewali. The goal is four more by Vaisakhi.", pa: "ਸ਼ਾਮਪੁਰਾ, ਧਰਮਾਬਾਦ, ਤਲਵੰਡੀ ਹਿੰਦੂਆਂ ਅਤੇ ਰੂੜੇਵਾਲੀ ਵਿੱਚ ਅੱਠ ਘਰ ਪੂਰੇ ਹੋ ਚੁੱਕੇ ਹਨ। ਵਿਸਾਖੀ ਤੱਕ ਟੀਚਾ ਚਾਰ ਹੋਰ ਘਰਾਂ ਦਾ ਹੈ।" },
      story: { en: ["Each home is rebuilt for a family that cannot afford to do it. Most of the eight so far were paid for by a single donor or a pair of friends.", "The most recent home was funded with ₹2,30,000. We never publish a family's name or picture without their agreement."],
               pa: ["ਹਰ ਘਰ ਉਸ ਪਰਿਵਾਰ ਲਈ ਮੁੜ ਬਣਾਇਆ ਜਾਂਦਾ ਹੈ ਜੋ ਆਪ ਨਹੀਂ ਬਣਾ ਸਕਦਾ। ਹੁਣ ਤੱਕ ਦੇ ਅੱਠਾਂ ਵਿੱਚੋਂ ਜ਼ਿਆਦਾਤਰ ਇੱਕ ਦਾਨੀ ਜਾਂ ਦੋ ਦੋਸਤਾਂ ਨੇ ਬਣਵਾਏ।", "ਸਭ ਤੋਂ ਤਾਜ਼ਾ ਘਰ ₹2,30,000 ਦੇ ਦਾਨ ਨਾਲ ਬਣਿਆ। ਅਸੀਂ ਕਿਸੇ ਪਰਿਵਾਰ ਦਾ ਨਾਂ ਜਾਂ ਤਸਵੀਰ ਉਨ੍ਹਾਂ ਦੀ ਸਹਿਮਤੀ ਤੋਂ ਬਿਨਾਂ ਨਹੀਂ ਛਾਪਦੇ।"] },
      goal: 920000, start: "2027-01-01", target: "2027-04-14",
      budget: [{ item: { en: "Four homes at ₹2,30,000 each", pa: "ਚਾਰ ਘਰ, ਹਰ ਇੱਕ ₹2,30,000" }, amount: 920000 }],
      impacts: [ { amount: 23000, text: { en: "a tenth of a home", pa: "ਇੱਕ ਘਰ ਦਾ ਦਸਵਾਂ ਹਿੱਸਾ" } }, { amount: 57500, text: { en: "a quarter of a home", pa: "ਇੱਕ ਘਰ ਦਾ ਚੌਥਾ ਹਿੱਸਾ" } }, { amount: 230000, text: { en: "one complete home", pa: "ਇੱਕ ਪੂਰਾ ਘਰ" } } ],
      gatewayUrl: ""
    },
    {
      id: "skills", status: "fundraising", icon: "sew", image: "assets/media/photos/tailoring-class-1.jpg",
      category: { en: "Skills", pa: "ਹੁਨਰ" },
      title: { en: "Twenty more seats in class", pa: "ਕਲਾਸ ਵਿੱਚ ਵੀਹ ਹੋਰ ਸੀਟਾਂ" },
      summary: { en: "Ten more sewing machines and ten more computers. The centre has nine of each today.", pa: "ਦਸ ਹੋਰ ਸਿਲਾਈ ਮਸ਼ੀਨਾਂ ਅਤੇ ਦਸ ਹੋਰ ਕੰਪਿਊਟਰ। ਅੱਜ ਸੈਂਟਰ ਕੋਲ ਨੌਂ-ਨੌਂ ਹਨ।" },
      story: { en: ["Classes began in May 2026. By December, 34 girls and women had finished the sewing course and 45 students had finished the computer course.", "Teachers are already paid for by the family. More machines mean more seats in each class."],
               pa: ["ਕਲਾਸਾਂ ਮਈ 2026 ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਈਆਂ। ਦਸੰਬਰ ਤੱਕ 34 ਕੁੜੀਆਂ ਨੇ ਸਿਲਾਈ ਅਤੇ 45 ਵਿਦਿਆਰਥੀਆਂ ਨੇ ਕੰਪਿਊਟਰ ਕੋਰਸ ਪੂਰਾ ਕੀਤਾ।", "ਅਧਿਆਪਕਾਂ ਦੀ ਤਨਖ਼ਾਹ ਪਹਿਲਾਂ ਹੀ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ। ਹੋਰ ਮਸ਼ੀਨਾਂ ਦਾ ਮਤਲਬ ਹੈ ਹਰ ਕਲਾਸ ਵਿੱਚ ਹੋਰ ਸੀਟਾਂ।"] },
      goal: 254500, start: "2027-01-01", target: "2027-04-14",
      budget: [{ item: { en: "Ten sewing machines at ₹4,750", pa: "ਦਸ ਸਿਲਾਈ ਮਸ਼ੀਨਾਂ, ਹਰ ਇੱਕ ₹4,750" }, amount: 47500 }, { item: { en: "Ten computers at ₹20,700", pa: "ਦਸ ਕੰਪਿਊਟਰ, ਹਰ ਇੱਕ ₹20,700" }, amount: 207000 }],
      impacts: [ { amount: 4750, text: { en: "one sewing machine", pa: "ਇੱਕ ਸਿਲਾਈ ਮਸ਼ੀਨ" } }, { amount: 9500, text: { en: "two sewing machines", pa: "ਦੋ ਸਿਲਾਈ ਮਸ਼ੀਨਾਂ" } }, { amount: 20700, text: { en: "one computer", pa: "ਇੱਕ ਕੰਪਿਊਟਰ" } }, { amount: 47500, text: { en: "all ten sewing machines", pa: "ਸਾਰੀਆਂ ਦਸ ਸਿਲਾਈ ਮਸ਼ੀਨਾਂ" } } ],
      gatewayUrl: ""
    },
    {
      id: "pensions", status: "fundraising", icon: "elder", image: "",
      category: { en: "Care", pa: "ਸੰਭਾਲ" },
      title: { en: "Pensions for 25 more villagers", pa: "25 ਹੋਰ ਪਿੰਡ ਵਾਸੀਆਂ ਲਈ ਪੈਨਸ਼ਨ" },
      summary: { en: "₹600 a month for widows, elders and others in need. The family pays the first 35; your gift adds the next.", pa: "ਵਿਧਵਾਵਾਂ, ਬਜ਼ੁਰਗਾਂ ਅਤੇ ਹੋਰ ਲੋੜਵੰਦਾਂ ਲਈ ₹600 ਮਹੀਨਾ। ਪਹਿਲੇ 35 ਦਾ ਖ਼ਰਚ ਪਰਿਵਾਰ ਦਿੰਦਾ ਹੈ; ਤੁਹਾਡਾ ਦਾਨ ਅਗਲੇ ਜੋੜਦਾ ਹੈ।" },
      story: { en: ["The pension started in July 2026 and has reached 35 people every month since August. It is paid whatever the person's faith.", "A year for one person costs ₹7,200. We don't publish the names of people who receive it."],
               pa: ["ਪੈਨਸ਼ਨ ਜੁਲਾਈ 2026 ਵਿੱਚ ਸ਼ੁਰੂ ਹੋਈ ਅਤੇ ਅਗਸਤ ਤੋਂ ਹਰ ਮਹੀਨੇ 35 ਲੋਕਾਂ ਨੂੰ ਮਿਲ ਰਹੀ ਹੈ। ਇਹ ਹਰ ਧਰਮ ਦੇ ਲੋਕਾਂ ਨੂੰ ਦਿੱਤੀ ਜਾਂਦੀ ਹੈ।", "ਇੱਕ ਵਿਅਕਤੀ ਦਾ ਸਾਲ ਦਾ ਖ਼ਰਚ ₹7,200 ਹੈ। ਅਸੀਂ ਪੈਨਸ਼ਨ ਲੈਣ ਵਾਲਿਆਂ ਦੇ ਨਾਂ ਨਹੀਂ ਛਾਪਦੇ।"] },
      goal: 180000, start: "2027-01-01", target: "2027-04-14",
      budget: [{ item: { en: "25 people, ₹600 a month for 12 months", pa: "25 ਲੋਕ, ₹600 ਮਹੀਨਾ, 12 ਮਹੀਨੇ" }, amount: 180000 }],
      impacts: [ { amount: 600, text: { en: "one person for a month", pa: "ਇੱਕ ਵਿਅਕਤੀ, ਇੱਕ ਮਹੀਨਾ" } }, { amount: 3600, text: { en: "one person for six months", pa: "ਇੱਕ ਵਿਅਕਤੀ, ਛੇ ਮਹੀਨੇ" } }, { amount: 7200, text: { en: "one person for a year", pa: "ਇੱਕ ਵਿਅਕਤੀ, ਇੱਕ ਸਾਲ" } }, { amount: 36000, text: { en: "five people for a year", pa: "ਪੰਜ ਲੋਕ, ਇੱਕ ਸਾਲ" } } ],
      gatewayUrl: ""
    }
  ],

  // News from the centre. media: [{ type: "photo" | "video" | "youtube", src: "...", alt: { en, pa } }]
  updates: [
    {
      date: "2026-12-05", project: "skills",
      title: { en: "Certificates for our students", pa: "ਸਾਡੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਸਰਟੀਫ਼ਿਕੇਟ" },
      text: {
        en: "Students who completed their courses received their certificates at a ceremony in the centre's hall.",
        pa: "ਕੋਰਸ ਪੂਰੇ ਕਰਨ ਵਾਲੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਸੈਂਟਰ ਦੇ ਹਾਲ ਵਿੱਚ ਹੋਏ ਸਮਾਗਮ ਵਿੱਚ ਸਰਟੀਫ਼ਿਕੇਟ ਦਿੱਤੇ ਗਏ।"
      },
      media: [
        { type: "photo", src: "assets/media/photos/certificate-group.jpg", alt: { en: "Students with their certificates outside the centre", pa: "ਸੈਂਟਰ ਦੇ ਬਾਹਰ ਸਰਟੀਫ਼ਿਕੇਟਾਂ ਨਾਲ ਵਿਦਿਆਰਥੀ" } },
        { type: "photo", src: "assets/media/photos/certificate-handover-1.jpg", alt: { en: "A student receives a certificate in the hall", pa: "ਹਾਲ ਵਿੱਚ ਸਰਟੀਫ਼ਿਕੇਟ ਲੈਂਦਾ ਵਿਦਿਆਰਥੀ" } },
        { type: "photo", src: "assets/media/photos/certificate-handover-3.jpg", alt: { en: "The certificate ceremony in the hall", pa: "ਹਾਲ ਵਿੱਚ ਸਰਟੀਫ਼ਿਕੇਟ ਸਮਾਗਮ" } }
      ]
    },
    { date: "2026-11-24", project: "", title: { en: "A test on the life of Guru Nanak Dev Ji", pa: "ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਦੇ ਜੀਵਨ ਬਾਰੇ ਪ੍ਰੀਖਿਆ" }, text: { en: "Children marked the Gurpurab with a written test and prizes.", pa: "ਬੱਚਿਆਂ ਨੇ ਗੁਰਪੁਰਬ ਲਿਖਤੀ ਪ੍ਰੀਖਿਆ ਅਤੇ ਇਨਾਮਾਂ ਨਾਲ ਮਨਾਇਆ।" }, media: [] },
    { date: "2026-10-30", project: "homes", title: { en: "The eighth home is finished", pa: "ਅੱਠਵਾਂ ਘਰ ਪੂਰਾ ਹੋਇਆ" }, text: { en: "A house in Rurewali was rebuilt with one supporter's gift.", pa: "ਰੂੜੇਵਾਲੀ ਵਿੱਚ ਇੱਕ ਸਹਿਯੋਗੀ ਦੇ ਦਾਨ ਨਾਲ ਘਰ ਮੁੜ ਬਣਿਆ।" }, media: [] },
    { date: "2026-08-30", project: "skills", title: { en: "Results day", pa: "ਨਤੀਜਿਆਂ ਦਾ ਦਿਨ" }, text: { en: "Prizes for first, second and third place, and tea for everyone.", pa: "ਪਹਿਲੇ, ਦੂਜੇ ਅਤੇ ਤੀਜੇ ਸਥਾਨ ਲਈ ਇਨਾਮ, ਅਤੇ ਸਾਰਿਆਂ ਲਈ ਚਾਹ।" }, media: [] }
  ],

  // Photos and videos for the gallery: { type: "photo", src: "assets/photos/x.jpg", caption: { en, pa } }
  // or { type: "video", src: "assets/videos/x.mp4", poster: "assets/photos/x.jpg", caption: {…} }
  // or { type: "youtube", id: "VIDEO_ID", caption: {…} }
  gallery: [
    { group: "cert", type: "photo", src: "assets/media/photos/certificate-group.jpg", thumb: "assets/media/photos/certificate-group-480.jpg", caption: { en: "Certificate day outside the centre", pa: "ਸੈਂਟਰ ਦੇ ਬਾਹਰ ਸਰਟੀਫ਼ਿਕੇਟ ਦਿਵਸ" } },
    { group: "class", type: "photo", src: "assets/media/photos/tailoring-class-2.jpg", thumb: "assets/media/photos/tailoring-class-2-480.jpg", caption: { en: "Sewing class at work", pa: "ਸਿਲਾਈ ਕਲਾਸ" } },
    { group: "place", type: "photo", src: "assets/photos/centre/front.webp", thumb: "assets/photos/centre/front-640.webp", caption: { en: "The centre from the drive", pa: "ਰਾਹ ਵੱਲੋਂ ਸੈਂਟਰ" } },
    { group: "video", type: "video", src: "assets/media/videos/childrens-assembly.mp4", poster: "assets/media/posters/childrens-assembly.jpg", track: "assets/media/subtitles/childrens-assembly.en.vtt", seconds: 45, caption: { en: "Children's assembly in the hall", pa: "ਹਾਲ ਵਿੱਚ ਬੱਚਿਆਂ ਦੀ ਸਭਾ" } },
    { group: "cert", type: "photo", src: "assets/media/photos/tailoring-certificates.jpg", thumb: "assets/media/photos/tailoring-certificates-480.jpg", caption: { en: "Sewing students with their certificates", pa: "ਸਰਟੀਫ਼ਿਕੇਟਾਂ ਨਾਲ ਸਿਲਾਈ ਦੀਆਂ ਵਿਦਿਆਰਥਣਾਂ" } },
    { group: "class", type: "photo", src: "assets/media/photos/craft-1.jpg", thumb: "assets/media/photos/craft-1-480.jpg", caption: { en: "Making things from newspaper", pa: "ਅਖ਼ਬਾਰਾਂ ਤੋਂ ਦਸਤਕਾਰੀ" } },
    { group: "place", type: "photo", src: "assets/photos/centre/library-2.webp", thumb: "assets/photos/centre/library-2-640.webp", caption: { en: "The library", pa: "ਲਾਇਬ੍ਰੇਰੀ" } },
    { group: "cert", type: "photo", src: "assets/media/photos/computer-certificate.jpg", thumb: "assets/media/photos/computer-certificate-480.jpg", caption: { en: "A computer student receives a certificate", pa: "ਕੰਪਿਊਟਰ ਕੋਰਸ ਦਾ ਸਰਟੀਫ਼ਿਕੇਟ" } },
    { group: "video", type: "video", src: "assets/media/videos/class.mp4", poster: "assets/media/posters/class.jpg", seconds: 16, caption: { en: "In class", pa: "ਕਲਾਸ ਵਿੱਚ" } },
    { group: "class", type: "photo", src: "assets/media/photos/study-materials-2.jpg", thumb: "assets/media/photos/study-materials-2-480.jpg", caption: { en: "Study material for a student", pa: "ਵਿਦਿਆਰਥਣ ਨੂੰ ਪੜ੍ਹਾਈ ਦੀ ਸਮੱਗਰੀ" } },
    { group: "place", type: "photo", src: "assets/photos/centre/hall.webp", thumb: "assets/photos/centre/hall-640.webp", caption: { en: "The hall", pa: "ਹਾਲ" } },
    { group: "cert", type: "photo", src: "assets/media/photos/certificate-handover-1.jpg", thumb: "assets/media/photos/certificate-handover-1-480.jpg", caption: { en: "A certificate, handed over in the hall", pa: "ਹਾਲ ਵਿੱਚ ਸਰਟੀਫ਼ਿਕੇਟ ਦਿੰਦੇ ਹੋਏ" } },
    { group: "video", type: "video", src: "assets/media/videos/computer-lab-visit.mp4", poster: "assets/media/posters/computer-lab-visit.jpg", seconds: 32, caption: { en: "A visit to the computer room", pa: "ਕੰਪਿਊਟਰ ਰੂਮ ਦਾ ਦੌਰਾ" } },
    { group: "place", type: "photo", src: "assets/photos/centre/csc.webp", thumb: "assets/photos/centre/csc-640.webp", caption: { en: "The service desk", pa: "ਸੇਵਾ ਡੈਸਕ" } },
    { group: "class", type: "photo", src: "assets/media/photos/tailoring-class-1.jpg", thumb: "assets/media/photos/tailoring-class-1-480.jpg", caption: { en: "Cutting and stitching", pa: "ਕਟਾਈ ਅਤੇ ਸਿਲਾਈ" } },
    { group: "class", type: "photo", src: "assets/media/photos/tea-at-centre.jpg", thumb: "assets/media/photos/tea-at-centre-480.jpg", caption: { en: "Tea at the centre", pa: "ਸੈਂਟਰ ਵਿੱਚ ਚਾਹ" } },
    { group: "place", type: "photo", src: "assets/photos/centre/pavilion.webp", thumb: "assets/photos/centre/pavilion-640.webp", caption: { en: "The pavilion", pa: "ਛਤਰੀ" } },
    { group: "class", type: "photo", src: "assets/media/photos/study-materials-4.jpg", thumb: "assets/media/photos/study-materials-4-480.jpg", caption: { en: "Study material for a student", pa: "ਵਿਦਿਆਰਥਣ ਨੂੰ ਪੜ੍ਹਾਈ ਦੀ ਸਮੱਗਰੀ" } },
    { group: "class", type: "photo", src: "assets/media/photos/team-visit-1.jpg", thumb: "assets/media/photos/team-visit-1-480.jpg", caption: { en: "Visitors in the hall", pa: "ਹਾਲ ਵਿੱਚ ਆਏ ਮਹਿਮਾਨ" } },
    { group: "place", type: "photo", src: "assets/photos/centre/drive.webp", thumb: "assets/photos/centre/drive-640.webp", caption: { en: "The drive to the gate", pa: "ਗੇਟ ਵੱਲ ਜਾਂਦਾ ਰਾਹ" } },
    { group: "video", type: "video", src: "assets/media/videos/talk-outside.mp4", poster: "assets/media/posters/talk-outside.jpg", silent: true, seconds: 15, caption: { en: "Students talking outside the entrance", pa: "ਦਰਵਾਜ਼ੇ ਦੇ ਬਾਹਰ ਗੱਲਬਾਤ ਕਰਦੇ ਵਿਦਿਆਰਥੀ" } },
    { group: "video", type: "video", src: "assets/media/videos/meeting-at-centre.mp4", poster: "assets/media/posters/meeting-at-centre.jpg", silent: true, seconds: 202, caption: { en: "A meeting in the hall", pa: "ਹਾਲ ਵਿੱਚ ਮੀਟਿੰਗ" } },
    { group: "class", type: "photo", src: "assets/media/photos/school-welcome.jpg", thumb: "assets/media/photos/school-welcome-480.jpg", caption: { en: "At a local school", pa: "ਇਲਾਕੇ ਦੇ ਇੱਕ ਸਕੂਲ ਵਿੱਚ" } },
    { group: "place", type: "photo", src: "assets/photos/centre/lawn.webp", thumb: "assets/photos/centre/lawn-640.webp", caption: { en: "The lawn", pa: "ਲਾਅਨ" } },
    { group: "video", type: "video", src: "assets/media/videos/hall-meeting.mp4", poster: "assets/media/posters/hall-meeting.jpg", track: "assets/media/subtitles/hall-meeting.en.vtt", seconds: 148, caption: { en: "Talking to students", pa: "ਵਿਦਿਆਰਥੀਆਂ ਨਾਲ ਗੱਲਬਾਤ" } },
    { group: "place", type: "photo", src: "assets/photos/memorial-plaque.jpg", caption: { en: "Memorial plaque to Sardar Sardul Singh Randhawa at the centre", pa: "ਸੈਂਟਰ ਵਿੱਚ ਸਰਦਾਰ ਸਰਦੂਲ ਸਿੰਘ ਰੰਧਾਵਾ ਦੀ ਯਾਦਗਾਰੀ ਤਖ਼ਤੀ" } }
  ],

  // Public documents: audited accounts, certificates, meeting minutes. url "" shows "to be published".
  documents: [],

  // LEDGERS. donations: date, name ("" = anonymous), place, country (2 letters), amount in ₹, project, mode,
  //   and optionally currency + original for gifts made in another currency.
  // expenses: date, project, type, cat (staff | pensions | supplies | upkeep | events | internet | fees), item, amount, bill.
  donations: [
    {"date": "2026-07-01", "name": "Randhawa family (founders)", "place": "", "country": "", "amount": 97000, "project": "running", "mode": ""},
    {"date": "2026-08-01", "name": "Randhawa family (founders)", "place": "", "country": "", "amount": 90000, "project": "running", "mode": ""},
    {"date": "2026-09-01", "name": "Randhawa family (founders)", "place": "", "country": "", "amount": 90000, "project": "running", "mode": ""},
    {"date": "2026-10-01", "name": "Randhawa family (founders)", "place": "", "country": "", "amount": 90000, "project": "running", "mode": ""},
    {"date": "2026-11-01", "name": "Randhawa family (founders)", "place": "", "country": "", "amount": 90000, "project": "running", "mode": ""},
    {"date": "2026-12-01", "name": "Randhawa family (founders)", "place": "", "country": "", "amount": 90000, "project": "running", "mode": ""}
  ],

  expenses: [
    {"date": "2026-07-01", "project": "running", "type": "project", "cat": "pensions", "item": {"en": "Monthly pensions, first month", "pa": ""}, "vendor": "", "amount": 11400, "mode": "", "bill": ""},
    {"date": "2026-07-01", "project": "running", "type": "project", "cat": "staff", "item": {"en": "Staff and teachers", "pa": ""}, "vendor": "", "amount": 28000, "mode": "", "bill": ""},
    {"date": "2026-07-01", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Stationery", "pa": ""}, "vendor": "", "amount": 5195, "mode": "", "bill": ""},
    {"date": "2026-07-01", "project": "running", "type": "project", "cat": "internet", "item": {"en": "Wi-Fi, 3 months", "pa": ""}, "vendor": "", "amount": 3333, "mode": "", "bill": ""},
    {"date": "2026-07-01", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Milk for tea, June", "pa": ""}, "vendor": "", "amount": 1540, "mode": "", "bill": ""},
    {"date": "2026-07-03", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Tea, sugar and biscuits", "pa": ""}, "vendor": "", "amount": 370, "mode": "", "bill": ""},
    {"date": "2026-07-08", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Accession Register", "pa": ""}, "vendor": "", "amount": 450, "mode": "", "bill": ""},
    {"date": "2026-07-14", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Water filter", "pa": ""}, "vendor": "", "amount": 450, "mode": "", "bill": ""},
    {"date": "2026-07-15", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Envelopes for passport photos", "pa": ""}, "vendor": "", "amount": 50, "mode": "", "bill": ""},
    {"date": "2026-07-15", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Batteries", "pa": ""}, "vendor": "", "amount": 50, "mode": "", "bill": ""},
    {"date": "2026-07-24", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Large envelopes", "pa": ""}, "vendor": "", "amount": 100, "mode": "", "bill": ""},
    {"date": "2026-07-25", "project": "running", "type": "project", "cat": "internet", "item": {"en": "Speed post, sewing course forms", "pa": ""}, "vendor": "", "amount": 69, "mode": "", "bill": ""},
    {"date": "2026-07-30", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Notice board", "pa": ""}, "vendor": "", "amount": 2250, "mode": "", "bill": ""},
    {"date": "2026-07-31", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Opening the charitable trust bank account", "pa": ""}, "vendor": "", "amount": 2000, "mode": "", "bill": ""},
    {"date": "2026-07-31", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Rubber stamp", "pa": ""}, "vendor": "", "amount": 250, "mode": "", "bill": ""},
    {"date": "2026-07-31", "project": "running", "type": "project", "cat": "events", "item": {"en": "Tea party, sewing course", "pa": ""}, "vendor": "", "amount": 1310, "mode": "", "bill": ""},
    {"date": "2026-08-01", "project": "running", "type": "project", "cat": "staff", "item": {"en": "Staff and teachers", "pa": ""}, "vendor": "", "amount": 32000, "mode": "", "bill": ""},
    {"date": "2026-08-01", "project": "running", "type": "project", "cat": "pensions", "item": {"en": "Monthly pensions (35 people)", "pa": ""}, "vendor": "", "amount": 21000, "mode": "", "bill": ""},
    {"date": "2026-08-01", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Milk for tea, July", "pa": ""}, "vendor": "", "amount": 1680, "mode": "", "bill": ""},
    {"date": "2026-08-02", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Stationery", "pa": ""}, "vendor": "", "amount": 1400, "mode": "", "bill": ""},
    {"date": "2026-08-04", "project": "running", "type": "project", "cat": "internet", "item": {"en": "Internet dongle", "pa": ""}, "vendor": "", "amount": 250, "mode": "", "bill": ""},
    {"date": "2026-08-04", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Batteries", "pa": ""}, "vendor": "", "amount": 50, "mode": "", "bill": ""},
    {"date": "2026-08-08", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Brooms", "pa": ""}, "vendor": "", "amount": 360, "mode": "", "bill": ""},
    {"date": "2026-08-09", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Framed photo, Golden Temple", "pa": ""}, "vendor": "", "amount": 2100, "mode": "", "bill": ""},
    {"date": "2026-08-09", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Flower pots", "pa": ""}, "vendor": "", "amount": 1200, "mode": "", "bill": ""},
    {"date": "2026-08-09", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Wall clock", "pa": ""}, "vendor": "", "amount": 450, "mode": "", "bill": ""},
    {"date": "2026-08-09", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Stationery", "pa": ""}, "vendor": "", "amount": 1480, "mode": "", "bill": ""},
    {"date": "2026-08-10", "project": "running", "type": "project", "cat": "events", "item": {"en": "Tea and sugar", "pa": ""}, "vendor": "", "amount": 280, "mode": "", "bill": ""},
    {"date": "2026-08-10", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Cleaning supplies and biscuits", "pa": ""}, "vendor": "", "amount": 168, "mode": "", "bill": ""},
    {"date": "2026-08-10", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Wireless Microphone", "pa": ""}, "vendor": "", "amount": 1006, "mode": "", "bill": ""},
    {"date": "2026-08-10", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Web Camera", "pa": ""}, "vendor": "", "amount": 730, "mode": "", "bill": ""},
    {"date": "2026-08-10", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Keyboard batteries", "pa": ""}, "vendor": "", "amount": 40, "mode": "", "bill": ""},
    {"date": "2026-08-14", "project": "running", "type": "project", "cat": "events", "item": {"en": "Mementos, Independence Day", "pa": ""}, "vendor": "", "amount": 1100, "mode": "", "bill": ""},
    {"date": "2026-08-14", "project": "running", "type": "project", "cat": "events", "item": {"en": "Decorations, Independence Day", "pa": ""}, "vendor": "", "amount": 1050, "mode": "", "bill": ""},
    {"date": "2026-08-14", "project": "running", "type": "project", "cat": "events", "item": {"en": "Tea and snacks", "pa": ""}, "vendor": "", "amount": 800, "mode": "", "bill": ""},
    {"date": "2026-08-30", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Electric board, service desk", "pa": ""}, "vendor": "", "amount": 410, "mode": "", "bill": ""},
    {"date": "2026-08-30", "project": "running", "type": "project", "cat": "events", "item": {"en": "Prizes, results day", "pa": ""}, "vendor": "", "amount": 800, "mode": "", "bill": ""},
    {"date": "2026-08-30", "project": "running", "type": "project", "cat": "events", "item": {"en": "Tea and snacks", "pa": ""}, "vendor": "", "amount": 900, "mode": "", "bill": ""},
    {"date": "2026-09-01", "project": "running", "type": "project", "cat": "staff", "item": {"en": "Staff and teachers", "pa": ""}, "vendor": "", "amount": 32000, "mode": "", "bill": ""},
    {"date": "2026-09-01", "project": "running", "type": "project", "cat": "pensions", "item": {"en": "Monthly pensions (35 people)", "pa": ""}, "vendor": "", "amount": 21000, "mode": "", "bill": ""},
    {"date": "2026-09-01", "project": "running", "type": "project", "cat": "internet", "item": {"en": "Speed post", "pa": ""}, "vendor": "", "amount": 69, "mode": "", "bill": ""},
    {"date": "2026-09-02", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Milk for tea, August", "pa": ""}, "vendor": "", "amount": 1645, "mode": "", "bill": ""},
    {"date": "2026-09-04", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Stationery", "pa": ""}, "vendor": "", "amount": 3420, "mode": "", "bill": ""},
    {"date": "2026-09-04", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Remote Bell", "pa": ""}, "vendor": "", "amount": 700, "mode": "", "bill": ""},
    {"date": "2026-09-05", "project": "running", "type": "project", "cat": "events", "item": {"en": "Teachers' Day gifts", "pa": ""}, "vendor": "", "amount": 2000, "mode": "", "bill": ""},
    {"date": "2026-09-05", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "TV wiring, computer room", "pa": ""}, "vendor": "", "amount": 900, "mode": "", "bill": ""},
    {"date": "2026-09-07", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Tea, sugar and sundries", "pa": ""}, "vendor": "", "amount": 355, "mode": "", "bill": ""},
    {"date": "2026-09-08", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Sewing machine repair", "pa": ""}, "vendor": "", "amount": 500, "mode": "", "bill": ""},
    {"date": "2026-09-22", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Printer ink", "pa": ""}, "vendor": "", "amount": 700, "mode": "", "bill": ""},
    {"date": "2026-09-26", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Water filter", "pa": ""}, "vendor": "", "amount": 750, "mode": "", "bill": ""},
    {"date": "2026-09-28", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Soap and cleaning supplies", "pa": ""}, "vendor": "", "amount": 180, "mode": "", "bill": ""},
    {"date": "2026-10-01", "project": "running", "type": "project", "cat": "staff", "item": {"en": "Staff and teachers", "pa": ""}, "vendor": "", "amount": 34000, "mode": "", "bill": ""},
    {"date": "2026-10-01", "project": "running", "type": "project", "cat": "pensions", "item": {"en": "Monthly pensions (35 people)", "pa": ""}, "vendor": "", "amount": 21000, "mode": "", "bill": ""},
    {"date": "2026-10-01", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Milk for tea, September", "pa": ""}, "vendor": "", "amount": 1480, "mode": "", "bill": ""},
    {"date": "2026-10-07", "project": "running", "type": "project", "cat": "internet", "item": {"en": "Wi-Fi, 15 months", "pa": ""}, "vendor": "", "amount": 10000, "mode": "", "bill": ""},
    {"date": "2026-10-07", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "HDMI cable, computer room", "pa": ""}, "vendor": "", "amount": 250, "mode": "", "bill": ""},
    {"date": "2026-10-07", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Printer ink, 5 bottles", "pa": ""}, "vendor": "", "amount": 2500, "mode": "", "bill": ""},
    {"date": "2026-10-17", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Photo paper", "pa": ""}, "vendor": "", "amount": 280, "mode": "", "bill": ""},
    {"date": "2026-10-17", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Light switch", "pa": ""}, "vendor": "", "amount": 200, "mode": "", "bill": ""},
    {"date": "2026-10-19", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Tea, sugar and sundries", "pa": ""}, "vendor": "", "amount": 320, "mode": "", "bill": ""},
    {"date": "2026-10-20", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Batteries", "pa": ""}, "vendor": "", "amount": 60, "mode": "", "bill": ""},
    {"date": "2026-11-01", "project": "running", "type": "project", "cat": "staff", "item": {"en": "Staff and teachers", "pa": ""}, "vendor": "", "amount": 34000, "mode": "", "bill": ""},
    {"date": "2026-11-01", "project": "running", "type": "project", "cat": "pensions", "item": {"en": "Monthly pensions (35 people)", "pa": ""}, "vendor": "", "amount": 21000, "mode": "", "bill": ""},
    {"date": "2026-11-01", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Milk for tea, October", "pa": ""}, "vendor": "", "amount": 1680, "mode": "", "bill": ""},
    {"date": "2026-11-07", "project": "running", "type": "project", "cat": "events", "item": {"en": "Tea party, sewing course", "pa": ""}, "vendor": "", "amount": 1220, "mode": "", "bill": ""},
    {"date": "2026-11-07", "project": "running", "type": "project", "cat": "events", "item": {"en": "Diwali lights", "pa": ""}, "vendor": "", "amount": 1200, "mode": "", "bill": ""},
    {"date": "2026-11-14", "project": "running", "type": "project", "cat": "events", "item": {"en": "Mementos", "pa": ""}, "vendor": "", "amount": 500, "mode": "", "bill": ""},
    {"date": "2026-11-14", "project": "running", "type": "project", "cat": "internet", "item": {"en": "Speed post", "pa": ""}, "vendor": "", "amount": 70, "mode": "", "bill": ""},
    {"date": "2026-11-14", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Stationery", "pa": ""}, "vendor": "", "amount": 250, "mode": "", "bill": ""},
    {"date": "2026-11-23", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Signboard for the centre", "pa": ""}, "vendor": "", "amount": 5915, "mode": "", "bill": ""},
    {"date": "2026-11-24", "project": "running", "type": "project", "cat": "events", "item": {"en": "Prizes, Guru Nanak Dev Ji Gurpurab test", "pa": ""}, "vendor": "", "amount": 1600, "mode": "", "bill": ""},
    {"date": "2026-11-30", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Banner with stand", "pa": ""}, "vendor": "", "amount": 3500, "mode": "", "bill": ""},
    {"date": "2026-12-01", "project": "running", "type": "project", "cat": "staff", "item": {"en": "Staff and teachers", "pa": ""}, "vendor": "", "amount": 25500, "mode": "", "bill": ""},
    {"date": "2026-12-01", "project": "running", "type": "project", "cat": "pensions", "item": {"en": "Monthly pensions (35 people)", "pa": ""}, "vendor": "", "amount": 21000, "mode": "", "bill": ""},
    {"date": "2026-12-03", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Milk for tea, November", "pa": ""}, "vendor": "", "amount": 1980, "mode": "", "bill": ""},
    {"date": "2026-12-04", "project": "running", "type": "project", "cat": "upkeep", "item": {"en": "Signboard stand", "pa": ""}, "vendor": "", "amount": 1020, "mode": "", "bill": ""},
    {"date": "2026-12-05", "project": "running", "type": "project", "cat": "events", "item": {"en": "Tea party and prizes, computer course", "pa": ""}, "vendor": "", "amount": 1070, "mode": "", "bill": ""},
    {"date": "2026-12-08", "project": "running", "type": "project", "cat": "supplies", "item": {"en": "Stationery", "pa": ""}, "vendor": "", "amount": 650, "mode": "", "bill": ""},
    {"date": "2026-12-12", "project": "running", "type": "project", "cat": "events", "item": {"en": "Travel to the annual meeting", "pa": ""}, "vendor": "", "amount": 2600, "mode": "", "bill": ""}
  ],

  allocations: []
};
