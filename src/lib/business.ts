export const BUSINESS = {
  name: "Perth Elite Cleaning",
  tagline: "Reliable Cleaning. Professional Results.",
  phone: "07840 996584",
  phoneTel: "+447840996584",
  email: "info_perthelitecleaning@scotlandmail.com",
  area: "Perth & Kinross",
  region: "Scotland",
};

export type Service = {
  slug: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: string;
  image: string;
  bullets: string[];
  seoTitle: string;
  seoDesc: string;
};

import imgAirbnb from "@/assets/svc-airbnb.jpg";
import imgHoliday from "@/assets/svc-holiday-let.jpg";
import imgOffice from "@/assets/svc-office.jpg";
import imgEndTenancy from "@/assets/svc-end-tenancy.jpg";
import imgAfterBuilders from "@/assets/svc-after-builders.jpg";
import imgCarpet from "@/assets/svc-carpet.jpg";

export const SERVICES: Service[] = [
  {
    slug: "airbnb-cleaning",
    title: "Airbnb & Lodge Cleaning",
    shortDesc:
      "Guest-ready turnovers for Airbnb hosts and lodge owners across Perth & Kinross — fresh linen, spotless bathrooms, five-star presentation every time.",
    longDesc:
      "We specialise in five-star Airbnb and lodge turnovers across Perth & Kinross. Every clean is treated like a hotel changeover — fresh linen, sparkling kitchens and bathrooms, restocked essentials, and a final walk-through so guests arrive to a flawless space. We work to tight check-out / check-in windows and report any damage with photographs so hosts can act on it fast.",
    icon: "🏠",
    image: imgAirbnb,
    bullets: [
      "Same-day turnovers between bookings",
      "Fresh linen and towel changes",
      "Restock of toiletries, tea, coffee and essentials",
      "Detailed inspection with photo reports",
      "Discreet, vetted cleaning team",
    ],
    seoTitle: "Airbnb & Lodge Cleaning Perth | Perth Elite Cleaning",
    seoDesc:
      "Five-star Airbnb and lodge cleaning across Perth & Kinross. Reliable same-day turnovers, fresh linen and restocking. Free quote — get in touch today.",
  },
  {
    slug: "holiday-let-cleaning",
    title: "Holiday Let Turnover Cleaning",
    shortDesc:
      "Fast same-day changeovers between bookings. Reliable, repeatable cleans that keep your reviews glowing and your calendar full.",
    longDesc:
      "Holiday-let owners across Perthshire trust us with their changeover days. We deliver consistent, repeatable cleans on a tight schedule so back-to-back bookings are never a problem. From cottages to lodges, every clean follows the same checklist, with photo proof and damage reports on request.",
    icon: "🔄",
    image: imgHoliday,
    bullets: [
      "Tight check-out / check-in window turnovers",
      "Consistent checklist on every visit",
      "Linen laundering and bed making",
      "Light maintenance flagged before the next guest arrives",
      "Regular weekly or seasonal contracts",
    ],
    seoTitle: "Holiday Let Cleaning Perth & Kinross | Perth Elite Cleaning",
    seoDesc:
      "Reliable holiday-let turnover cleaning across Perth, Kinross and Perthshire. Same-day changeovers, linen service and photo reports. Free quote today.",
  },
  {
    slug: "office-cleaning",
    title: "Offices & Commercial Cleaning",
    shortDesc:
      "Daily, weekly or monthly office cleaning for Perth businesses. Discreet, vetted cleaners who leave your workspace immaculate.",
    longDesc:
      "We provide scheduled office and commercial cleaning across Perth — daily, weekly, fortnightly or monthly. Our team works around your business hours, including early-morning and evening slots, so your workspace is always presentable for staff and visitors. Fully insured and DBS-aware.",
    icon: "🏢",
    image: imgOffice,
    bullets: [
      "Flexible daily, weekly or monthly contracts",
      "Out-of-hours, evening and early-morning slots",
      "Desks, kitchens, washrooms and communal areas",
      "Eco-friendly products on request",
      "Vetted, fully insured cleaning team",
    ],
    seoTitle: "Office & Commercial Cleaning Perth | Perth Elite Cleaning",
    seoDesc:
      "Trusted office and commercial cleaning in Perth. Daily, weekly or monthly contracts, evening slots and a fully insured team. Get a free quote today.",
  },
  {
    slug: "end-of-tenancy-cleaning",
    title: "End of Tenancy Cleaning",
    shortDesc:
      "Deposit-back deep cleans for tenants, landlords and letting agents. Detailed checklist, oven and appliance clean included.",
    longDesc:
      "Our end-of-tenancy deep cleans are designed to protect deposits and satisfy landlords and letting agents. We follow a detailed inventory-style checklist covering every room, oven and appliance interiors, skirting boards, light fittings and inside cupboards — so the property is handed back in immaculate condition.",
    icon: "🏡",
    image: imgEndTenancy,
    bullets: [
      "Deposit-back guarantee mindset",
      "Oven, hob, extractor and appliance interiors",
      "Inside cupboards, drawers and wardrobes",
      "Skirting boards, light fittings and switches",
      "Carpet refresh available as add-on",
    ],
    seoTitle: "End of Tenancy Cleaning Perth | Perth Elite Cleaning",
    seoDesc:
      "Deposit-back end of tenancy cleaning across Perth & Kinross. Oven, appliances and full property deep clean. Trusted by landlords and tenants alike.",
  },
  {
    slug: "after-builders-cleaning",
    title: "After Builders Cleaning",
    shortDesc:
      "Post-construction dust, paint and debris removal. We restore the finish on new builds, renovations and extensions across Perthshire.",
    longDesc:
      "After-builders cleans bring new builds, renovations and extensions back to a move-in-ready finish. We remove fine construction dust from every surface, clean paint and plaster splashes off floors and glass, and polish fittings so the finished work is shown at its best.",
    icon: "🔨",
    image: imgAfterBuilders,
    bullets: [
      "Fine construction dust removal",
      "Paint, plaster and adhesive residue clean-off",
      "Windows, frames and internal glass",
      "Floor washing, vacuuming and polishing",
      "Final move-in-ready presentation",
    ],
    seoTitle: "After Builders Cleaning Perthshire | Perth Elite Cleaning",
    seoDesc:
      "Post-construction cleaning across Perth & Kinross. Dust, paint and debris removed from new builds, renovations and extensions. Free quote today.",
  },
  {
    slug: "carpet-cleaning",
    title: "Carpet Refresh & Deep Cleaning",
    shortDesc:
      "Stain treatment, deep extraction and refresh for carpets, rugs and upholstery — bringing tired rooms back to life.",
    longDesc:
      "Our carpet refresh and deep cleaning service lifts ingrained dirt and treats stains so carpets, rugs and upholstery look and feel fresh again. Perfect as a standalone treatment or as an add-on to an end-of-tenancy or holiday-let clean.",
    icon: "🧽",
    image: imgCarpet,
    bullets: [
      "Stain pre-treatment and spot work",
      "Deep extraction clean for carpets and rugs",
      "Upholstery refresh on sofas and armchairs",
      "Pet-friendly and odour-neutralising options",
      "Combine with end-of-tenancy or turnover cleans",
    ],
    seoTitle: "Carpet & Upholstery Cleaning Perth | Perth Elite Cleaning",
    seoDesc:
      "Deep carpet and upholstery cleaning across Perth & Kinross. Stain removal, extraction and refresh for carpets, rugs and sofas. Free quote today.",
  },
];

export type Area = {
  slug: string;
  name: string;
  blurb: string;
  description: string;
};

export const AREAS: Area[] = [
  { slug: "perth", name: "Perth", blurb: "Cleaning across Perth city — homes, offices and short-lets.", description: "As Perth-based cleaners, we cover every postcode across the city — from the West End and Craigie to Bridgend and Letham. We handle Airbnb turnovers near the city centre, office contracts along Tay Street, and end-of-tenancy cleans across PH1 and PH2." },
  { slug: "scone", name: "Scone", blurb: "Reliable cleans for Scone homes, lets and businesses.", description: "We clean throughout Scone and New Scone, from family homes near Scone Palace to holiday lets and Airbnb properties. Same-day turnovers and regular contracts available." },
  { slug: "bridge-of-earn", name: "Bridge of Earn", blurb: "Trusted cleaning across Bridge of Earn and Kintillo.", description: "Bridge of Earn, Kintillo and the surrounding villages — we cover them all with Airbnb turnovers, end-of-tenancy deep cleans and recurring household visits." },
  { slug: "almondbank", name: "Almondbank", blurb: "Local cleaners serving Almondbank and the Almond Valley.", description: "From Almondbank cottages to lodges in the Almond Valley, our team delivers consistent, high-standard cleans for residents and holiday-let owners alike." },
  { slug: "methven", name: "Methven", blurb: "Cleaning for Methven homes, lodges and lets.", description: "We serve Methven and the surrounding rural properties — including lodges and self-catering cottages — with reliable turnover and deep-clean services." },
  { slug: "stanley", name: "Stanley", blurb: "Professional cleans across Stanley and the Tay Valley.", description: "Stanley's mix of period homes, riverside lodges and short-lets is a great fit for our turnover and deep-clean services. We cover the village and surrounding hamlets." },
  { slug: "bankfoot", name: "Bankfoot", blurb: "Friendly, dependable cleaners in Bankfoot.", description: "We provide household, end-of-tenancy and holiday-let cleaning across Bankfoot and the A9 villages — fully insured and locally based." },
  { slug: "auchterarder", name: "Auchterarder", blurb: "Premium cleaning across Auchterarder and Gleneagles.", description: "Auchterarder and the Gleneagles area — including high-end holiday lets and private homes — receive the same five-star turnover standard we're known for in Perth." },
  { slug: "crieff", name: "Crieff", blurb: "Five-star cleans for Crieff cottages, lodges and homes.", description: "We cover Crieff, Comrie and the wider Strathearn area. Our holiday-let turnovers and end-of-tenancy cleans are trusted by hosts across PH7." },
  { slug: "blairgowrie", name: "Blairgowrie", blurb: "Cleaning across Blairgowrie and Rattray.", description: "Blairgowrie, Rattray and the surrounding villages — a strong holiday-let market we serve with same-day turnovers, linen service and photo reports." },
  { slug: "coupar-angus", name: "Coupar Angus", blurb: "Reliable cleans in Coupar Angus and Meigle.", description: "We cover Coupar Angus, Meigle and nearby villages with regular household contracts, end-of-tenancy work and short-let turnovers." },
  { slug: "kinross", name: "Kinross", blurb: "Trusted cleaning across Kinross and Loch Leven.", description: "Kinross and the Loch Leven area — including Milnathort and Crook of Devon — are covered for Airbnb turnovers, household cleaning and office contracts." },
];

export const FAQS = [
  {
    q: "Do you offer free quotes?",
    a: "Yes — every clean starts with a free, no-obligation quote. Message or call us with the property type, size and what you need cleaned and we'll come back the same day.",
  },
  {
    q: "Are you fully insured?",
    a: "Absolutely. Perth Elite Cleaning is fully insured for residential, commercial and holiday-let work across Perth & Kinross.",
  },
  {
    q: "Do you handle same-day Airbnb turnovers?",
    a: "Yes. Holiday-let turnovers are our specialty. We work to tight check-out / check-in windows, restock essentials and report any issues with photos.",
  },
  {
    q: "Can I book a one-off clean or do I need a contract?",
    a: "Both work. We handle one-off deep cleans, end-of-tenancy and after-builders jobs, as well as regular weekly or monthly contracts for offices and lets.",
  },
  {
    q: "Which areas do you cover?",
    a: "We cover Perth, Kinross and the surrounding villages including Scone, Crieff, Auchterarder, Blairgowrie, Stanley and more.",
  },
];
