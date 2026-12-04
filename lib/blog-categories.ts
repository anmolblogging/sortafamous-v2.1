/**
 * Intro copy for the blog category pages, and the service each category
 * leads to. Keyed by the WordPress category slug.
 */
export const categoryInfo: Record<string, { intro: string; service: { href: string; label: string } }> = {
  "public-relations": {
    intro:
      "Guides on earning media coverage in India: pitching journalists, writing press releases, PR for startups and local brands, and building a reputation that holds up.",
    service: { href: "/services/public-relations", label: "Public relations" },
  },
  "social-media-marketing": {
    intro:
      "Practical social media marketing for Indian brands and founders: strategy, content calendars, Instagram, influencers and choosing the right agency.",
    service: { href: "/services/social-media-marketing", label: "Social media marketing" },
  },
  "brand-management": {
    intro:
      "How to build, audit and protect a brand in India, from positioning and identity to consistency, reputation and choosing brand management support.",
    service: { href: "/services/brand-management", label: "Brand management" },
  },
  "performance-marketing": {
    intro:
      "Paid marketing that pays for itself: Meta and Google ads, tracking and campaign planning for small businesses in India.",
    service: { href: "/services/performance-marketing", label: "Performance marketing" },
  },
  "personal-branding": {
    intro:
      "Personal branding for founders, actors, singers and public figures in India: LinkedIn, media presence, positioning and reputation.",
    service: { href: "/services/personal-branding", label: "Personal branding" },
  },
  "pr-marketing-commentary": {
    intro:
      "Our take on PR and marketing in India: what is changing, what works and how brands can use the moment, from newsjacking to choosing the right partners.",
    service: { href: "/services", label: "All services" },
  },
};
