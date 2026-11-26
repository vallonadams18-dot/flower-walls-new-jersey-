export const SITE = {
  name: "Flower Wall Rentals New Jersey",
  legalName: "Flower Wall Rentals New Jersey",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.flowerwallsnewjersey.com",

  // Dedicated New Jersey line as of 2026-09-03. Each brand has its own number
  // now; (347) 383-5851 was shared and stays with Flower Walls NYC. Keep these
  // two in step -- phoneHref is E.164 of the display string above.
  phone: "(609) 609-2445",
  phoneHref: "tel:+16096092445",

  addressLocality: "Newark",
  addressRegion: "NJ",

  email: "flowerwallsnewjersey@gmail.com",

  booking: {
    host: "https://new-jersey-flower-wall-photo-booth-rentals.checkcherry.com",
    // The whole flower wall catalog, for a generic "book now".
    collection:
      "https://new-jersey-flower-wall-photo-booth-rentals.checkcherry.com/reservation/set_event?package_group_id=20105",
    // General enquiry form. Since 2026-11-26 every "request a quote" button
    // goes to our own /contact/ page, where Check Cherry form 8683 is embedded
    // so a submitted lead can be counted as a Google Ads conversion (a visitor
    // who leaves for checkcherry.com cannot be). The hosted form stays as a
    // fallback link on that page.
    contact: `${process.env.BASE_PATH || ""}/contact/#quote`,
    contactHosted:
      "https://new-jersey-flower-wall-photo-booth-rentals.checkcherry.com/contact/8683",
    contactFormId: 8683,
    // Public widget key from Check Cherry's own embed code (account-wide, also
    // printed on the brand's hosted contact page). Not a secret.
    widgetApiKey: "WNW-MYQC-2CM",
    // Flower-wall-specific enquiry form.
    wallEnquiry:
      "https://new-jersey-flower-wall-photo-booth-rentals.checkcherry.com/contact/9552",
    signIn:
      "https://new-jersey-flower-wall-photo-booth-rentals.checkcherry.com/users/sign_in",
  },

  /**
   * Google Analytics 4 measurement ID. Loaded from the root layout via
   * next/script. Set to an empty string to switch analytics off entirely —
   * the layout skips the tags rather than emitting a broken one.
   */
  ga4: "G-4R7G74E855",

  /**
   * Google Ads conversion tracking (account 4565660098, shared Google tag).
   * "NJ Flower Walls Website Lead" (conversion action 7919167632) fires only
   * when the embedded Check Cherry form saves a lead. Empty id = off.
   */
  ads: { id: "AW-779741160", leadLabel: "bVykCJDRk8AdEOjP5_MC" },
} as const;

/**
 * Two delivery hubs, each covering a 50-mile radius. Together they blanket
 * New Jersey; the Newark circle also reaches NYC and Staten Island, the
 * Barnegat circle the Shore, Atlantic City and the Camden/Cherry Hill side.
 * Used for GeoCircle schema and the coverage copy.
 */
export const COVERAGE_HUBS = [
  { name: "Newark", lat: 40.7357, lng: -74.1724, radiusMiles: 50 },
  { name: "Barnegat", lat: 39.7529, lng: -74.2229, radiusMiles: 50 },
] as const;

/** Counties and cities the business states it serves, from the About copy. */
export const SERVICE_AREAS = [
  "Jersey City",
  "Newark",
  "Hoboken",
  "Montclair",
  "Princeton",
  "Morristown",
  "Red Bank",
  "Edison",
  "New Brunswick",
  "Cherry Hill",
  "Atlantic City",
  "Barnegat",
] as const;

export const NAV = [
  { href: "/flower-walls/", label: "Flower Walls" },
  { href: "/photo-booths/", label: "Photo Booths" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/packages/", label: "Packages" },
  { href: "/events/", label: "Events" },
  { href: "/locations/", label: "Areas We Serve" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Get a Quote" },
] as const;

/** Secondary pages linked from the footer, not the main nav. */
export const FOOTER_NAV = [
  { href: "/blog/", label: "Guides" },
  { href: "/event-rentals/", label: "Event Rentals" },
  { href: "/event-branding/", label: "Event Branding" },
  { href: "/custom-signs/", label: "Custom Signs" },
  { href: "/faq/", label: "FAQ" },
] as const;
