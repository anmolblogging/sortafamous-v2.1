/**
 * Content for the individual service pages at /services/[slug]. The five
 * services, their images and what's included match the homepage and /services;
 * these pages go deeper on each one. Claims stay within what the site already
 * states (no prices, no guaranteed coverage, see /disclaimer).
 */
export type ServicePage = {
  slug: string;
  /** Short name, used in links and breadcrumbs. */
  name: string;
  /** Keyword H1. */
  h1: string;
  /** Italic second line under the H1. */
  feel: string;
  title: string;
  description: string;
  keywords: string[];
  img: string;
  alt: string;
  intro: string[];
  /** A short, quotable definition ("What is …?"). */
  definition: { q: string; a: string };
  /** A simple comparison table that answers a common "X vs Y" question. */
  comparison: { title: string; cols: [string, string, string]; rows: [string, string, string][] };
  included: { name: string; desc: string }[];
  approach: { t: string; d: string }[];
  forWhom: string[];
  /** Case study slugs from lib/cases.ts. */
  cases: string[];
  reading: { href: string; label: string }[];
  faqs: { q: string; a: string }[];
};

export const OFFICE_PAGE = "/pr-marketing-agency-andheri-west";

export const servicePages: ServicePage[] = [
  {
    slug: "public-relations",
    name: "Public Relations",
    h1: "PR Agency in Mumbai",
    feel: "So the right people say your name in the right rooms.",
    title: "PR Agency in Mumbai · Public Relations Services",
    description:
      "Public relations services in Mumbai: media relations, press releases, online PR and thought leadership for brands, startups, founders and public figures.",
    keywords: ["PR agency in Mumbai", "public relations agency Mumbai", "PR services Mumbai", "media relations", "press release writing", "online PR", "PR agency Andheri"],
    img: "/images/services/public-relations.webp",
    alt: "Public relations in Mumbai: classical statue in sunglasses reading a newspaper, wrapped in Public Relations ribbons",
    intro: [
      "Sorta Famous is a public relations agency in Andheri West, Mumbai. We help brands, startups, founders and public figures earn media attention and build a reputation that holds up when people look you up.",
      "Good PR is not a one-off press release. It is a clear story, told to the right journalists and publications, again and again, until the people who matter to your business know who you are and trust what you stand for.",
    ],
    definition: {
      q: "What is public relations?",
      a: "Public relations (PR) is the work of shaping how the public and the media see a person or a business. A PR agency finds the stories worth telling, pitches them to journalists and publications, prepares spokespeople for interviews and keeps track of what is written about you. Unlike advertising, PR coverage is earned rather than paid for, which is why readers tend to trust it more.",
    },
    comparison: {
      title: "PR vs advertising",
      cols: ["", "Public relations", "Advertising"],
      rows: [
        ["How you get the space", "Earned: editors and journalists choose to cover you", "Paid: you buy the space or the slot"],
        ["Who controls the message", "Shared with the journalist", "You, fully"],
        ["How people see it", "As independent, so more credible", "As a promotion"],
        ["How long it lasts", "Articles stay online and in search results", "Stops when the spend stops"],
        ["Best for", "Trust, reputation and authority", "Fast reach and specific offers"],
      ],
    },
    included: [
      { name: "Strategic PR solutions", desc: "Long term strategy that protects brand value, not just short term buzz." },
      { name: "Media relations & press coverage", desc: "Attention from trusted news outlets, trade press and online publications." },
      { name: "Press release writing & distribution", desc: "Concise, compelling releases for launches, milestones and partnerships." },
      { name: "Online PR & digital reputation", desc: "Monitoring and managing the articles and stories written about you." },
      { name: "Thought leadership & positioning", desc: "Expert articles, interviews and opinion pieces that build trust over time." },
    ],
    approach: [
      { t: "Find the story", d: "A discovery call to understand your goals, audience and what makes you newsworthy right now." },
      { t: "Plan the angles", d: "We map the stories, the publications that fit them and the timing, from launches to expert commentary." },
      { t: "Pitch and place", d: "We write the press material and pitch journalists directly, then follow through on interviews and features." },
      { t: "Track and report", d: "Monthly reporting on coverage, reach and what people are saying, with what we're changing next." },
    ],
    forWhom: [
      "Startups announcing a launch, funding or partnership",
      "Founders who want to be quoted as experts in their industry",
      "Actors, musicians and public figures building their media presence",
      "Established businesses protecting and strengthening their reputation",
    ],
    cases: ["anangsha-biswas", "shivam-khajuria", "sudhir-yaduvanshi"],
    reading: [
      { href: "/pr-for-startups-india", label: "PR for startups in India" },
      { href: "/how-to-choose-a-pr-agency-in-mumbai", label: "How to choose a PR agency in Mumbai" },
      { href: "/how-to-write-a-press-release-india", label: "How to write a press release" },
      { href: "/how-to-pitch-a-journalist-india", label: "How to pitch a journalist in India" },
      { href: "/what-is-newsjacking-in-pr-india", label: "What is newsjacking in PR?" },
      { href: "/local-pr-guide-andheri-mumbai", label: "Local PR in Andheri: what local brands need" },
    ],
    faqs: [
      {
        q: "What does a PR agency do?",
        a: "A PR agency shapes how the public and the media see you. That covers finding your story, writing press releases, pitching journalists, arranging interviews and features, and monitoring what is written about you online.",
      },
      {
        q: "Can you guarantee media coverage?",
        a: "No honest agency can: coverage is earned, and editors decide what they publish. What we do is match strong stories with the right journalists. Our clients' work has been featured in outlets such as Sunday Mid-Day, India Today and Firstpost.",
      },
      {
        q: "Do you work with startups and individuals?",
        a: "Yes. We work with startups, founders, modern brands, actors, musicians and other public figures, in Mumbai and across India.",
      },
      {
        q: "Can I hire you for a one-time PR project?",
        a: "Yes. Most PR partnerships run as a monthly retainer, and we also take on one-time projects such as a launch or a single campaign. We share a clear proposal after the first call.",
      },
    ],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    h1: "Social Media Marketing Agency in Mumbai",
    feel: "So the scroll stops, and the following becomes a community.",
    title: "Social Media Marketing Agency in Mumbai",
    description:
      "Social media marketing in Mumbai: strategy, content, account management, paid social and monthly reporting for brands, startups and founders.",
    keywords: ["social media marketing agency Mumbai", "social media agency Mumbai", "social media management", "Instagram marketing Mumbai", "paid social advertising", "social media agency Andheri"],
    img: "/images/services/social-media-marketing.webp",
    alt: "Social media marketing: classical statue in sunglasses scrolling a smartphone, wrapped in Social Media Marketing ribbons",
    intro: [
      "Sorta Famous is a social media marketing agency in Andheri West, Mumbai. We plan, create and manage social media that connects with your customers and grows your business, not just your follower count.",
      "Every account starts with a clear plan: who you are talking to, what you want them to do and which platforms they actually use. Then comes content that sounds like you, steady community management and paid campaigns where they make sense.",
    ],
    definition: {
      q: "What is social media marketing?",
      a: "Social media marketing is the use of platforms such as Instagram, Facebook and LinkedIn to reach customers, build a community and grow a business. It covers strategy, content, publishing, replying to comments and messages, paid campaigns and measuring what works. Done well, it turns followers into customers and customers into people who recommend you.",
    },
    comparison: {
      title: "Organic vs paid social media",
      cols: ["", "Organic social", "Paid social"],
      rows: [
        ["What it is", "Your own posts, Reels and Stories", "Ads you pay to show to a chosen audience"],
        ["Cost", "Time and content production", "Ad spend plus content"],
        ["Speed", "Builds slowly over months", "Reaches people from day one"],
        ["Targeting", "Mostly people who already follow you", "Precise: location, age, interests, behaviour"],
        ["Best for", "Community, trust and brand voice", "Launches, leads and sales"],
      ],
    },
    included: [
      { name: "Strategic social planning", desc: "Goals, audience and competitor research to find the right platforms." },
      { name: "Content & brand storytelling", desc: "Brand appropriate content and real stories that engage your audience." },
      { name: "Account management", desc: "Publishing, quick replies to comments and messages, and daily monitoring." },
      { name: "Paid social advertising", desc: "Targeted campaigns optimised for reach, discovery and ROI." },
      { name: "Analytics & optimisation", desc: "Reach, engagement and conversion tracking that guides the strategy." },
    ],
    approach: [
      { t: "Audit and research", d: "We review your current accounts, your audience and your competitors to see what's working and what isn't." },
      { t: "Strategy and calendar", d: "Platforms, content pillars, tone and a posting calendar agreed with you before anything goes live." },
      { t: "Create and manage", d: "We produce the content, publish it, reply to comments and messages, and run paid campaigns." },
      { t: "Measure and improve", d: "Monthly reports on reach, engagement and conversions, and the changes we're making next." },
    ],
    forWhom: [
      "Brands launching a new product or entering a new market",
      "Small businesses that need consistent, professional social media",
      "Founders and public figures building an audience",
      "Businesses that want paid social campaigns tied to real results",
    ],
    cases: ["ambar-house-digital", "sraavyam"],
    reading: [
      { href: "/social-media-marketing-agency-mumbai-how-to-choose", label: "How to choose a social media marketing agency in Mumbai" },
      { href: "/what-are-the-5-types-of-social-media-marketing", label: "The 5 types of social media marketing" },
      { href: "/instagram-content-calendar-for-small-business-india", label: "Instagram content calendar for small businesses" },
      { href: "/social-media-marketing-in-andheri", label: "Social media marketing in Andheri" },
      { href: "/influencer-marketing-small-brands-india", label: "Influencer marketing for small brands in India" },
    ],
    faqs: [
      {
        q: "Which social media platforms do you manage?",
        a: "We choose the platforms where your audience spends its time. For most of our clients that means Instagram, Facebook and LinkedIn, with paid campaigns on Meta and LinkedIn where they fit the goal.",
      },
      {
        q: "Do you create the content as well?",
        a: "Yes. Content and brand storytelling are part of the service, along with publishing, replying to comments and messages, and monitoring your accounts.",
      },
      {
        q: "Do you also run paid social ads?",
        a: "Yes. Paid social advertising is included where it helps your goals, with campaigns optimised for reach, discovery and return on spend.",
      },
      {
        q: "How do you measure social media results?",
        a: "We track reach, engagement and conversions, and send a clear monthly report covering what worked and what we're changing next.",
      },
    ],
  },
  {
    slug: "brand-management",
    name: "Brand Management",
    h1: "Brand Management Agency in Mumbai",
    feel: "So people feel something the moment they meet you.",
    title: "Brand Management Agency in Mumbai",
    description:
      "Brand management in Mumbai: positioning, identity, digital brand, reputation and brand endorsements, built for clarity, consistency and long term value.",
    keywords: ["brand management agency Mumbai", "brand management services", "brand positioning", "brand identity", "reputation management", "brand endorsement"],
    img: "/images/services/brand-management.webp",
    alt: "Brand management: thoughtful classical statue in sunglasses holding a notebook, wrapped in Brand Management ribbons",
    intro: [
      "Sorta Famous is a brand management agency in Andheri West, Mumbai. We help businesses build, keep and grow strong brands, rooted in clarity, consistency and long term business value.",
      "A brand is what people remember after they have met you: on your website, your social media, in an ad or in a news story. Brand management makes sure that memory is the one you intend, everywhere, every time.",
    ],
    definition: {
      q: "What is brand management?",
      a: "Brand management is the ongoing work of shaping and protecting how people see a business. It covers positioning, visual identity, messaging, tone of voice and reputation, and keeps them consistent across every place customers meet the brand: the website, social media, packaging, ads and press. The goal is a brand people recognise, trust and choose over the alternatives.",
    },
    comparison: {
      title: "Branding vs brand management",
      cols: ["", "Branding", "Brand management"],
      rows: [
        ["What it is", "Creating the identity: name, look and message", "Keeping that identity consistent and protecting it"],
        ["When it happens", "At launch or during a rebrand", "All the time, as the business grows"],
        ["Typical work", "Logo, colours, fonts, guidelines", "Audits, rollout, reputation, endorsements"],
        ["Measured by", "A clear, finished identity", "Recognition, trust and consistency over time"],
      ],
    },
    included: [
      { name: "Brand endorsement", desc: "Partnering with trusted creators, celebrities and industry voices to amplify your brand with authenticity." },
      { name: "Brand planning & positioning", desc: "Research led, content driven strategy that makes your business stand out." },
      { name: "Identity & consistency", desc: "Visual features, messaging rules and standards, uniform across every touchpoint." },
      { name: "Digital brand management", desc: "A consistent brand across websites, social, content and online ads." },
      { name: "Reputation & brand trust", desc: "Tracking how people talk and feel about you to protect your image." },
      { name: "Communication & storytelling", desc: "Real brand stories that connect with people on an emotional level." },
    ],
    approach: [
      { t: "Brand audit", d: "Where your brand stands today: how it looks, how it sounds and how customers and competitors see it." },
      { t: "Positioning", d: "A clear position and message that sets you apart, agreed with you before we build on it." },
      { t: "Consistency", d: "Guidelines for visuals and messaging, applied across your website, social media, content and ads." },
      { t: "Protect and grow", d: "Ongoing tracking of reputation and brand perception, with monthly reporting and adjustments." },
    ],
    forWhom: [
      "New businesses defining who they are",
      "Growing brands whose look and message have become inconsistent",
      "Brands planning creator, celebrity or industry endorsements",
      "Businesses that want to protect their reputation online",
    ],
    cases: ["ambar-house-digital", "sraavyam"],
    reading: [
      { href: "/brand-management-for-small-businesses-india", label: "Brand management for small businesses" },
      { href: "/brand-audit-checklist-small-businesses-india", label: "Brand audit checklist" },
      { href: "/how-to-choose-brand-management-services-mumbai", label: "How to choose brand management services in Mumbai" },
    ],
    faqs: [
      {
        q: "What is brand management?",
        a: "Brand management is the ongoing work of shaping how people see your business: your positioning, identity, messaging and reputation, kept consistent across every place people meet you.",
      },
      {
        q: "Is brand management the same as a logo or design?",
        a: "No. Visual identity is one part of it. Brand management also covers positioning, messaging, storytelling, digital presence and reputation over time.",
      },
      {
        q: "Do you arrange brand endorsements?",
        a: "Yes. We partner brands with trusted creators, celebrities and industry voices where the fit is authentic.",
      },
      {
        q: "Can you help with our online reputation?",
        a: "Yes. We track how people talk and feel about your brand and act to protect your image, alongside our PR and social media work.",
      },
    ],
  },
  {
    slug: "performance-marketing",
    name: "Performance Marketing",
    h1: "Performance Marketing Agency in Mumbai",
    feel: "Reach the right audience, increase conversions, and maximise every ad spend.",
    title: "Performance Marketing Agency in Mumbai",
    description:
      "Performance marketing in Mumbai: Google Ads, Meta and LinkedIn campaigns, conversion tracking and optimisation focused on qualified leads and sales.",
    keywords: ["performance marketing agency Mumbai", "Google Ads agency Mumbai", "Meta ads agency", "paid media agency", "lead generation", "conversion tracking"],
    img: "/images/services/performance-marketing.webp",
    alt: "Performance marketing: classical statue in sunglasses working on a laptop, wrapped in Performance Marketing ribbons",
    intro: [
      "Sorta Famous is a performance marketing agency in Andheri West, Mumbai. We run data-driven campaigns focused on generating qualified leads, increasing sales and getting the most out of every rupee you spend on ads.",
      "Performance marketing works when the tracking is right, the audience is right and the campaigns keep improving. We set up the measurement first, then test, refine and report so you always know what your budget is doing.",
    ],
    definition: {
      q: "What is performance marketing?",
      a: "Performance marketing is paid digital advertising that is planned and judged by measurable results, such as leads, sales or app installs, rather than by reach alone. Campaigns run on platforms such as Google Ads, Meta and LinkedIn, every result is tracked, and the budget moves towards the ads and audiences that bring the lowest cost per result.",
    },
    comparison: {
      title: "Performance marketing vs brand advertising",
      cols: ["", "Performance marketing", "Brand advertising"],
      rows: [
        ["Main goal", "A specific action: lead, sale or install", "Awareness and recall"],
        ["How it is measured", "Cost per lead, cost per sale, return on ad spend", "Reach, impressions, brand lift"],
        ["Time to results", "Days to weeks", "Months"],
        ["Typical channels", "Google search, Meta and LinkedIn ads", "Video, outdoor, sponsorships"],
        ["Best for", "Steady leads and sales", "Building a familiar name"],
      ],
    },
    included: [
      { name: "Performance marketing strategy", desc: "Growth-focused strategies built around your business goals, audience and measurable KPIs." },
      { name: "Paid search (Google Ads)", desc: "Reach high-intent customers through search, shopping, display and YouTube campaigns." },
      { name: "Paid social advertising", desc: "Campaigns across Meta, LinkedIn and other platforms to drive conversions." },
      { name: "Campaign management & optimisation", desc: "Continuous testing, audience refinement and bid optimisation to reduce acquisition costs." },
      { name: "Conversion tracking & reporting", desc: "Accurate tracking, insightful reporting and data-driven recommendations to maximise ROI." },
    ],
    approach: [
      { t: "Goals and tracking", d: "We agree the numbers that matter, such as leads, sales or app installs, and make sure they are tracked accurately." },
      { t: "Campaign build", d: "Audiences, ad copy, creative and landing pages planned for each platform." },
      { t: "Test and optimise", d: "Continuous testing of audiences, ads and bids to bring the cost per result down." },
      { t: "Report", d: "Clear monthly reporting on spend, results and recommendations, in plain language." },
    ],
    forWhom: [
      "Businesses that need a steady flow of qualified leads",
      "E-commerce and app brands focused on sales and installs",
      "Startups testing which channels bring customers",
      "Brands already running ads that want better returns",
    ],
    cases: ["kredme"],
    reading: [
      { href: "/performance-marketing-for-small-businesses-india", label: "Performance marketing for small businesses" },
      { href: "/meta-ads-for-small-businesses-india", label: "Meta ads for small businesses in India" },
    ],
    faqs: [
      {
        q: "Which advertising platforms do you work with?",
        a: "Google Ads (search, shopping, display and YouTube), Meta (Facebook and Instagram) and LinkedIn, chosen according to where your customers are.",
      },
      {
        q: "Do you set up conversion tracking?",
        a: "Yes. Accurate tracking comes first, so every campaign is measured against real results such as leads, sales or installs.",
      },
      {
        q: "How do you report on campaigns?",
        a: "You get a clear monthly report on spend, results and cost per result, with our recommendations for the next month.",
      },
      {
        q: "Can performance marketing work alongside PR and social media?",
        a: "Yes, and it usually works better that way. Paid campaigns bring reach and leads quickly, while PR and organic social build the trust that helps people convert.",
      },
    ],
  },
  {
    slug: "personal-branding",
    name: "Personal Branding",
    h1: "Personal Branding Agency in Mumbai",
    feel: "Build trust, attract opportunities, and stand out as an industry leader.",
    title: "Personal Branding Agency in Mumbai",
    description:
      "Personal branding in Mumbai for founders, actors, musicians and professionals: positioning, LinkedIn, content, thought leadership and reputation.",
    keywords: ["personal branding agency Mumbai", "personal branding for founders", "LinkedIn personal branding", "celebrity personal branding", "thought leadership", "reputation management for public figures"],
    img: "/images/services/personal-branding.webp",
    alt: "Personal branding: classical statue in sunglasses holding a microphone for an interview, wrapped in Personal Branding ribbons",
    intro: [
      "Sorta Famous is a personal branding agency in Andheri West, Mumbai. We help founders, actors, musicians and professionals build credibility, grow their influence and create the opportunities that come with being known for something.",
      "People trust people. A strong personal brand makes it easier to raise funds, hire, win clients or land the next role, because the right audience already knows your work and what you stand for.",
    ],
    definition: {
      q: "What is personal branding?",
      a: "Personal branding is the work of shaping how a person is known: their expertise, values, story and the way they communicate. For founders, actors, musicians and professionals it usually covers positioning, LinkedIn and social profiles, regular content, interviews and press coverage, and managing their reputation online, so the right people trust them before they ever meet.",
    },
    comparison: {
      title: "Personal brand vs company brand",
      cols: ["", "Personal brand", "Company brand"],
      rows: [
        ["Who it represents", "One person: a founder, artist or expert", "The business as a whole"],
        ["Voice", "First person, opinions and experience", "Consistent company voice"],
        ["Main channels", "LinkedIn, Instagram, interviews, podcasts", "Website, company pages, ads, packaging"],
        ["Builds", "Trust in the person and their judgement", "Trust in the product or service"],
        ["Works best", "Alongside the company brand, not instead of it", "With a visible founder or face behind it"],
      ],
    },
    included: [
      { name: "Personal brand strategy", desc: "A clear identity, positioning, messaging and growth roadmap aligned with your goals." },
      { name: "Content strategy & creation", desc: "Content that showcases your expertise, builds credibility and engages your audience." },
      { name: "LinkedIn & profile optimisation", desc: "Professional profiles that improve visibility and attract the right opportunities." },
      { name: "Thought leadership & authority", desc: "Consistent, value-driven content and storytelling that positions you as an expert." },
      { name: "Reputation & performance tracking", desc: "Monitoring your online presence and measuring growth with actionable insight." },
    ],
    approach: [
      { t: "Discovery", d: "We learn your story, goals and audience, and how you come across online today." },
      { t: "Positioning", d: "What you want to be known for, the topics you own and the voice you speak in." },
      { t: "Content and visibility", d: "Profiles, posts, interviews and press opportunities that put your expertise in front of the right people." },
      { t: "Track and refine", d: "Monthly tracking of reach, engagement and opportunities, and adjustments as you grow." },
    ],
    forWhom: [
      "Founders and CEOs who want to lead conversations in their industry",
      "Actors, singers and creators building their public profile",
      "Professionals and consultants who win work through reputation",
      "Public figures managing how they are seen online",
    ],
    cases: ["anangsha-biswas", "shivam-khajuria", "sudhir-yaduvanshi"],
    reading: [
      { href: "/linkedin-personal-branding-for-founders", label: "LinkedIn personal branding for founders" },
      { href: "/personal-branding-for-celebrities-india", label: "Personal branding for celebrities in India" },
      { href: "/reputation-management-public-figures-india", label: "Reputation management for public figures" },
      { href: "/pr-agency-actors-celebrities-mumbai", label: "PR for actors and celebrities in Mumbai" },
      { href: "/personal-brand-singer-india", label: "How to build a personal brand as a singer" },
    ],
    faqs: [
      {
        q: "Who is personal branding for?",
        a: "Founders, CEOs, actors, musicians, creators, consultants and other professionals who want to be known and trusted for their work.",
      },
      {
        q: "Do you manage LinkedIn for founders?",
        a: "Yes. LinkedIn profile optimisation and regular content are a core part of personal branding for founders and professionals.",
      },
      {
        q: "Will the content sound like me?",
        a: "Yes. We start by defining your voice and topics with you, and everything goes out only after your approval.",
      },
      {
        q: "Can personal branding include press coverage?",
        a: "Yes. It works closely with our PR service: interviews, features and expert commentary that build your credibility alongside your own channels.",
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((s) => s.slug === slug);
}
