export type LoanCategory = "retail" | "corporate";

export interface LoanProduct {
  id: string;
  slug: string;
  category: LoanCategory;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
  overview: string[];
  idealFor: string;
  amountRange: string;
  tenureRange: string;
  rateFrom: string;
  rateNote: string;
  highlights: string[];
  benefits: string[];
  eligibility: string[];
  documents: string[];
  icon:
    | "user"
    | "briefcase"
    | "home"
    | "landmark"
    | "car"
    | "building"
    | "shield"
    | "trending"
    | "globe"
    | "layers"
    | "wrench";
  preset: {
    amount: number;
    rate: number;
    tenureYears: number;
    minAmount: number;
    maxAmount: number;
    step: number;
  };
}

export interface OfficeLocation {
  id: string;
  city: string;
  label: string;
  addressLines: string[];
  landmark?: string;
  mapQuery: string;
  note?: string;
}

export const SITE_URL = "https://www.click4loans.in";

export const CONTACT = {
  brand: "CLICK4LOANS",
  subtitle: "Your Loan Strategist",
  motto: "my loans...my choice",
  tagline: "Understanding Businesses. Connecting Opportunities. Building Growth.",
  supermarketLine: "Your One-Stop Financial Supermarket",
  bankLinkLine: "Think of a Bank, Already we have a Link.",
  phoneDisplay: "+91 98400 12399",
  phoneHref: "tel:+919840012399",
  email: "sales@click4loans.in",
  emailHref: "mailto:sales@click4loans.in",
  websiteDisplay: "www.click4loans.in",
};

export const FOUNDER = {
  name: "Lion R. Panchatcharam",
  role: "Founder & Loan Strategist",
  experienceYears: "30+",
  experienceLabel: "Three Decades of Financial Expertise",
  lendersCount: "150+",
  quote:
    "Forget the legwork—we streamline the process so you don't have to visit every bank or dial every number. One call is all it takes.",
  bio: "Backed by a network of 150+ trusted lenders and corporates, Lion R. Panchatcharam brings three decades of hands-on financial expertise to simplify loan structuring and deliver straightforward, trusted guidance for individuals, SMEs, and enterprises.",
};

export const CREDIBILITY_STATS = [
  {
    value: "30+",
    label: "Years of Financial Expertise",
    detail: "Three decades guiding borrowers",
  },
  { value: "150+", label: "Trusted Lenders & Corporates", detail: "Banks, NBFCs & institutions" },
  { value: "11", label: "Loan & Capital Solutions", detail: "Retail, trade & corporate finance" },
  { value: "1", label: "Loanspot Office", detail: "Anna Nagar, Chennai" },
];

export const OFFICE_LOCATIONS: OfficeLocation[] = [
  {
    id: "chennai",
    city: "Chennai",
    label: "Head Office — Anna Nagar Loanspot",
    addressLines: [
      "Shop No. 37, 1st Floor, Anna Nagar Plaza,",
      "2nd Avenue / 2nd Main Road,",
      "Anna Nagar, Chennai – 600 040",
    ],
    landmark: "Landmark: LIC",
    mapQuery:
      "https://www.google.com/maps/search/?api=1&query=Anna+Nagar+Plaza+2nd+Avenue+Chennai+600040",
  },
];

export const SOCIAL_LINKS = [
  { label: "YouTube", href: "https://www.youtube.com/@click4loans1" },
  { label: "X (Twitter)", href: "https://x.com/Click4Loans_" },
  { label: "Facebook", href: "https://www.facebook.com/click4loans" },
  { label: "Instagram", href: "https://www.instagram.com/click4loans2026/" },
];

const STANDARD_DISCLAIMER = "T & C: All loans are at the discretion of the respective lenders.";

export const LOAN_PRODUCTS: LoanProduct[] = [
  /* ===================== RETAIL SOLUTIONS ===================== */
  {
    id: "personal-loan",
    slug: "personal-loan",
    category: "retail",
    label: "Personal Loan",
    shortLabel: "Personal",
    tagline: "Flexible unsecured funding for life's milestones",
    description:
      "Streamlined guidance to compare personal loan options shaped around your income profile, plans, and comfortable monthly repayment.",
    overview: [
      "Whether you are funding education, family celebrations, medical needs, travel, or home upgrades, choosing the right unsecured lender makes a measurable difference to your total interest cost.",
      "CLICK4LOANS helps you compare options across our network of 150+ trusted lenders so you avoid multiple unnecessary bank visits and protect your credit score.",
    ],
    idealFor: "Corporate salaried employees, government employees & salaried doctors",
    amountRange: "₹1 Lakh to ₹1 Crore*",
    tenureRange: "1 to 7 Years*",
    rateFrom: "Starts from 9.90% onwards*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: [
      "No collateral required",
      "Multi-lender rate comparison",
      "Minimal paperwork support",
    ],
    benefits: [
      "Compare suitable offers from multiple banks and NBFCs through a single point of contact.",
      "Clear breakdown of processing charges, prepayment clauses, and EMI affordability.",
      "Dedicated coordination from eligibility review to final account disbursement.",
      "Balance transfer & top-up assessment if you already hold a higher-rate loan.",
    ],
    eligibility: [
      "Corporate salaried employees, government employees, and salaried doctors with stable employment history.",
      "Healthy CIBIL credit score and verifiable monthly income profile.",
      "Standard KYC and Indian residency requirements per lender policy.",
    ],
    documents: [
      "PAN card and Aadhaar / address proof",
      "Latest 3 months' salary slips or income proof (ITR for self-employed)",
      "Last 6 months' primary bank account statement",
      "Employment / business vintage proof & passport-size photograph",
    ],
    icon: "user",
    preset: {
      amount: 500000,
      rate: 9.9,
      tenureYears: 5,
      minAmount: 100000,
      maxAmount: 10000000,
      step: 50000,
    },
  },
  {
    id: "business-loan",
    slug: "business-loan",
    category: "retail",
    label: "Business Loan",
    shortLabel: "Business",
    tagline: "Support for Your Business, When You Need It Most",
    description:
      "Fuel your growth with unsecured and structured business funding aligned with your cash flow, turnover, and expansion milestones.",
    overview: [
      "Growing businesses need timely capital for inventory expansion, hiring, marketing, new branches, or bridging short-term opportunities—without stalling momentum.",
      "We evaluate your business turnover, banking habits, and CMR score before matching you with lenders offering practical terms between ₹5 Lakhs and ₹5 Crores.",
    ],
    idealFor: "SMEs, traders & manufacturers",
    amountRange: "₹5 Lakhs to ₹5 Crores*",
    tenureRange: "12 to 48 Months*",
    rateFrom: "15% onwards*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: [
      "₹5 L to ₹5 Cr funding range*",
      "12 to 48 months tenure*",
      "Rates from 15% onwards*",
    ],
    benefits: [
      "Access unsecured business capital without pledging residential or commercial collateral.",
      "Structured around real business cash flows, GST turnover, and banking strength.",
      "Multi-lender matching from our 150+ partner network to shorten turnaround time.",
      "End-to-end documentation preparation and credit query coordination.",
    ],
    eligibility: [
      "Established proprietors, partnerships, LLPs, and private limited companies.",
      "Consistent business vintage, GST / ITR track record, and healthy CMR/CIBIL scores.",
      "Steady average bank balance and cash-flow visibility across recent statements.",
    ],
    documents: [
      "Business registration, GST certificate & KYC of promoters/directors",
      "Last 2–3 years' audited financials and Income Tax Returns (ITR)",
      "Latest 12 months' business current account bank statements",
      "Existing loan sanction letters & repayment track sheet (if any)",
    ],
    icon: "briefcase",
    preset: {
      amount: 2500000,
      rate: 15.0,
      tenureYears: 3,
      minAmount: 100000,
      maxAmount: 50000000,
      step: 100000,
    },
  },
  {
    id: "home-loans",
    slug: "home-loans",
    category: "retail",
    label: "Home Loans",
    shortLabel: "Home Loan",
    tagline: "The Key to Your Castle — Home Is Not a Place, It's a Feeling",
    description:
      "Housing finance from ₹25 Lakhs to ₹25 Crores with rates starting from 7.5% onwards for purchases, construction, and balance transfers.",
    overview: [
      "Buying or building a home is often your largest financial commitment. Even a modest difference in interest rate or repayment structure creates substantial savings over a 15–30 year horizon.",
      "CLICK4LOANS streamlines property finance across leading housing finance companies and banks—covering ready homes, under-construction units, plot-plus-construction, and Switch & Save balance transfers.",
    ],
    idealFor: "Homebuyers, NRIs & balance-transfer seekers",
    amountRange: "₹25 Lakhs to ₹25 Crores*",
    tenureRange: "5 to 30 Years*",
    rateFrom: "7.5% onwards*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: [
      "₹25 L to ₹25 Cr ticket size*",
      "5 to 30 years tenure*",
      "Rates from 7.5% onwards*",
    ],
    benefits: [
      "Attractive long-tenure repayment options tailored to reduce monthly EMI pressure.",
      "Dedicated legal & technical valuation coordination to keep registration on schedule.",
      "Switch & Save balance transfer review for existing high-interest home loans.",
      "Clear comparison between floating and fixed-linked interest structures.",
    ],
    eligibility: [
      "Salaried professionals, self-employed business owners, and eligible co-applicants.",
      "Clear property title, approved building plans, and acceptable valuation report.",
      "Strong CIBIL score and healthy income-to-obligation ratio.",
    ],
    documents: [
      "KYC, PAN & address proofs of all applicants/co-applicants",
      "Income documents: salary slips/Form-16 or 3 years' ITR with financials",
      "Last 6–12 months' bank statements reflecting salary/business credits",
      "Sale agreement, title chain documents, EC & approved building plan",
    ],
    icon: "home",
    preset: {
      amount: 6000000,
      rate: 7.5,
      tenureYears: 20,
      minAmount: 100000,
      maxAmount: 250000000,
      step: 500000,
    },
  },
  {
    id: "loan-against-property",
    slug: "loan-against-property",
    category: "retail",
    label: "Loan Against Property",
    shortLabel: "LAP",
    tagline: "Turn Your Real Estate into Ready Cash",
    description:
      "Tap into your property's potential for business expansion or major life goals—from ₹25 Lakhs to ₹100 Crores at rates starting from 8.5% onwards.",
    overview: [
      "Owned residential, commercial, or industrial real estate can unlock substantial, low-cost capital without selling a valuable appreciating asset.",
      "We help property owners and entrepreneurs structure high-value Loans Against Property (₹25 Lakhs to ₹100 Crores) across comfortable 5 to 20 year tenures, balancing loan-to-value ratios with optimal interest pricing.",
    ],
    idealFor: "Property owners & MSMEs",
    amountRange: "₹25 Lakhs to ₹100 Crores*",
    tenureRange: "5 to 20 Years*",
    rateFrom: "8.5% onwards*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: ["₹25 L to ₹100 Cr funding*", "5 to 20 years tenure*", "Rates from 8.5% onwards*"],
    benefits: [
      "Lower interest rates compared to unsecured credit, thanks to asset backing.",
      "High-value ticket sizing suitable for business expansion, debt consolidation, or major goals.",
      "Accepted property classes include residential, commercial, and select industrial assets.",
      "Streamlined title verification, valuation, and sanction follow-through.",
    ],
    eligibility: [
      "Clear, marketable ownership title with complete property documentation.",
      "Verifiable business or salaried repayment capacity supporting proposed EMIs.",
      "Satisfactory CIBIL/CMR scores and acceptable lender LTV assessment.",
    ],
    documents: [
      "Applicant & co-applicant KYC plus business/employment proofs",
      "Last 3 years' ITR, audited balance sheets, P&L & GST returns",
      "12 months' operating bank statements & existing debt schedule",
      "Complete property title deed chain, EC, tax receipts & approved plan",
    ],
    icon: "landmark",
    preset: {
      amount: 10000000,
      rate: 8.5,
      tenureYears: 12,
      minAmount: 100000,
      maxAmount: 1000000000,
      step: 500000,
    },
  },
  {
    id: "car-refinance",
    slug: "car-refinance",
    category: "retail",
    label: "Car Refinance",
    shortLabel: "Car Refinance",
    tagline: "Unlock Cash from Your Car — Drive Your Dreams Forward",
    description:
      "Use your owned or financed car to fund goals or switch to a better rate—from ₹5 Lakhs to ₹1 Crore with tenures of 1 to 7 years.",
    overview: [
      "Already own a car or paying a high EMI on an existing auto loan? Car refinance and top-up options let you unlock liquidity from your vehicle's current market value or switch to a smarter repayment plan.",
      "CLICK4LOANS compares refinance options across leading auto lenders from ₹5 Lakhs to ₹1 Crore, starting from 9.5% onwards, subject to car profile, income, CIBIL, and CMR scores.",
    ],
    idealFor: "Car owners & businesses needing quick liquidity",
    amountRange: "₹5 Lakhs to ₹1 Crore*",
    tenureRange: "1 to 7 Years*",
    rateFrom: "9.5% onwards*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: ["₹5 L to ₹1 Cr loan range*", "1 to 7 years tenure*", "Rates from 9.5% onwards*"],
    benefits: [
      "Unlock cash equity tied up in your existing private or commercial-executive vehicle.",
      "Lower your monthly EMI through Switch & Save rate restructuring.",
      "Quick valuation and straightforward paperwork compared to property-backed credit.",
      "Flexible usage for personal goals, business needs, or debt consolidation.",
    ],
    eligibility: [
      "Valid vehicle registration certificate (RC) within lender age criteria.",
      "Active comprehensive motor insurance and clean repayment track (for top-up/BT).",
      "Verifiable income profile and satisfactory CIBIL/CMR score.",
    ],
    documents: [
      "Vehicle RC copy, active insurance policy & PUC certificate",
      "Existing auto loan statement / foreclosure letter (if refinancing)",
      "Applicant KYC, PAN, address proof & income documents",
      "Latest 6 months' bank account statement",
    ],
    icon: "car",
    preset: {
      amount: 1500000,
      rate: 9.5,
      tenureYears: 5,
      minAmount: 100000,
      maxAmount: 10000000,
      step: 100000,
    },
  },

  /* ===================== CORPORATE SOLUTIONS ===================== */
  {
    id: "large-business-loans",
    slug: "large-business-loans",
    category: "corporate",
    label: "Large Business Loans",
    shortLabel: "Large Business",
    tagline: "Structured capital for ambitious enterprises",
    description:
      "Tailored debt structuring for established companies pursuing capacity expansion, capex, acquisitions, or balance-sheet growth.",
    overview: [
      "Large-ticket corporate borrowing demands far more than rate shopping. It calls for thoughtful cash-flow modeling, covenant clarity, collateral efficiency, and lender appetite matching.",
      "Drawing on three decades of consulting experience and 150+ lender relationships, CLICK4LOANS partners with promoters and CFOs to shape bankable capital structures.",
    ],
    idealFor: "Mid-market & large enterprises",
    amountRange: "Custom Corporate Sizing*",
    tenureRange: "Structured Tenures*",
    rateFrom: "Tailored Pricing*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: [
      "Expansion & capex structuring",
      "Promoter & CFO advisory",
      "150+ institutional reach",
    ],
    benefits: [
      "Align repayment schedules directly with project commissioning and revenue ramp-up.",
      "Multi-lender syndication or consortium guidance for high-value requirements.",
      "Independent review of existing facilities to lower blended borrowing costs.",
      "Confidential, founder-led advisory directly with Lion R. Panchatcharam's desk.",
    ],
    eligibility: [
      "Established corporate entities with audited track records and strong EBITDA coverage.",
      "Satisfactory CMR/external credit ratings and transparent banking conduct.",
      "Clear end-use plan, financial projections, and promoter contribution details.",
    ],
    documents: [
      "Company profile, incorporation docs, shareholding & promoter KYC",
      "3 years' audited financial statements, tax audits & GST summary",
      "Project report / CMA data & financial projections for proposed expansion",
      "Details of existing credit facilities, sanction letters & collateral offered",
    ],
    icon: "building",
    preset: {
      amount: 50000000,
      rate: 10.25,
      tenureYears: 7,
      minAmount: 100000,
      maxAmount: 250000000,
      step: 2500000,
    },
  },
  {
    id: "mortgage-loans",
    slug: "mortgage-loans",
    category: "corporate",
    label: "Mortgage Loans",
    shortLabel: "Mortgage",
    tagline: "Commercial real estate-backed corporate liquidity",
    description:
      "Unlock institutional capital against commercial, industrial, or institutional properties to strengthen operations and fund growth.",
    overview: [
      "Corporate mortgage loans and Lease Rental Discounting (LRD) help businesses convert productive commercial assets into dependable long-term working capital or expansion reserves.",
      "We evaluate property yield, tenant profile, legal chain clarity, and debt-service coverage to secure practical terms across leading corporate lenders.",
    ],
    idealFor: "Corporates & commercial property owners",
    amountRange: "₹25 Lakhs to ₹100 Crores+*",
    tenureRange: "5 to 20 Years*",
    rateFrom: "8.5% onwards*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: [
      "Commercial & industrial assets",
      "Long-tenure structuring",
      "LRD & refinancing support",
    ],
    benefits: [
      "Convert high-value real estate equity into structured long-term corporate liquidity.",
      "Competitive pricing backed by institutional valuation and income-yield evaluation.",
      "Consolidate scattered short-term high-cost borrowings into one streamlined facility.",
      "Dedicated support coordinating legal scrutiny and bank technical teams.",
    ],
    eligibility: [
      "Corporate entities, LLPs, or promoters holding clear title to mortgaged assets.",
      "Audited cash flows or assured lease rental streams supporting repayment.",
      "Clean credit history and acceptable asset location / marketability.",
    ],
    documents: [
      "Entity incorporation docs, KYC of directors/partners & shareholding",
      "Last 3 years' audited financials, ITR & 12 months' bank statements",
      "Property title deed chain, EC, municipal approvals & tax receipts",
      "Registered lease agreements & rent-credit trail (for LRD cases)",
    ],
    icon: "shield",
    preset: {
      amount: 30000000,
      rate: 9.5,
      tenureYears: 10,
      minAmount: 100000,
      maxAmount: 150000000,
      step: 1000000,
    },
  },
  {
    id: "working-capital",
    slug: "working-capital",
    category: "corporate",
    label: "Working Capital (OD & Dropline OD)",
    shortLabel: "OD / Working Capital",
    tagline: "Borrow what you need and pay interest only on usage",
    description:
      "Financial flexibility that matches your pace—Overdraft, Cash Credit, and Dropline OD from ₹25 Lakhs to ₹100 Crores at rates from 8.5% onwards.",
    overview: [
      "Business cash flows rarely move in straight lines. Overdraft (OD), Dropline OD, and Cash Credit limits give you instant liquidity for inventory, receivables, and vendor cycles—while ensuring you only pay interest on the amount actually utilized.",
      "We help businesses size, structure, and renew working capital facilities from ₹25 Lakhs to ₹100 Crores across tenures up to 20 years, matched cleanly to your operating cycle.",
    ],
    idealFor: "Manufacturers, distributors & service firms",
    amountRange: "₹25 Lakhs to ₹100 Crores*",
    tenureRange: "5 to 20 Years (DOD)*",
    rateFrom: "8.5% onwards*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: ["OD, CC & Dropline OD", "Interest only on usage", "Rates from 8.5% onwards*"],
    benefits: [
      "Flexible revolving liquidity—draw down for peak cycles and deposit surplus to save interest.",
      "Available as secured property-backed OD/Dropline OD or assessment-based CC limits.",
      "Reduce reliance on expensive short-term credit or supplier late-payment penalties.",
      "Complete CMA data coordination and sanction-renewal advisory.",
    ],
    eligibility: [
      "Active business operations with healthy turnover, receivables, and stock rotation.",
      "Strong CMR ranking, banking discipline, and timely GST/statutory filings.",
      "Collateral security details where applicable for higher OD / Dropline OD limits.",
    ],
    documents: [
      "Last 3 years' audited financials, ITR & tax audit reports",
      "12 months' GST returns and operating current/CC account statements",
      "Stock & debtors statement plus CMA projections",
      "Collateral property documents (for secured OD / Dropline OD)",
    ],
    icon: "trending",
    preset: {
      amount: 20000000,
      rate: 8.5,
      tenureYears: 10,
      minAmount: 100000,
      maxAmount: 100000000,
      step: 1000000,
    },
  },
  {
    id: "equipment-loans",
    slug: "equipment-loans",
    category: "corporate",
    label: "Equipment Loans",
    shortLabel: "Equipment",
    tagline: "Finance Your Equipment, Fuel Your Growth",
    description:
      "Upgrade your business with flexible machinery and equipment finance—from ₹10 Lakhs to ₹10 Crores over 1 to 5 years starting at 10% onwards.",
    overview: [
      "Modern machinery, industrial lines, medical equipment, and commercial assets boost productivity and margins—without draining your operating cash reserves.",
      "CLICK4LOANS structures new and upgrade equipment loans from ₹10 Lakhs to ₹10 Crores over 1 to 5 year tenures, with indicative rates starting from 10% onwards.",
    ],
    idealFor: "Manufacturers, clinics, logistics & builders",
    amountRange: "₹10 Lakhs to ₹10 Crores*",
    tenureRange: "1 to 5 Years*",
    rateFrom: "10% onwards*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: ["₹10 L to ₹10 Cr ticket size*", "1 to 5 years tenure*", "Rates from 10% onwards*"],
    benefits: [
      "Preserve working capital while deploying revenue-generating machinery immediately.",
      "Financing structured against the asset itself with predictable monthly EMIs.",
      "Covers manufacturing plants, construction equipment, healthcare devices, and more.",
      "Fast lender coordination aligned to vendor proforma schedules.",
    ],
    eligibility: [
      "Established business entity with operational vintage and verifiable cash flows.",
      "Vendor quotation / proforma invoice for approved machinery or equipment.",
      "Satisfactory income profile, CIBIL, and CMR credit scores.",
    ],
    documents: [
      "Proforma invoice / quotation from authorized equipment supplier",
      "Company KYC, GST certificate & promoter identity proofs",
      "Last 2–3 years' audited financials and ITR",
      "Latest 12 months' bank statements & existing loan schedule",
    ],
    icon: "wrench",
    preset: {
      amount: 5000000,
      rate: 10.0,
      tenureYears: 4,
      minAmount: 100000,
      maxAmount: 100000000,
      step: 500000,
    },
  },
  {
    id: "export-import-finance",
    slug: "export-import-finance",
    category: "corporate",
    label: "Export / Import Finance",
    shortLabel: "Trade Finance",
    tagline: "Financial clarity for cross-border trade",
    description:
      "Pre-shipment, post-shipment, Letter of Credit (LC), and trade finance pathways built for Indian exporters and global importers.",
    overview: [
      "Cross-border trade introduces longer settlement windows, currency considerations, and documentary compliance. The right trade finance mix keeps goods moving without choking working capital.",
      "We assist exporters and importers in structuring Packing Credit (EPC), post-shipment bill discounting, Letters of Credit, and Bank Guarantees through experienced institutional partners.",
    ],
    idealFor: "Exporters, importers & global trading houses",
    amountRange: "Tailored Trade Limits*",
    tenureRange: "Cycle-Matched*",
    rateFrom: "Competitive Trade Rates*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: [
      "Pre & post shipment support",
      "LC & BG structuring",
      "Global cash-flow continuity",
    ],
    benefits: [
      "Bridge the gap between supplier payments and overseas buyer realizations.",
      "Access both fund-based (EPC/PCFC) and non-fund-based (LC/BG) trade limits.",
      "Advisory support suited to leather, textiles, engineering, agro, and trading sectors.",
      "Ongoing guidance aligned with export orders and import cycles.",
    ],
    eligibility: [
      "Valid Import Export Code (IEC) and active international trade track record.",
      "Audited financials, export orders/LCs, and satisfactory banking conduct.",
      "Clean credit compliance and CMR rating per lender requirements.",
    ],
    documents: [
      "IEC certificate, GST registration & company KYC documents",
      "Last 3 years' audited financials & export/import turnover history",
      "12 months' bank statements & existing trade limit sanction letters",
      "Sample export purchase orders, buyer contracts or LC copies",
    ],
    icon: "globe",
    preset: {
      amount: 25000000,
      rate: 9.5,
      tenureYears: 2,
      minAmount: 100000,
      maxAmount: 150000000,
      step: 1000000,
    },
  },
  {
    id: "alternate-investment-funds",
    slug: "alternate-investment-funds",
    category: "corporate",
    label: "Alternate Investment Funds",
    shortLabel: "AIF",
    tagline: "Structured capital beyond traditional bank lending",
    description:
      "Explore private credit, structured debt, and alternative funding mandates for high-growth or special-situation corporate requirements.",
    overview: [
      "Some strategic opportunities—rapid scale-ups, turnaround initiatives, real estate developments, or M&A transactions—require more flexible covenants and structuring than conventional bank debt permits.",
      "CLICK4LOANS facilitates confidential introductions and readiness framing for Alternate Investment Funds (AIFs) and structured capital institutions suited to your business mandate.",
    ],
    idealFor: "High-growth & special-situation enterprises",
    amountRange: "Structured High-Ticket*",
    tenureRange: "Custom Mandates*",
    rateFrom: "Mandate-Based*",
    rateNote: STANDARD_DISCLAIMER,
    highlights: [
      "Structured capital pathways",
      "Flexible deal covenants",
      "Confidential discussions",
    ],
    benefits: [
      "Bridge capital gaps where traditional collateral or balance-sheet ratios fall short.",
      "Bespoke repayment horizons aligned to exit events, asset monetization, or cash ramps.",
      "Confidential, senior-level screening before engaging institutional capital desks.",
      "Clear readiness guidance on information memorandums and financial models.",
    ],
    eligibility: [
      "Strong promoter track record, viable business model, and defined capital deployment plan.",
      "Audited historical financials and realistic forward projections.",
      "Clear security, cash-flow, or strategic exit thesis for fund underwriting.",
    ],
    documents: [
      "Executive teaser / Information Memorandum & corporate presentation",
      "Last 3 years' audited financials & 3–5 year financial model",
      "Existing debt schedule, shareholding pattern & promoter profile",
      "Asset / project valuation and proposed end-use breakdown",
    ],
    icon: "layers",
    preset: {
      amount: 75000000,
      rate: 14.0,
      tenureYears: 5,
      minAmount: 100000,
      maxAmount: 250000000,
      step: 5000000,
    },
  },
];

export const VALUE_PILLARS = [
  {
    title: "30+ Years Expertise",
    description: "Three decades of hands-on retail and corporate finance consulting.",
  },
  {
    title: "150+ Trusted Lenders",
    description: "One call connects you across banks, NBFCs, and capital partners.",
  },
  {
    title: "Fulfillment Guidance",
    description: "Complete documentation prep, credit readiness, and submission support.",
  },
  {
    title: "Disbursement Support",
    description: "Dedicated coordination from initial evaluation to final sanction.",
  },
];

export const WHY_US_ITEMS = [
  {
    index: "01",
    title: "Think of a Bank, Already We Have a Link",
    description:
      "Forget visiting branch after branch. Our network spans 150+ trusted lenders and corporates so you compare the right offers from one strategic desk.",
  },
  {
    index: "02",
    title: "Three Decades of Expertise",
    description:
      "Founded by Lion R. Panchatcharam, CLICK4LOANS brings 30+ years of practical credit insight across personal, SME, property, and enterprise borrowing.",
  },
  {
    index: "03",
    title: "Switch & Save Optimization",
    description:
      "Already have a loan? We review existing home, car, and business loans to unlock better rates, lower EMIs, and smarter debt consolidation.",
  },
  {
    index: "04",
    title: "Transparent End-to-End Support",
    description:
      "Clear guidance on ticket sizes, tenures, eligibility, and documentation—with steady coordination through approval and disbursement.",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Understand",
    description:
      "We listen to your goals, income or business profile, funding urgency, and repayment comfort.",
  },
  {
    number: "02",
    title: "Compare & Structure",
    description:
      "We shortlist realistic options across our 150+ lender network—protecting your credit profile.",
  },
  {
    number: "03",
    title: "Document & Submit",
    description:
      "We organize clean checklists, coordinate legal/valuation steps, and handle lender follow-ups.",
  },
  {
    number: "04",
    title: "Sanction & Build Forward",
    description:
      "Move ahead confidently with support through final approval, disbursement, and future upgrades.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "How does CLICK4LOANS help compared to applying directly at one bank?",
    answer:
      "When you approach one bank, you only see one product. Backed by 150+ trusted lenders and corporates, CLICK4LOANS compares suitable options across banks and NBFCs for your profile—saving legwork while helping avoid unnecessary credit inquiries.",
  },
  {
    question: "Already have a loan? Can CLICK4LOANS help reduce my EMI?",
    answer:
      "Yes! Through our Switch & Save program, we review existing home loans, car loans, and business/LAP facilities for balance transfers, better interest rates, top-up eligibility, and debt consolidation.",
  },
  {
    question: "What ticket sizes do you assist with?",
    answer:
      "Depending on the product, we guide requirements from ₹5 Lakhs (Business Loans & Car Refinance) and ₹10 Lakhs (Equipment Loans) right up to ₹25 Crores (Home Loans) and ₹100 Crores+ (Loan Against Property, OD/Dropline OD, and Corporate Finance)—subject to profile, property, CIBIL, and CMR scores.",
  },
  {
    question: "Where are your offices located?",
    answer:
      "You can visit our Loanspot office in Chennai (Shop No. 37, 1st Floor, Anna Nagar Plaza, Anna Nagar – 600 040, Landmark: LIC), or call us directly for remote assistance.",
  },
  {
    question: "Are indicative interest rates and EMI calculations final offers?",
    answer:
      "No. Rates such as 7.5% onwards for Home Loans, 8.5% onwards for LAP/OD, 9.5% onwards for Car Refinance, 10% onwards for Equipment Loans, and 15% onwards for Business Loans are indicative starting points subject to income profile, property/car profile, CIBIL, and CMR scores upon lender appraisal.",
  },
];
