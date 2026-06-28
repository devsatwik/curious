export const profile = {
  name: "Satwik Relwani",
  firstName: "Satwik",
  role: ["product", "manager"],
  tagline: "Building AI products & driving product @ WPMU DEV",
  // TODO: confirm your preferred public email
  email: "hello@satwik.dev",
  github: "https://github.com/devsatwik",
  linkedin: "https://www.linkedin.com/in/satwik-relwani-4b4b36101/",
};

export const whatIDo = {
  intro: "What I do",
  statement:
    "I turn “wouldn’t it be cool if…” into shipped. Part product, part engineer, part chaos coordinator — I bridge developers, designers, and users and stay close to the build the whole way through.",
  pillars: [
    {
      title: "Product, end to end",
      body: "From discovery to launch — shaping real products people use every day, like Defender & Hustle at WPMU DEV.",
    },
    {
      title: "I ship, not just spec",
      body: "Comfortable in the codebase. I prototype with AI, TypeScript, and Python instead of waiting on a handoff.",
    },
    {
      title: "Growth in my bones",
      body: "Started in digital marketing — so I think about adoption, funnels, and the human on the other side.",
    },
  ],
};

export type Project = {
  num: string;
  year: string;
  title: string;
  tags: string[];
  stack: string;
  metric: string;
  description: string;
  /** 0–3, picks one of the visual tile gradients */
  accent: number;
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    num: "01",
    year: "2026",
    title: "A personal AI agent that actually remembers you",
    tags: ["AI Agent", "Vector Memory"],
    stack: "TypeScript · Composio · Telegram",
    metric: "Self-hostable · Open source",
    description:
      "trustclaw — a self-hostable personal AI agent with vector memory and a toolkit of integrations, all reachable from Telegram. Your own assistant, on your own terms.",
    accent: 0,
    links: [{ label: "View on GitHub", href: "https://github.com/devsatwik/trustclaw" }],
  },
  {
    num: "02",
    year: "2026",
    title: "Virtual jewellery try-on, over WhatsApp",
    tags: ["AI", "Commerce"],
    stack: "TypeScript · Python · WhatsApp",
    metric: "B2B · Zero app install",
    description:
      "tryonai & vira-tryon — a B2B virtual try-on platform. A customer sends a selfie and a product image; AI returns them wearing the piece. Zero app install, all in chat.",
    accent: 1,
    links: [
      { label: "tryonai", href: "https://github.com/devsatwik/tryonai" },
      { label: "vira-tryon", href: "https://github.com/devsatwik/vira-tryon" },
    ],
  },
  {
    num: "03",
    year: "2026",
    title: "Making Defender & Hustle make sense",
    tags: ["Product", "WordPress"],
    stack: "WPMU DEV · Product",
    metric: "Used across thousands of WP sites",
    description:
      "Led product work on the settings for two WordPress products used across thousands of sites — turning dense, intimidating panels into flows that make sense the first time.",
    accent: 2,
    links: [
      { label: "View work", href: "https://github.com/devsatwik/defender-settings-v2" },
    ],
  },
  {
    num: "04",
    year: "2026",
    title: "A trippy way to explore where to go next",
    tags: ["Web", "Side Project"],
    stack: "TypeScript",
    metric: "Motion & discovery playground",
    description:
      "trippy-explorer — a playful travel exploration app. A space to experiment with motion, discovery patterns, and the joy of a good UI.",
    accent: 3,
    links: [{ label: "View on GitHub", href: "https://github.com/devsatwik/trippy-explorer" }],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};

// NOTE: placeholder recommendations — replace with real quotes when you have them.
export const testimonials: Testimonial[] = [
  {
    quote:
      "Satwik is the rare PM who can sit with engineering and actually talk shop. He prototypes, he ships, and he keeps the user firmly in the room the whole time.",
    name: "A. Engineer",
    title: "Senior Engineer · WPMU DEV",
  },
  {
    quote:
      "He took our most intimidating settings screens and made them feel obvious. Adoption went up and support tickets went down — exactly what good product work looks like.",
    name: "A. Lead",
    title: "Product Lead · WPMU DEV",
  },
  {
    quote:
      "Equal parts growth brain and builder. Satwik thinks about the funnel and the implementation, which is a combination you almost never get in one person.",
    name: "A. Founder",
    title: "Founder · Past collaboration",
  },
];

export const about = {
  heading: "About",
  paragraphs: [
    "My path into product didn’t start with product. I began in growth and digital marketing — scaling brands, running campaigns, obsessing over what made people click.",
    "Then I got dangerously curious about how the thing actually worked — so I learned to build it. Today I’m a Product Manager who can open the hood: I drive product at WPMU DEV by day and build AI products by night.",
    "I care about products that don’t make people sigh. The kind where complicated things feel simple, and the team behind it actually had fun shipping it. 📝",
  ],
};

export type Role = {
  company: string;
  title: string;
  period: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "WPMU DEV",
    title: "Associate Product Manager",
    period: "Present",
    points: [
      "Lead product work on Defender & Hustle, two widely-used WordPress plugins.",
      "Drove the Defender & Hustle settings improvements from concept through ship, raising clarity and adoption.",
      "Grew into product from a Customer Success role — bringing the user’s voice into the roadmap.",
    ],
  },
  {
    company: "WPMU DEV",
    title: "Customer Success Executive",
    period: "Earlier",
    points: [
      "Owned client relationships and issue resolution across the WordPress platform.",
      "Turned recurring support pain into product feedback.",
    ],
  },
  {
    company: "Eclectic Digital",
    title: "WordPress Design & Support Lead",
    period: "Earlier",
    points: [
      "Set up and deployed themes and plugins; managed project customizations end to end.",
      "Helped clients troubleshoot and ship their sites.",
    ],
  },
  {
    company: "Fabrica Designs",
    title: "Digital Marketing Executive",
    period: "Earlier",
    points: [
      "Scaled the brand’s e-commerce operations and built its social media presence.",
      "Where the growth instincts that still shape how I build products were formed.",
    ],
  },
];

export const education = [
  { school: "Jagran College of Commerce", detail: "B.Com" },
  { school: "Sir Padampat Singhania Education Centre", detail: "Information Technology" },
  { school: "IIT Kanpur", detail: "Digital Marketing (Certification)" },
  { school: "HubSpot Academy", detail: "Growth & Inbound Marketing" },
];
