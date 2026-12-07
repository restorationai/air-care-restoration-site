// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "air-care-restoration",
  displayName: "Air Care Restoration",
  shortName: "Air Care Restoration",
  legalName: "Air Care Restoration",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "Air Care Restoration",
  domain: "aircarerestoration.com",
  canonicalUrl: "https://aircarerestoration.com",
  phone: "(325) 339-8723",
  phoneRaw: "+13253398723",
  hideMobileHeaderCall: false,
  // A2P/SMS-registration legal entity. When set, the estimate forms render
  // the carrier-compliant consent checkbox naming this entity (exact wording
  // matters to reviewers — do not paraphrase). Empty = generic consent only.
  smsConsentEntity: "",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(325) 896-3836",
  trackingPhoneRaw: "+13258963836",
  email: "info@aircarerestoration.com",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2026",
  primaryCity: "Abilene",
  primaryState: "TX",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Abilene, TX & the Big Country",
  serviceRegionDetail: "Clyde, Merkel, Anson, Sweetwater, Haskell, Snyder, Colorado City and other nearby towns",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Abilene",
  addressState: "TX",
  streetAddress: "2241 S 41ST ST SUITE A",
  postalCode: "79602",
  lat: "32.44645",
  lng: "-99.7475905",
  placeId: "ChIJAbX4Kjsyg2IRF9RgElzgJXk",
  googleCid: "",
  imagesBase: "https://images.aircarerestoration.com",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-FW5QLBCH24",
  clarityProjectId: "zkszpvaxr0",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["MRC2262"] as string[],
  licenseAuthority: "Texas Department of Licensing and Regulation",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://www.tdlr.texas.gov/LicenseSearch/",
  licenseType: "Texas Mold Remediation Contractor License",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: true as boolean,
  certifications: ["IICRC Certified Firm", "OSHA Trained", "IICRC WRT (Water)", "IICRC FSRT (Fire & Smoke)", "EPA Lead-Safe Certified", "MRC2262-RCO1798-TCST-HST-OCT"] as string[],
  trustBadges: ["IICRC Certified Firm", "Licensed & Insured", "24/7 Emergency Service", "Locally Owned & Operated"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/gbp-AF1QipO4kLEQv9Pus_WqkCLWUinYp5t2cvWdrUI2BXLx.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790799755_gbp-AF1QipNHYcO1lEI6Gb8eglNduImaWlMFrt-GB5RdG0HJ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1795622665_1788369493657-3ab196d9.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1796227569_1788369491771-2f90f863.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790716777_1788369489363-80a8564f.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790711602_1788369488485-ae01fae7.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790711494_1788369487415-b6e6a9a6.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1793050420_1788369486311-e810f51c.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790707123_1788369485351-4046e3e0.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790704817_1788369484203-894bcdf1.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790695796_1788369482872-74cfc401.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790643649_sms-1786473629282-24ba1093.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790640584_gbp-AF1QipNNmr9-AsHgR3aJyUe11fY4A37LTN6LQmO8Mn0X.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1790634728_gbp-AF1QipNK3seSDDi1TAxDqpgVBp9Yibqbtx4lEMYySt1T.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1791847366_gbp-AF1QipM5g7LkdMgKLO2IZA3BsqeNWfUuzhxejNIme7dx.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1796664377_gbp-AF1QipN7vI8cnjonfNt5EX06UwbTAKdIFnt1wkH9NVaE.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1786411719310/job-photos/posted/r1793828318_gbp-AF1QipOpvLYXGvleEMC6iyBV5k3k6BRhEO4pAaijFtga.jpg"] as string[],
  sameAsUrls: ["https://www.facebook.com/aircarerestorationtx", "https://www.youtube.com/@AirCareRestorationLLC", "https://www.instagram.com/aircarerestoration/", "https://www.tiktok.com/@aircarerestoration", "https://www.linkedin.com/company/air-care-restoration/", "https://www.linkedin.com/in/sarha-boyd-45b165352", "https://maps.google.com/maps?cid=8729630138777523223", "https://www.yelp.com/biz/air-care-restoration-abilene", "https://www.bing.com/maps?ss=ypid.YNDB23BF4F8FEE4FAE", "https://nextdoor.com/page/air-care-restoration-llc-abilene-tx/"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "MRC2262", "authority": "Texas Department of Licensing and Regulation", "state": "TX", "url": "https://www.tdlr.texas.gov/LicenseSearch/", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "OSHA Trained", "kind": "certification", "holder": "company"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC FSRT (Fire & Smoke)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "FSRT"}, {"name": "EPA Lead-Safe Certified", "kind": "certification", "authority": "U.S. EPA", "holder": "company"}, {"name": "TDLR MRC2262-TDLR RCO1798-IICRC Firm Certified-IICRC WRT-IICRC FSRT-IICRC OCT-IICRC TCST-IICRC HST", "kind": "certification", "authority": "IICRC", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in TX (#MRC2262)"}, {"text": "IICRC-certified technicians (WRT, FSRT)"}, {"text": "IICRC Certified Firm"}, {"text": "OSHA Trained"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "23",
  gbpReviews: [
    { author: "Ashley", rating: 5, text: "I was so pleased with the attention to detail and making sure everything was taken care of properly. Very nice to work with.", when: "November 2026" },
    { author: "Callie", rating: 5, text: "Very efficient, very nice, great to work with.", when: "September 2026" },
    { author: "Adam", rating: 5, text: "Sarha with Air Care Restoration is a life savor. Our toilet overflowed causing sewage to flood our bathroom, hallway, and one of the bedrooms. Air Care Restoration answered our call, questions, and showed up in less than 45 minutes on a Friday night. This was our first time experiencing water…", when: "September 2026" },
    { author: "Craig", rating: 5, text: "Sarha genuinely cares about her customers and the quality of work is second to none!", when: "September 2026" },
    { author: "Untamablephoenix", rating: 5, text: "Sarha Boyd the owner of Air Care Restoration helped me so very much after I lost my mom. Sarha came promptly, was friendly, compassionate, and understanding. I can't thank Sarah enough for all that she did to help me and my family during such a horrific heartbreaking loss. She is an amazing person…", when: "September 2026" },
    { author: "Alonzo", rating: 5, text: "⭐⭐⭐⭐⭐ One of the best companies I’ve had the opportunity to come across. From start to finish, their team was professional, caring, responsive, and truly committed to providing the best service possible. They went above and beyond to make sure everything was handled properly, and their attention to…", when: "September 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "24/7 restoration services in Abilene, TX.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "Air Care Restoration serves Abilene and the surrounding TX area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
