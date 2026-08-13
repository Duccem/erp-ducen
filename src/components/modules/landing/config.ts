import {
  BarChart3Icon,
  BuildingIcon,
  type LucideIcon,
  PackageIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "lucide-react";

/** The product name, as it should read in copy. */
export const BRAND_NAME = "ERP Ducen";

/** Where the header and the closing CTA send someone who wants an account. */
export const SIGNUP_PATH = "/signup";

/** Where the header sends someone who already has one. */
export const LOGIN_PATH = "/login";

export type LandingNavItem = {
  label: string;
  href: string;
};

/**
 * In-page anchors, in the order the sections appear. Every `href` here must
 * match an `id` rendered on the landing page.
 */
export const LANDING_NAV_ITEMS: LandingNavItem[] = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export type LandingFeature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const LANDING_FEATURES: LandingFeature[] = [
  {
    title: "Inventory",
    description:
      "Track stock across locations, set reorder points, and see what is running low before a customer does.",
    icon: PackageIcon,
  },
  {
    title: "Sales",
    description:
      "Quotes, orders and invoices in one pipeline, so nothing stalls between a yes and a payment.",
    icon: ReceiptIcon,
  },
  {
    title: "Customers",
    description:
      "One record per customer with their orders, balances and history — no spreadsheet archaeology.",
    icon: UsersIcon,
  },
  {
    title: "Reporting",
    description:
      "Margins, cash flow and stock turns computed from the same data your team works in every day.",
    icon: BarChart3Icon,
  },
  {
    title: "Organizations",
    description:
      "Run several companies or branches from one login, each with its own data and its own team.",
    icon: BuildingIcon,
  },
  {
    title: "Roles and access",
    description:
      "Invite your team and give each person exactly the permissions their job needs, nothing more.",
    icon: ShieldCheckIcon,
  },
];

export type LandingStep = {
  title: string;
  description: string;
};

export const LANDING_STEPS: LandingStep[] = [
  {
    title: "Create your organization",
    description:
      "Sign up, name your company, and you have a workspace. No sales call, no implementation project.",
  },
  {
    title: "Bring in your data",
    description:
      "Import your products, customers and opening balances, or start entering them as you go.",
  },
  {
    title: "Invite your team",
    description:
      "Send invitations, assign roles, and let everyone work from the same numbers on day one.",
  },
];

export type LandingMetric = {
  value: string;
  label: string;
};

export const LANDING_METRICS: LandingMetric[] = [
  { value: "1", label: "Workspace for stock, sales and customers" },
  { value: "10 min", label: "From sign-up to your first invoice" },
  { value: "99.9%", label: "Uptime target on the hosted plans" },
  { value: "0", label: "Spreadsheets you have to keep in sync" },
];

export type LandingTestimonial = {
  quote: string;
  name: string;
  role: string;
};

export const LANDING_TESTIMONIALS: LandingTestimonial[] = [
  {
    quote:
      "We closed the month in two days instead of two weeks. Everything was already in one place, so there was nothing to reconcile.",
    name: "Marta Ríos",
    role: "Finance lead, Distribuidora Andina",
  },
  {
    quote:
      "The warehouse and the sales floor finally see the same stock numbers. That alone paid for the year.",
    name: "Diego Salas",
    role: "Operations, Ferretería Central",
  },
];

export type LandingPlan = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  /** Renders the plan as the recommended one. Exactly one plan should set it. */
  featured: boolean;
  cta: string;
  /** Sends people to sales instead of straight into sign-up. */
  contactSales: boolean;
};

/** Where the "talk to us" plan points. */
export const SALES_EMAIL = "sales@erp-ducen.com";

export const LANDING_PLANS: LandingPlan[] = [
  {
    name: "Starter",
    price: "$0",
    cadence: "per month",
    description: "For a founder or a small shop getting off spreadsheets.",
    features: [
      "Up to 3 users",
      "Inventory and sales",
      "Customer records",
      "Community support",
    ],
    featured: false,
    cta: "Try it out",
    contactSales: false,
  },
  {
    name: "Business",
    price: "$49",
    cadence: "per month",
    description: "For a growing team that needs roles, reporting and support.",
    features: [
      "Up to 25 users",
      "Everything in Starter",
      "Roles and permissions",
      "Reporting and exports",
      "Priority email support",
    ],
    featured: true,
    cta: "Try it out",
    contactSales: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "billed annually",
    description: "For multi-company groups with their own rules and systems.",
    features: [
      "Unlimited users",
      "Multiple organizations",
      "Single sign-on",
      "Custom integrations",
      "Dedicated onboarding",
    ],
    featured: false,
    cta: "Talk to us",
    contactSales: true,
  },
];

export type LandingFaq = {
  question: string;
  answer: string;
};

export const LANDING_FAQS: LandingFaq[] = [
  {
    question: "Do I need to migrate everything before I can start?",
    answer:
      "No. Most teams start with products and customers, run sales through the app, and bring the rest of their history over later. You can import at any point.",
  },
  {
    question: "Can I run more than one company?",
    answer:
      "Yes. Each organization keeps its own products, customers and team, and you switch between them from the same login.",
  },
  {
    question: "How does pricing work as my team grows?",
    answer:
      "Plans are priced per workspace, not per seat, up to the user limit of the plan. You move up a plan when you pass the limit, and nothing changes in your data.",
  },
  {
    question: "Who can see what?",
    answer:
      "Every member has a role, and roles decide which sections and actions they get. Admins invite people and change roles at any time.",
  },
  {
    question: "Can I get my data out?",
    answer:
      "Always. Exports are available for every record you enter, in formats you can open in a spreadsheet or hand to your accountant.",
  },
];

export type LandingFooterGroup = {
  title: string;
  links: LandingNavItem[];
};

export const LANDING_FOOTER_GROUPS: LandingFooterGroup[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#features" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Log in", href: LOGIN_PATH },
      { label: "Create an account", href: SIGNUP_PATH },
    ],
  },
];
