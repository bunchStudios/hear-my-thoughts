export const NAV = [
  { href: "#launched", label: "New for 2027", highlight: true },
  { href: "planners", label: "Planners" },
  { href: "notebooks", label: "Notebooks" },
  { href: "diaries", label: "Diaries" },
  { href: "compare-layouts", label: "Compare layouts" },
  { href: "paper", label: "Our paper" },
] as const

export const FOOTER_COLUMNS = [
  { title: "shop", links: [["planners", "Planners"], ["notebooks", "Notebooks"], ["diaries", "Diaries"], ["calendars", "Calendars"], ["bundles", "Bundles"], ["gift-cards", "Gift cards"]] },
  { title: "help", links: [["track", "Track your order"], ["help/shipping", "Shipping"], ["help/returns", "Returns"], ["help/faq", "FAQ"], ["contact", "Contact us"]] },
  { title: "about", links: [["about", "Our story"], ["paper", "Our paper"], ["compare-layouts", "Compare layouts"], ["bulk-orders", "Bulk and corporate orders"]] },
] as const

export const LEGAL_LINKS = [["legal/privacy", "Privacy"], ["legal/terms", "Terms"], ["legal/cookies", "Cookies"], ["legal/refunds", "Refunds"]] as const

/** Placeholders until Bunch confirms them. */
export const CONTACT = {
  email: "[hello@hearmythoughts.in]",
  phone: "[+91 phone]",
  hours: "Mon to Sat, [10am to 6pm IST]",
}
